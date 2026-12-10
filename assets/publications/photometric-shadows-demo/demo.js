(() => {
  const root = document.getElementById("beethoven-demo");
  if (!root) return;

  const sceneURL = new URL("scene.json", document.currentScript.src);
  const element = name => root.querySelector(`[data-beethoven-${name}]`);
  const live = element("live");
  const fallback = element("fallback");
  const canvas = live.querySelector("canvas");
  const initial = { yaw: -.22, pitch: .16, zoom: 1 };

  const vertexShader = `
    attribute vec3 position;
    attribute vec3 normal;
    uniform vec2 angles;
    uniform vec2 scale;
    varying mediump vec3 viewNormal;

    vec3 rotate(vec3 p) {
      float cy = cos(angles.x), sy = sin(angles.x);
      float cp = cos(angles.y), sp = sin(angles.y);
      vec3 y = vec3(cy * p.x + sy * p.z, p.y, -sy * p.x + cy * p.z);
      return vec3(y.x, cp * y.y - sp * y.z, sp * y.y + cp * y.z);
    }

    void main() {
      vec3 point = rotate(position);
      gl_Position = vec4(point.xy * scale, -.55 * point.z, 1.0);
      viewNormal = rotate(normal);
    }
  `;

  const fragmentShader = `
    precision mediump float;
    uniform vec3 material;
    varying mediump vec3 viewNormal;

    void main() {
      vec3 n = normalize(viewNormal);
      if (!gl_FrontFacing) n = -n;
      vec3 key = normalize(vec3(-.53, .7, .85));
      float diffuse = max(dot(n, key), 0.0);
      float fill = max(dot(n, normalize(vec3(.65, -.50, .72))), 0.0);
      gl_FragColor = vec4(material * (.36 + .53 * diffuse + .14 * fill), 1.0);
    }
  `;

  function showFallback(message) {
    live.hidden = true;
    fallback.hidden = false;
    element("status").textContent = message;
    element("status").hidden = false;
  }

  function registerPhotos(scene) {
    const photos = [...element("photos").querySelectorAll(".beethoven-photo")];
    if (scene.photos?.length !== photos.length) return;
    const rectangles = [];
    for (const [i, photo] of photos.entries()) {
      const { src, rect } = scene.photos[i];
      if (!Array.isArray(rect) || rect.length !== 4 || !rect.every(Number.isInteger)) return;
      if (typeof src !== "string" || new URL(src, sceneURL).href !== photo.querySelector("img").src) return;
      const [x0, y0, x1, y1] = rect;
      if (x0 < 0 || y0 < 0 || x1 > scene.width || y1 > scene.height || x0 >= x1 || y0 >= y1) return;
      const mark = photo.querySelector(".beethoven-occlusion");
      const pct = (value, size) => `${100 * value / size}%`;
      mark.style.left = pct(x0, scene.width);
      mark.style.top = pct(y0, scene.height);
      mark.style.width = pct(x1 - x0, scene.width);
      mark.style.height = pct(y1 - y0, scene.height);
      rectangles.push(mark);
    }
    const toggle = element("toggle");
    const sync = () => {
      for (const mark of rectangles) mark.hidden = !toggle.checked;
      element("mask-note").hidden = !toggle.checked;
    };
    toggle.addEventListener("change", sync);
    element("mask-control").hidden = false;
    sync();
  }

  function buildMesh({ width, height, spacing, depth, depthSign }) {
    const count = width * height;
    if (!Number.isInteger(width) || !Number.isInteger(height) || Math.min(width, height) < 2 ||
        count > 65536 || !Array.isArray(depth) || depth.length !== count ||
        !Number.isFinite(spacing) || spacing <= 0) {
      throw new Error("Invalid reconstruction grid");
    }

    const lo = [Infinity, Infinity, Infinity];
    const hi = [-Infinity, -Infinity, -Infinity];
    const sign = depthSign === -1 ? -1 : 1;
    const vertices = new Float32Array(6 * count);
    const valid = new Uint8Array(count);
    for (let i = 0; i < count; i++) {
      if (!Number.isFinite(depth[i])) continue;
      const point = [(i % width) * spacing, -Math.floor(i / width) * spacing, sign * depth[i]];
      for (let j = 0; j < 3; j++) {
        lo[j] = Math.min(lo[j], point[j]);
        hi[j] = Math.max(hi[j], point[j]);
        vertices[6 * i + j] = point[j];
      }
      valid[i] = 1;
    }
    const extent = Math.hypot(...hi.map((value, j) => value - lo[j])) / 2;
    if (!Number.isFinite(extent) || extent <= 0) throw new Error("No valid depth samples");
    const center = hi.map((value, j) => (value + lo[j]) / 2);
    for (let i = 0; i < count; i++) {
      if (!valid[i]) continue;
      for (let j = 0; j < 3; j++) vertices[6 * i + j] = (vertices[6 * i + j] - center[j]) / extent;
    }

    const indices = new Uint16Array(6 * (width - 1) * (height - 1));
    let used = 0;
    function triangle(a, b, c) {
      if (!(valid[a] && valid[b] && valid[c])) return;
      const i = 6 * a, j = 6 * b, k = 6 * c;
      const x1 = vertices[j] - vertices[i], x2 = vertices[k] - vertices[i];
      const y1 = vertices[j + 1] - vertices[i + 1], y2 = vertices[k + 1] - vertices[i + 1];
      const z1 = vertices[j + 2] - vertices[i + 2], z2 = vertices[k + 2] - vertices[i + 2];
      const nx = y1 * z2 - z1 * y2, ny = z1 * x2 - x1 * z2, nz = x1 * y2 - y1 * x2;
      for (const vertex of [i, j, k]) {
        vertices[vertex + 3] += nx;
        vertices[vertex + 4] += ny;
        vertices[vertex + 5] += nz;
      }
      indices[used++] = a;
      indices[used++] = b;
      indices[used++] = c;
    }
    for (let row = 0; row < height - 1; row++) {
      for (let col = 0; col < width - 1; col++) {
        const corner = row * width + col;
        triangle(corner, corner + width, corner + 1);
        triangle(corner + 1, corner + width, corner + width + 1);
      }
    }
    if (!used) throw new Error("No valid depth cells");
    return { vertices, indices: indices.subarray(0, used) };
  }

  function drawSurface(mesh) {
    const gl = canvas.getContext("webgl", { alpha: true, antialias: true, powerPreference: "low-power" });
    if (!gl) throw new Error("WebGL unavailable");
    const program = gl.createProgram();
    for (const [stage, source] of [[gl.VERTEX_SHADER, vertexShader], [gl.FRAGMENT_SHADER, fragmentShader]]) {
      const shader = gl.createShader(stage);
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(shader));
      gl.attachShader(program, shader);
      gl.deleteShader(shader);
    }
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(program));
    gl.useProgram(program);
    gl.enable(gl.DEPTH_TEST);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, mesh.vertices, gl.STATIC_DRAW);
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, mesh.indices, gl.STATIC_DRAW);
    for (const [name, offset] of [["position", 0], ["normal", 12]]) {
      const location = gl.getAttribLocation(program, name);
      gl.vertexAttribPointer(location, 3, gl.FLOAT, false, 24, offset);
      gl.enableVertexAttribArray(location);
    }
    const angles = gl.getUniformLocation(program, "angles");
    const scale = gl.getUniformLocation(program, "scale");
    const material = gl.getUniformLocation(program, "material");
    return view => {
      const ratio = Math.min(devicePixelRatio || 1, 2);
      const width = Math.round(canvas.clientWidth * ratio);
      const height = Math.round(canvas.clientHeight * ratio);
      if (!width || !height) return;
      if (canvas.width !== width || canvas.height !== height) {
        canvas.width = width;
        canvas.height = height;
      }
      const size = 1.10 * view.zoom;
      const dark = document.documentElement.dataset.theme === "dark";
      gl.clearColor(0, 0, 0, 0);
      gl.viewport(0, 0, width, height);
      gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
      gl.uniform2f(angles, view.yaw, view.pitch);
      gl.uniform2f(scale, size * Math.min(1, height / width), size * Math.min(1, width / height));
      gl.uniform3fv(material, dark ? [.87, .9, .93] : [.69, .74, .79]);
      gl.drawElements(gl.TRIANGLES, mesh.indices.length, gl.UNSIGNED_SHORT, 0);
    };
  }

  function setInteractions(draw) {
    let camera = { ...initial };
    let drag;
    let animation = 0;
    const requestDraw = () => {
      if (animation || live.hidden) return;
      animation = requestAnimationFrame(() => {
        animation = 0;
        if (!live.hidden) draw(camera);
      });
    };
    const clamp = (value, lo, hi) => Math.max(lo, Math.min(hi, value));
    const rotate = (dx, dy) => {
      camera.yaw = clamp(camera.yaw + dx, -1.5, 1.5);
      camera.pitch = clamp(camera.pitch + dy, -1.22, 1.22);
      requestDraw();
    };
    const zoom = factor => {
      camera.zoom = clamp(camera.zoom * factor, .7, 2.4);
      requestDraw();
    };
    const zoomStep = 1.2;
    const reset = () => { camera = { ...initial }; requestDraw(); };
    element("zoom-in").addEventListener("click", () => zoom(zoomStep));
    element("zoom-out").addEventListener("click", () => zoom(1 / zoomStep));
    element("reset").addEventListener("click", reset);

    canvas.addEventListener("pointerdown", event => {
      if (!event.isPrimary || event.button !== 0) return;
      canvas.setPointerCapture(event.pointerId);
      drag = { id: event.pointerId, x: event.clientX, y: event.clientY };
    });
    canvas.addEventListener("pointermove", event => {
      if (!drag || drag.id !== event.pointerId) return;
      rotate(.011 * (event.clientX - drag.x), .011 * (event.clientY - drag.y));
      drag.x = event.clientX;
      drag.y = event.clientY;
    });
    canvas.addEventListener("lostpointercapture", () => { drag = undefined; });
    canvas.addEventListener("keydown", event => {
      const rotations = { ArrowLeft: [-.12, 0], ArrowRight: [.12, 0], ArrowUp: [0, -.12], ArrowDown: [0, .12] };
      if (Object.hasOwn(rotations, event.key)) rotate(...rotations[event.key]);
      else if (event.key === "+" || event.key === "=") zoom(zoomStep);
      else if (event.key === "-") zoom(1 / zoomStep);
      else if (event.key === "Home") reset();
      else return;
      event.preventDefault();
    });
    canvas.addEventListener("webglcontextlost", () => {
      showFallback("The interactive surface is unavailable. The preview shows the reconstruction.");
    });
    new ResizeObserver(requestDraw).observe(canvas);
    new MutationObserver(requestDraw).observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
    requestDraw();
  }

  async function start() {
    try {
      const response = await fetch(sceneURL);
      if (!response.ok) throw new Error("Reconstruction data unavailable");
      const scene = await response.json();
      registerPhotos(scene);
      const draw = drawSurface(buildMesh(scene));
      live.hidden = false;
      fallback.hidden = true;
      setInteractions(draw);
    } catch {
      showFallback("The interactive surface is unavailable. The preview shows the reconstruction.");
    }
  }

  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(entries => {
      if (entries.some(entry => entry.isIntersecting)) {
        observer.disconnect();
        start();
      }
    }, { rootMargin: "240px" });
    observer.observe(root);
  } else {
    start();
  }
})();
