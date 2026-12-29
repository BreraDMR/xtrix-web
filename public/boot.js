// Runs before the page draws (XT-1215). The ready HTML of a public page is a guest's page in the light theme,
// in the language of its address (XT-1216: /, /en, /ru - the address wins over the browser's language).
// Anyone else - signed in, a dark theme, another address served this file - sees nothing until the app
// draws their own page, instead of a flash of the wrong one.
(function () {
  var html = document.documentElement
  html.classList.add('js')
  var page = html.getAttribute('data-prerendered')
  if (page === null) return
  var wait = location.pathname.replace(/\/+$/, '') !== page.replace(/\/+$/, '')
  try {
    if (localStorage.getItem('auth_token')) wait = true
    var theme = localStorage.getItem('theme')
    if (theme === 'dark' || (theme === 'system' && matchMedia('(prefers-color-scheme: dark)').matches)) wait = true
  } catch (e) {
    // no storage: the app decides as a guest too
  }
  if (wait) html.classList.add('pr-wait')
})()
