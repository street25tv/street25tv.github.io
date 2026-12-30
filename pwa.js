// Botón "Instalar app" de Street25 (tienda, admin y socios)
(function () {
  if ("serviceWorker" in navigator) navigator.serviceWorker.register("/sw.js").catch(function () {});
  var instalada = matchMedia("(display-mode: standalone)").matches || navigator.standalone;
  if (instalada) return;
  var ios = /iphone|ipad|ipod/i.test(navigator.userAgent) && !/crios|fxios/i.test(navigator.userAgent);
  var aviso = null;
  function boton(txt, accion) {
    if (aviso) return;
    aviso = document.createElement("div");
    aviso.setAttribute("style", "position:fixed;left:12px;bottom:12px;z-index:99999;display:flex;align-items:center;gap:8px;" +
      "background:#111827;color:#fff;padding:10px 12px;border-radius:14px;box-shadow:0 6px 24px rgba(0,0,0,.25);" +
      "font:600 14px/1.3 Poppins,system-ui,sans-serif;max-width:calc(100% - 100px)");
    aviso.innerHTML = '<span style="flex:1">' + txt + '</span>' +
      (accion ? '<button style="background:#C8F03C;color:#111;border:0;border-radius:10px;padding:8px 12px;font:inherit;cursor:pointer">Instalar</button>' : '') +
      '<button aria-label="Cerrar" style="background:transparent;color:#fff;border:0;font-size:18px;cursor:pointer;padding:0 4px">×</button>';
    var bs = aviso.querySelectorAll("button");
    if (accion) bs[0].onclick = accion;
    bs[bs.length - 1].onclick = function () { aviso.remove(); try { localStorage.setItem("st25_pwa_no", String(Date.now())); } catch (e) {} };
    document.body.appendChild(aviso);
  }
  try { var no = Number(localStorage.getItem("st25_pwa_no") || 0); if (Date.now() - no < 7 * 864e5) return; } catch (e) {}
  window.addEventListener("beforeinstallprompt", function (ev) {
    ev.preventDefault();
    boton("📲 Instala la app de Street25 en tu celular", function () {
      ev.prompt(); ev.userChoice.finally(function () { if (aviso) aviso.remove(); });
    });
  });
  window.addEventListener("appinstalled", function () { if (aviso) aviso.remove(); });
  if (ios) setTimeout(function () { boton("📲 Para instalar: toca <b>Compartir</b> y luego <b>Agregar a inicio</b>", null); }, 4000);
})();
