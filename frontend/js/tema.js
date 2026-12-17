(function () {
  "use strict";

  // A chave "tema" é a mesma de todos os sistemas: trocar o tema aqui troca
  // em todos. Sem tema escolhido, fica o claro.
  var root = document.documentElement;
  var meta = document.getElementById("meta-theme-color");
  function aplica(tema) {
    root.setAttribute("data-theme", tema);
    meta.setAttribute("content", tema === "dark" ? "#19191B" : "#F7F7FA");
  }
  var guardado = null;
  try { guardado = localStorage.getItem("tema"); } catch (err) { guardado = null; }
  if (guardado === "dark" || guardado === "light") aplica(guardado);

  document.getElementById("tema").addEventListener("click", function () {
    var novo = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
    aplica(novo);
    try { localStorage.setItem("tema", novo); } catch (err) {}
  });
})();
