;(function () {
  'use strict'

  var selector = '.doc pre.highlight > code, .doc .listingblock pre:not(.highlight), .doc .literalblock pre'
  var blocks = [].slice.call(document.querySelectorAll(selector)).filter(function (block) {
    return !block.hasAttribute('tabindex')
  })
  if (!blocks.length) return

  function update (block) {
    if (block.scrollWidth > block.clientWidth + 1) {
      block.setAttribute('tabindex', '0')
    } else {
      block.removeAttribute('tabindex')
    }
  }

  function refresh () {
    blocks.forEach(update)
  }

  refresh()
  window.addEventListener('load', refresh)
  window.addEventListener('resize', refresh)
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(refresh)
  if (window.ResizeObserver) {
    var observer = new window.ResizeObserver(refresh)
    blocks.forEach(function (block) { observer.observe(block) })
  }
})()
