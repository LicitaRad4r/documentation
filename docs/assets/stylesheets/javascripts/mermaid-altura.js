(function () {
  var CSS =
    'svg[aria-roledescription="journey"] text.task,' +
    'svg[aria-roledescription="journey"] text.task tspan,' +
    'svg[aria-roledescription="journey"] text.journey-section,' +
    'svg[aria-roledescription="journey"] text.journey-section tspan { fill: #1f2937 !important; }' +
    'svg[aria-roledescription="journey"] foreignObject div { color: #1f2937 !important; }' +
    'svg[aria-roledescription="journey"] > text,' +
    'svg[aria-roledescription="journey"] text.legend { fill: var(--md-default-fg-color) !important; }'

  var original = Element.prototype.attachShadow
  Element.prototype.attachShadow = function (opcoes) {
    var raiz = original.call(this, opcoes)
    if (this.classList && this.classList.contains("mermaid")) {
      var ajustar = function () {
        raiz.querySelectorAll('svg[aria-roledescription="journey"]').forEach(function (svg) {
          if (svg.hasAttribute("height")) {
            svg.removeAttribute("height")
            svg.style.height = "auto"
          }
        })
        if (!raiz.querySelector("style[data-licitaradar]")) {
          var estilo = document.createElement("style")
          estilo.setAttribute("data-licitaradar", "")
          estilo.textContent = CSS
          raiz.appendChild(estilo)
        }
      }
      new MutationObserver(ajustar).observe(raiz, { childList: true, subtree: true })
    }
    return raiz
  }
})()