(() => {
  const root = document.getElementById("specular-depth-demo");
  if (!root) return;
  const dataURL = new URL("comparison.json", document.currentScript.src);
  const element = name => root.querySelector(`[data-specular-${name}]`);
  const methods = {raw: "Input depth", diffuse: "Diffuse-only", specular: "Specular-aware", bilateral: "Bilateral"};
  const states = [...Object.keys(methods), "reference"];
  const defaultView = {yaw: -.35, pitch: .28, zoom: 1};
  const vertexShader = `
    attribute vec3 position;
    attribute vec3 normal;
    attribute float error;
    uniform vec2 angles;
    uniform vec2 scale;
    varying mediump vec3 viewNormal;
    varying mediump float depthError;

    vec3 rotate(vec3 point) {
      float cy = cos(angles.x), sy = sin(angles.x);
      float cp = cos(angles.y), sp = sin(angles.y);
      vec3 turn = vec3(cy * point.x + sy * point.z, point.y, -sy * point.x + cy * point.z);
      return vec3(turn.x, cp * turn.y - sp * turn.z, sp * turn.y + cp * turn.z);
    }

    void main() {
      vec3 point = rotate(position);
      gl_Position = vec4(point.xy * scale, -.4 * point.z, 1.0);
      viewNormal = rotate(normal);
      depthError = error;
    }
  `;
  const fragmentShader = `
    precision mediump float;
    uniform vec3 surface;
    uniform bool showError;
    uniform float errorLimit;
    varying mediump vec3 viewNormal;
    varying mediump float depthError;

    void main() {
      vec3 normal = normalize(viewNormal);
      vec3 light = normalize(vec3(-.45, .65, .95));
      float shading = .48 + .52 * max(dot(normal, light), 0.0);
      vec3 color = surface * shading;
      if (showError) {
        float level = min(1.0, depthError / errorLimit);
        vec3 low = vec3(.082, .286, .435);
        vec3 middle = vec3(.243, .729, .780);
        vec3 high = vec3(1.0, .824, .463);
        color = level < .5 ? mix(low, middle, 2.0 * level) : mix(middle, high, 2.0 * level - 1.0);
      }
      gl_FragColor = vec4(color, 1.0);
    }
  `;

  function project(scene, index, key) {
    const [fx, fy, cx, cy] = scene.intrinsics;
    const z = scene.depth_m[key][index];
    return [(index % scene.width - cx) * z / fx, (cy - Math.floor(index / scene.width)) * z / fy, -z];
  }

  function prepareScene(scene) {
    if (!Number.isInteger(scene.width) || !Number.isInteger(scene.height) ||
        scene.width < 2 || scene.height < 2 || scene.intrinsics?.length !== 4 ||
        !scene.intrinsics.every(Number.isFinite) || Math.min(...scene.intrinsics.slice(0, 2)) <= 0) {
      throw new Error("Invalid scene dimensions or camera intrinsics");
    }
    const count = scene.width * scene.height;
    if (scene.mask?.length !== count || states.some(key => scene.depth_m?.[key]?.length !== count)) {
      throw new Error("Invalid depth map or common mask");
    }
    const lower = [Infinity, Infinity, Infinity];
    const upper = [-Infinity, -Infinity, -Infinity];
    const errors = [];
    for (let index = 0; index < count; index++) {
      if (!scene.mask[index]) continue;
      for (const key of states) {
        const depth = scene.depth_m[key][index];
        if (!Number.isFinite(depth) || depth <= 0) throw new Error("Invalid optical-axis depth");
        const point = project(scene, index, key);
        for (let dim = 0; dim < 3; dim++) {
          lower[dim] = Math.min(lower[dim], point[dim]);
          upper[dim] = Math.max(upper[dim], point[dim]);
        }
        if (key !== "reference") errors.push(1000 * Math.abs(depth - scene.depth_m.reference[index]));
      }
    }
    if (!errors.length) throw new Error("No shared depth samples");
    errors.sort((left, right) => left - right);
    const highError = errors[Math.floor(.98 * (errors.length - 1))];
    const magnitude = 10 ** Math.floor(Math.log10(Math.max(.01, highError)));
    const errorLimit = Math.max(.01, Math.ceil(highError / magnitude * 2) * magnitude / 2);
    const extent = Math.hypot(...upper.map((value, axis) => value - lower[axis])) / 2;
    if (extent <= 0) throw new Error("Scene has no spatial extent");
    return {
      center: upper.map((value, axis) => (value + lower[axis]) / 2),
      extent,
      errorLimit,
    };
  }

  function surfaceMesh(scene, frame, key) {
    const {width, height, mask} = scene;
    const stride = Math.max(1, Math.ceil(Math.sqrt(width * height / 60000)));
    const columns = Math.ceil(width / stride);
    const rows = Math.ceil(height / stride);
    const vertices = new Float32Array(7 * columns * rows);
    const valid = new Uint8Array(columns * rows);
    const depth = scene.depth_m[key];
    const reference = scene.depth_m.reference;
    const middleDepth = -frame.center[2];
    const maxJump = Math.max(.006, 6 * stride * middleDepth / Math.min(...scene.intrinsics.slice(0, 2)));
    for (let row = 0; row < rows; row++) {
      for (let col = 0; col < columns; col++) {
        const gridIndex = row * columns + col;
        const index = row * stride * width + col * stride;
        if (!mask[index]) continue;
        const point = project(scene, index, key);
        const start = gridIndex * 7;
        for (let dim = 0; dim < 3; dim++) {
          vertices[start + dim] = (point[dim] - frame.center[dim]) / frame.extent;
        }
        vertices[start + 6] = 1000 * Math.abs(depth[index] - reference[index]);
        valid[gridIndex] = 1;
      }
    }

    const triangles = [];
    function triangle(a, b, c) {
      if (!(valid[a] && valid[b] && valid[c])) return;
      const i = a * 7, j = b * 7, k = c * 7;
      if ((Math.max(vertices[i + 2], vertices[j + 2], vertices[k + 2]) -
           Math.min(vertices[i + 2], vertices[j + 2], vertices[k + 2])) * frame.extent > maxJump) return;
      const x1 = vertices[j] - vertices[i], x2 = vertices[k] - vertices[i];
      const y1 = vertices[j + 1] - vertices[i + 1], y2 = vertices[k + 1] - vertices[i + 1];
      const z1 = vertices[j + 2] - vertices[i + 2], z2 = vertices[k + 2] - vertices[i + 2];
      const nx = y1 * z2 - z1 * y2, ny = z1 * x2 - x1 * z2, nz = x1 * y2 - y1 * x2;
      for (const vertex of [i, j, k]) {
        vertices[vertex + 3] += nx;
        vertices[vertex + 4] += ny;
        vertices[vertex + 5] += nz;
      }
      triangles.push(a, b, c);
    }
    for (let row = 0; row + 1 < rows; row++) {
      for (let col = 0; col + 1 < columns; col++) {
        const topLeft = row * columns + col;
        const bottomLeft = topLeft + columns;
        triangle(topLeft, bottomLeft, topLeft + 1);
        triangle(topLeft + 1, bottomLeft, bottomLeft + 1);
      }
    }
    for (let i = 3; i < vertices.length; i += 7) {
      const length = Math.hypot(vertices[i], vertices[i + 1], vertices[i + 2]);
      if (length > 0) {
        vertices[i] /= length;
        vertices[i + 1] /= length;
        vertices[i + 2] /= length;
      }
    }
    if (!triangles.length) throw new Error("No valid surface triangles");
    return {vertices, indices: new Uint16Array(triangles)};
  }

  function makeView(canvas) {
    const gl = canvas.getContext("webgl", {alpha: true, antialias: true, powerPreference: "low-power"});
    if (!gl) throw new Error("WebGL is unavailable");
    const program = gl.createProgram();
    for (const [stage, source] of [[gl.VERTEX_SHADER, vertexShader], [gl.FRAGMENT_SHADER, fragmentShader]]) {
      const shader = gl.createShader(stage);
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
        throw new Error(gl.getShaderInfoLog(shader));
      }
      gl.attachShader(program, shader);
      gl.deleteShader(shader);
    }
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(program));
    gl.useProgram(program);
    gl.enable(gl.DEPTH_TEST);
    const vertexBuffer = gl.createBuffer();
    const indexBuffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, vertexBuffer);
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, indexBuffer);
    for (const [name, size, offset] of [["position", 3, 0], ["normal", 3, 12], ["error", 1, 24]]) {
      const location = gl.getAttribLocation(program, name);
      gl.vertexAttribPointer(location, size, gl.FLOAT, false, 28, offset);
      gl.enableVertexAttribArray(location);
    }
    const uniforms = Object.fromEntries(
      ["angles", "scale", "surface", "showError", "errorLimit"].map(name => [name, gl.getUniformLocation(program, name)])
    );
    let uploaded;
    return {
      draw(mesh, camera, mode, limit, dark) {
        const ratio = Math.min(window.devicePixelRatio || 1, 2);
        const width = Math.round(canvas.clientWidth * ratio);
        const height = Math.round(canvas.clientHeight * ratio);
        if (width < 1 || height < 1) return;
        if (canvas.width !== width || canvas.height !== height) {
          canvas.width = width;
          canvas.height = height;
        }
        if (mesh !== uploaded) {
          gl.bufferData(gl.ARRAY_BUFFER, mesh.vertices, gl.STATIC_DRAW);
          gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, mesh.indices, gl.STATIC_DRAW);
          uploaded = mesh;
        }
        const scale = 1.25 * camera.zoom;
        const aspect = width / height;
        gl.viewport(0, 0, width, height);
        gl.clearColor(0, 0, 0, 0);
        gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
        gl.uniform2f(uniforms.angles, camera.yaw, camera.pitch);
        gl.uniform2f(uniforms.scale, scale / Math.max(1, aspect), scale * Math.min(1, aspect));
        gl.uniform3fv(uniforms.surface, dark ? [.58, .84, .88] : [.34, .65, .74]);
        gl.uniform1i(uniforms.showError, mode === "error");
        gl.uniform1f(uniforms.errorLimit, limit);
        gl.drawElements(gl.TRIANGLES, mesh.indices.length, gl.UNSIGNED_SHORT, 0);
      },
    };
  }

  function addRotation(canvas, rotate) {
    let drag;
    canvas.addEventListener("pointerdown", event => {
      if (!event.isPrimary || event.button !== 0) return;
      canvas.setPointerCapture(event.pointerId);
      drag = {x: event.clientX, y: event.clientY, pointer: event.pointerId};
    });
    canvas.addEventListener("pointermove", event => {
      if (!drag || drag.pointer !== event.pointerId) return;
      rotate((event.clientX - drag.x) * .009, (event.clientY - drag.y) * .009);
      drag.x = event.clientX;
      drag.y = event.clientY;
    });
    canvas.addEventListener("lostpointercapture", () => { drag = undefined; });
    canvas.addEventListener("keydown", event => {
      const rotations = {ArrowLeft: [-.12, 0], ArrowRight: [.12, 0], ArrowUp: [0, -.12], ArrowDown: [0, .12]};
      if (!Object.hasOwn(rotations, event.key)) return;
      event.preventDefault();
      rotate(...rotations[event.key]);
    });
  }

  const fallback = element("fallback");
  const live = element("live");
  function showFallback(error) {
    fallback.hidden = false;
    live.hidden = true;
    const status = element("status");
    status.textContent = "The 3D comparison could not load. The static results are available above.";
    status.hidden = false;
    console.warn("Specular depth comparison:", error);
  }

  function metric(scene, key, subset) {
    const value = scene.stats?.[key]?.[subset]?.median_abs_mm;
    return Number.isFinite(value) ? `${value.toFixed(3)} mm` : "—";
  }

  async function init() {
    const response = await fetch(dataURL);
    if (!response.ok) throw new Error("Reconstruction data could not be loaded");
    const {scenes} = await response.json();
    if (!Array.isArray(scenes) || !scenes.length) throw new Error("No recorded reconstruction scenes");
    const rawCanvas = element("raw");
    const refinedCanvas = element("refined");
    const rawView = makeView(rawCanvas);
    const refinedView = makeView(refinedCanvas);
    const sceneInput = element("scene");
    const methodInput = element("method");
    const modeInput = element("mode");
    element("scene-control").hidden = scenes.length < 2;
    scenes.forEach((scene, index) => sceneInput.add(new Option(scene.label, String(index))));

    let scene;
    let frame;
    let meshes;
    let camera = {...defaultView};
    let pending = false;
    let failed = false;

    function draw() {
      const mode = modeInput.value;
      const dark = document.documentElement.dataset.theme === "dark";
      rawView.draw(meshes.raw, camera, mode, frame.errorLimit, dark);
      refinedView.draw(meshes[methodInput.value], camera, mode, frame.errorLimit, dark);
    }

    function schedule() {
      if (pending || failed) return;
      pending = true;
      requestAnimationFrame(() => {
        pending = false;
        draw();
      });
    }

    function updateReadouts() {
      const method = methodInput.value;
      const mode = modeInput.value;
      const label = mode === "error" ? "absolute depth error" : "depth surface";
      rawCanvas.setAttribute("aria-label", `Input ${label}`);
      refinedCanvas.setAttribute("aria-label", `${methods[method]} ${label}`);
      element("refined-label").textContent = methods[method];
      element("raw-all").textContent = metric(scene, "raw", "all");
      element("raw-region").textContent = metric(scene, "raw", "specular");
      element("refined-all").textContent = metric(scene, method, "all");
      element("refined-region").textContent = metric(scene, method, "specular");
      element("legend").hidden = mode !== "error";
      element("limit").textContent = `≥ ${Number(frame.errorLimit.toPrecision(3))} mm`;
      schedule();
    }

    function chooseScene() {
      scene = scenes[Number(sceneInput.value)];
      frame = prepareScene(scene);
      meshes = Object.fromEntries(Object.keys(methods).map(key => [key, surfaceMesh(scene, frame, key)]));
      updateReadouts();
    }

    function rotate(yaw, pitch) {
      camera.yaw = (camera.yaw + yaw) % (2 * Math.PI);
      camera.pitch = Math.min(1.4, Math.max(-1.4, camera.pitch + pitch));
      schedule();
    }

    function zoom(factor) {
      camera.zoom = Math.max(.65, Math.min(2.2, camera.zoom * factor));
      schedule();
    }

    for (const canvas of [rawCanvas, refinedCanvas]) {
      addRotation(canvas, rotate);
      canvas.addEventListener("webglcontextlost", () => {
        failed = true;
        showFallback("WebGL context was lost");
      });
    }
    element("zoom-in").addEventListener("click", () => zoom(1.2));
    element("zoom-out").addEventListener("click", () => zoom(1 / 1.2));
    element("reset").addEventListener("click", () => {
      camera = {...defaultView};
      schedule();
    });
    sceneInput.addEventListener("change", () => {
      try {
        chooseScene();
      } catch (error) {
        failed = true;
        showFallback(error);
      }
    });
    methodInput.addEventListener("change", updateReadouts);
    modeInput.addEventListener("change", updateReadouts);
    chooseScene();
    live.hidden = false;
    draw();
    fallback.hidden = true;
    new ResizeObserver(schedule).observe(live);
    new MutationObserver(schedule).observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-theme"],
    });
  }
  const load = () => init().catch(showFallback);
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(entries => {
      if (!entries.some(entry => entry.isIntersecting)) return;
      observer.disconnect();
      load();
    }, {rootMargin: "300px 0px"});
    observer.observe(root);
  } else {
    load();
  }
})();
