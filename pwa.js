// Botón "Instalar app" de Street25 (tienda, admin y socios) — v2
(function () {
  if ("serviceWorker" in navigator) navigator.serviceWorker.register("/sw.js").catch(function () {});
  var instalada = matchMedia("(display-mode: standalone)").matches || navigator.standalone;
  if (instalada) return;
  var ua = navigator.userAgent || "";
  var forzar = /[?&]instalar/.test(location.search);
  var ios = /iphone|ipad|ipod/i.test(ua) || (/macintosh/i.test(ua) && navigator.maxTouchPoints > 1);
  var dentroApp = /FBAN|FBAV|Instagram|WhatsApp|Line\/|TikTok|; wv\)/i.test(ua);
  var prompt = null, aviso = null;
  function cerrar(guardar) {
    if (aviso) { aviso.remove(); aviso = null; }
    if (guardar) try { localStorage.setItem("st25_pwa_no", String(Date.now())); } catch (e) {}
  }
  function mostrar(txt, conBoton) {
    cerrar(false);
    aviso = document.createElement("div");
    aviso.setAttribute("style", "position:fixed;left:12px;bottom:12px;z-index:99999;display:flex;align-items:center;gap:8px;" +
      "background:#111827;color:#fff;padding:10px 12px;border-radius:14px;box-shadow:0 6px 24px rgba(0,0,0,.25);" +
      "font:600 14px/1.35 Poppins,system-ui,sans-serif;max-width:calc(100% - 100px)");
    aviso.innerHTML = '<span style="flex:1">' + txt + '</span>' +
      (conBoton ? '<button data-i style="background:#C8F03C;color:#111;border:0;border-radius:10px;padding:8px 12px;font:inherit;cursor:pointer">Instalar</button>' : '') +
      '<button data-x aria-label="Cerrar" style="background:transparent;color:#fff;border:0;font-size:18px;cursor:pointer;padding:0 4px">×</button>';
    var bi = aviso.querySelector("[data-i]");
    if (bi) bi.onclick = function () { if (prompt) { prompt.prompt(); prompt.userChoice.finally(function () { prompt = null; cerrar(false); }); } else ayuda(); };
    aviso.querySelector("[data-x]").onclick = function () { cerrar(true); };
    document.body.appendChild(aviso);
  }
  function ayuda() {
    if (dentroApp) return mostrar("📲 Para instalar la app, abre esta página en <b>Chrome</b> o <b>Safari</b> (menú ⋮ o ··· → Abrir en el navegador).", false);
    if (ios) return mostrar(/crios/i.test(ua)
      ? "📲 Para instalar: toca <b>Compartir</b> (arriba a la derecha) y luego <b>Agregar a pantalla de inicio</b>."
      : "📲 Para instalar: toca <b>Compartir</b> ⬆️ abajo y luego <b>Agregar a inicio</b>.", false);
    mostrar("📲 Para instalar: abre el menú <b>⋮</b> del navegador y toca <b>Instalar app</b> o <b>Agregar a pantalla principal</b>.", false);
  }
  // Para mostrarlo desde cualquier botón de la página: onclick="st25Instalar()"
  window.st25Instalar = function () { if (prompt) { prompt.prompt(); } else ayuda(); };
  var oculto = false;
  try { oculto = Date.now() - Number(localStorage.getItem("st25_pwa_no") || 0) < 864e5; } catch (e) {}
  if (oculto && !forzar) return;
  window.addEventListener("beforeinstallprompt", function (ev) {
    ev.preventDefault(); prompt = ev;
    mostrar("📲 Instala la app de Street25", true);
  });
  window.addEventListener("appinstalled", function () { cerrar(false); });
  // Si el navegador no ofrece el botón automático (iPhone, Samsung, Firefox, WhatsApp...), se muestran las instrucciones
  setTimeout(function () { if (!prompt && !aviso) mostrar("📲 Instala la app de Street25 en tu celular", true); }, 4000);
})();
