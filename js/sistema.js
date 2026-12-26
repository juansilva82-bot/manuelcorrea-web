(function(){
  var btn = document.getElementById("imprimir-sel");
  if (!btn) return;
  var ayuda = document.getElementById("ayuda-sel");
  var texto = ayuda.textContent;
  btn.addEventListener("click", function(){
    var marcadas = Array.prototype.filter.call(document.querySelectorAll('input[name="g"]'), function(c){ return c.checked; }).map(function(c){ return c.value; });
    if (!marcadas.length) { ayuda.textContent = "Marca al menos una ficha para guardarla en PDF."; return; }
    ayuda.textContent = texto;
    document.querySelectorAll(".grupo").forEach(function(g){
      var dentro = g.dataset.g === "intro" || marcadas.indexOf(g.dataset.g) !== -1;
      g.classList.toggle("fuera", !dentro);
    });
    window.print();
  });
  window.addEventListener("afterprint", function(){
    document.querySelectorAll(".grupo.fuera").forEach(function(g){ g.classList.remove("fuera"); });
  });
})();
