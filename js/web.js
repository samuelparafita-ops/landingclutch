// Enlaces, precios y textos están en index.html. Aquí solo hay comportamiento.
const $ = (id) => document.getElementById(id);
const num = (v, d = 1) => v.toLocaleString("es-ES", { maximumFractionDigits: d });

// El reloj baja de 04:59 a 00:00 según avanza la página.
const reloj = $("reloj");
if (reloj) {
  let pendiente = false;
  const pintar = () => {
    pendiente = false;
    const total = document.documentElement.scrollHeight - innerHeight;
    // Llega a cero cuando el cierre queda a la vista, antes del pie.
    const fin = Math.min(total, $("final").offsetTop - innerHeight * 0.35);
    const s = Math.round(299 * (1 - Math.min(1, Math.max(0, scrollY / fin))));
    reloj.textContent = `0${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
  };
  const pedir = () => { if (!pendiente) { pendiente = true; requestAnimationFrame(pintar); } };
  addEventListener("scroll", pedir, { passive: true });
  addEventListener("resize", pedir);
  pintar();
}

// Vídeo (se activa cuando el VSL está en index.html): botón grande para empezar y llamada a la acción al terminar.
const video = $("vsl");
if (video) {
  const boton = $("reproducir"), fin = $("fin");
  // El navegador elige vídeo vertical u horizontal por el ancho; la portada se elige aquí.
  if (matchMedia("(max-width:759px)").matches) video.poster = "assets/vsl/portada-vertical.webp";
  video.controls = false;
  boton.hidden = false;
  const empezar = () => {
    fin.hidden = true;
    video.controls = true;
    video.play().catch(() => {});
    video.focus();
  };
  boton.addEventListener("click", empezar);
  $("repetir").addEventListener("click", () => { video.currentTime = 0; empezar(); });
  video.addEventListener("play", () => { boton.hidden = true; fin.hidden = true; });
  video.addEventListener("ended", () => { video.controls = false; fin.hidden = false; });
}

// Pizarra de criterios.
const pizarra = $("pizarra");
if (pizarra) {
  const SI = '<svg class="si" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12.5l5.5 5.5L20 6.5"/></svg>';
  const NO = '<svg class="no" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>';
  const leer = (id) => {
    const el = $(id), v = el.valueAsNumber;
    const ok = Number.isFinite(v) && v >= +el.min && v <= +el.max;
    el.setAttribute("aria-invalid", String(!ok));
    return ok ? v : null;
  };
  const calcular = () => {
    const sana = leer("sana"), les = leer("lesionada"), mejor = leer("mejor"), actual = leer("actual");
    const filas = [];
    if (sana === null || les === null) {
      filas.push([false, "LSI de nórdico (≥ 90 %)", `Revisa la fuerza: entre ${$("sana").min} y ${$("sana").max} N.`]);
    } else {
      const lsi = (les / sana) * 100, ok = les >= sana * 0.9;
      const falta = Math.ceil(sana * 0.9 - les);
      // Se trunca para que 89,96 % no se lea como 90 % sin cumplir.
      filas.push([ok, "LSI de nórdico (≥ 90 %)", `${num(Math.floor(lsi * 10 + 1e-9) / 10)} %${ok ? "" : `. Faltan ${falta} N para llegar al 90 %`}`]);
    }
    const dolor = $("sprint").checked;
    filas.push([dolor, "Sprint a máxima velocidad sin dolor", dolor ? "Hecho, sin dolor" : "Pendiente"]);
    if (mejor === null || actual === null) {
      filas.push([false, "Velocidad máxima (≥ 95 % de su mejor marca)", `Revisa la velocidad: entre ${num(+$("mejor").min)} y ${num(+$("mejor").max)} m/s.`]);
    } else {
      const p = (actual / mejor) * 100, ok = p >= 95 - 1e-9;
      filas.push([ok, "Velocidad máxima (≥ 95 % de su mejor marca)", `${num(Math.floor(p * 10 + 1e-9) / 10)} %${ok ? "" : `. El 95 % son ${num(Math.ceil(mejor * 95 - 1e-9) / 100, 2)} m/s`}`]);
    }
    const n = filas.filter((f) => f[0]).length;
    $("cuenta").textContent = n;
    $("veredicto").textContent = n === 3 ? "Los tres, cumplidos. La decisión sigue siendo tuya."
      : n === 2 ? "Te falta uno. Y sabes cuál." : `Te faltan ${3 - n}. Y sabes cuáles.`;
    $("filas").innerHTML = filas.map(([ok, t, d]) =>
      `<li>${ok ? SI : NO}<div><b>${t}<span class="oculto">: ${ok ? "cumplido" : "no cumplido"}</span></b><span>${d}</span></div></li>`).join("");
  };
  for (const r of pizarra.querySelectorAll("input[type=range]")) {
    const n = $(r.dataset.de);
    r.addEventListener("input", () => { n.value = r.value; calcular(); });
    n.addEventListener("input", () => { if (n.value) r.value = n.value; calcular(); });
  }
  $("sprint").addEventListener("change", calcular);
  calcular();
}
