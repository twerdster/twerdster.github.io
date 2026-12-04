(() => {
  const root = document.getElementById("planar-curve-demo");
  if (!root) return;
  const script = document.currentScript.src;
  const sibling = name => new URL(name, script).href;
  const select = name => root.querySelector(`[data-planar-${name}]`);
  const live = select("live");
  const fallback = select("fallback");

  function setupCanvas(canvas) {
    const rect = canvas.getBoundingClientRect();
    const ratio = Math.min(2, window.devicePixelRatio || 1);
    const w = rect.width;
    const h = rect.height;
    canvas.width = Math.round(w * ratio);
    canvas.height = Math.round(h * ratio);
    const ctx = canvas.getContext("2d");
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    return {ctx, w, h};
  }

  function drawContour(canvas, points, extent, color, grid, dashed) {
    const {ctx, w, h} = setupCanvas(canvas);
    const scale = Math.max(1, Math.min(w, h) / 2 - 11) / extent;
    ctx.beginPath();
    ctx.strokeStyle = grid;
    ctx.moveTo(w / 2, 7);
    ctx.lineTo(w / 2, h - 7);
    ctx.moveTo(7, h / 2);
    ctx.lineTo(w - 7, h / 2);
    ctx.stroke();

    ctx.beginPath();
    points.forEach(([x, y], index) => {
      const method = index ? "lineTo" : "moveTo";
      ctx[method](w / 2 + x * scale, h / 2 - y * scale);
    });
    ctx.closePath();
    ctx.lineWidth = 1.65;
    ctx.lineJoin = "round";
    ctx.strokeStyle = color;
    if (dashed) ctx.setLineDash([4, 2]);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.beginPath();
    ctx.fillStyle = color;
    ctx.arc(w / 2 + points[0][0] * scale, h / 2 - points[0][1] * scale, 3, 0, 2 * Math.PI);
    ctx.fill();
  }

  function drawSignatures(canvas, clean, perturbed, palette) {
    const {ctx, w, h} = setupCanvas(canvas);
    const plot = {left: 30, top: 11, right: w - 15, bottom: h - 24};
    const extent = Math.max(2, Math.ceil(Math.max(
      ...clean.map(Math.abs), ...perturbed.map(Math.abs)
    )));
    const x = i => plot.left + (plot.right - plot.left) * i / (clean.length - 1);
    const y = value => plot.top + (plot.bottom - plot.top) * (1 - value / extent) / 2;

    ctx.strokeStyle = palette.grid;
    ctx.lineWidth = 1;
    ctx.fillStyle = palette.text;
    ctx.font = "11px system-ui, sans-serif";
    ctx.textAlign = "right";
    ctx.textBaseline = "middle";
    for (const tick of [-extent, 0, extent]) {
      ctx.beginPath();
      ctx.moveTo(plot.left, y(tick));
      ctx.lineTo(plot.right, y(tick));
      ctx.stroke();
      ctx.fillText(String(tick), plot.left - 6, y(tick));
    }
    ctx.textAlign = "center";
    ctx.textBaseline = "top";
    for (const i of [0, Math.floor(clean.length / 2) - 1, clean.length - 1]) {
      ctx.fillText(String(i + 1), x(i), plot.bottom + 7);
    }

    for (const [index, values] of [clean, perturbed].entries()) {
      ctx.lineWidth = index ? 1.45 : 1.8;
      ctx.strokeStyle = index ? palette.perturbed : palette.clean;
      ctx.setLineDash(index ? [4, 3] : []);
      ctx.beginPath();
      values.forEach((value, i) => {
        const method = i ? "lineTo" : "moveTo";
        ctx[method](x(i), y(value));
      });
      ctx.stroke();
    }
  }

  async function init() {
    const [geometry, model, weights] = await Promise.all([
      import(sibling("geometry.mjs")),
      import(sibling("model.mjs")),
      fetch(sibling("model-weights.json")).then(response => {
        if (!response.ok) throw new Error("Model weights could not be loaded");
        return response.json();
      }),
    ]);
    const predict = model.createCurveModel(weights);
    const form = select("controls");
    const controls = {
      shape: select("shape"),
      rotation: select("angle"),
      noise: select("noise"),
      reflect: select("reflect"),
    };
    const readouts = {
      rotation: select("angle-value"),
      noise: select("noise-value"),
      rms: select("rms"),
    };

    let shape;
    let clean;
    let cleanSignature;
    let perturbed;
    let perturbedSignature;
    let framePending = false;

    function draw() {
      const css = getComputedStyle(root);
      const palette = {
        clean: css.getPropertyValue("--planar-clean").trim(),
        perturbed: css.getPropertyValue("--planar-perturbed").trim(),
        grid: css.getPropertyValue("--planar-grid").trim(),
        text: css.getPropertyValue("--muted").trim(),
      };
      const extent = Math.max(...clean.flat().map(Math.abs), ...perturbed.flat().map(Math.abs));
      drawContour(select("clean"), clean, extent, palette.clean, palette.grid, false);
      drawContour(select("perturbed"), perturbed, extent, palette.perturbed, palette.grid, true);
      drawSignatures(select("signature"), cleanSignature, perturbedSignature, palette);
    }

    function update() {
      framePending = false;
      const rotation = controls.rotation.valueAsNumber;
      const noise = controls.noise.valueAsNumber;
      const reflect = controls.reflect.checked;
      if (shape !== controls.shape.value) {
        shape = controls.shape.value;
        clean = geometry.makeContour(shape);
        cleanSignature = geometry.standardizeSignature(predict(clean));
      }
      perturbed = geometry.perturbContour(clean, {rotation, noise, reflect});
      perturbedSignature = geometry.standardizeSignature(predict(perturbed));
      readouts.rotation.textContent = `${rotation}°`;
      readouts.noise.textContent = noise.toFixed(2);
      readouts.rms.textContent = geometry.signatureDifference(cleanSignature, perturbedSignature).toFixed(3);
      controls.rotation.setAttribute("aria-valuetext", `${rotation} degrees`);
      draw();
    }

    function schedule() {
      if (framePending) return;
      framePending = true;
      requestAnimationFrame(update);
    }

    live.hidden = false;
    update();
    fallback.hidden = true;
    form.addEventListener("submit", event => event.preventDefault());
    form.addEventListener("input", schedule);
    form.addEventListener("reset", schedule);
    new ResizeObserver(draw).observe(live);
    new MutationObserver(draw).observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-theme"],
    });
  }

  init().catch(error => {
    live.hidden = true;
    fallback.hidden = false;
    const status = select("status");
    status.textContent = "The interactive model could not load. The static comparison is available.";
    status.hidden = false;
    console.error("Planar curve demo", error);
  });
})();
