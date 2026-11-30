/* Aviso informativo de cookies. La web no usa cookies de seguimiento, análisis ni publicidad.
   Al pulsar «Entendido» solo se guarda en el navegador una marca técnica para no repetir el aviso.
   Si algún día se añaden cookies de análisis o publicidad, hay que cambiar esto por un banner con
   «Aceptar» y «Rechazar» y no cargar esas cookies hasta que la persona acepte. */
(function(){
  var KEY = "msl-aviso-cookies";
  try{ if(localStorage.getItem(KEY)) return; }catch(e){}
  var css = ".cookie-note{position:fixed;left:18px;bottom:18px;z-index:120;max-width:430px;display:flex;align-items:center;gap:16px;"
    + "background:#160f0c;color:#f4ecdb;padding:16px 18px;font:400 15px/1.45 Archivo,Arial,sans-serif;box-shadow:8px 8px 0 #7e1711}"
    + ".cookie-note p{margin:0}"
    + ".cookie-note a{color:#f4ecdb;text-underline-offset:3px}"
    + ".cookie-note button{flex:none;cursor:pointer;background:#f4ecdb;color:#a8241c;border:2px solid #f4ecdb;padding:10px 16px;font:600 15px Archivo,Arial,sans-serif}"
    + ".cookie-note button:hover{background:#a8241c;color:#f4ecdb}"
    + ".cookie-note button:focus-visible,.cookie-note a:focus-visible{outline:3px solid #f4ecdb;outline-offset:3px}"
    + "@media (max-width:620px){.cookie-note{left:12px;right:12px;bottom:12px;max-width:none}}";
  var st = document.createElement("style"); st.textContent = css; document.head.appendChild(st);
  var box = document.createElement("div");
  box.className = "cookie-note"; box.setAttribute("role","region"); box.setAttribute("aria-label","Aviso de cookies");
  box.innerHTML = '<p>Esta web no usa cookies de seguimiento ni de publicidad. <a href="/cookies">Más información</a></p><button type="button">Entendido</button>';
  box.querySelector("button").addEventListener("click", function(){
    try{ localStorage.setItem(KEY, "1"); }catch(e){}
    box.remove();
  });
  document.body.appendChild(box);
})();
