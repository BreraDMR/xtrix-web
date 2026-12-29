// Runs before the page draws (XT-1215). The ready HTML of / and /privacy is the English page of a
// guest in the light theme. Anyone else - signed in, another language or theme, another address
// served this file - sees nothing until the app draws their own page, instead of a flash of the wrong one.
// The language check repeats getInitialLocale in src/store/localeStore.ts.
(function () {
  var html = document.documentElement
  html.classList.add('js')
  var page = html.getAttribute('data-prerendered')
  if (page === null) return
  var wait = location.pathname.replace(/\/+$/, '') !== page.replace(/\/+$/, '')
  try {
    var other = ['ru', 'cs', 'cz', 'pl', 'de']
    var saved = localStorage.getItem('app_locale')
    var language = saved === 'en' || other.indexOf(saved) >= 0 ? saved : String(navigator.language || 'en').split('-')[0].toLowerCase()
    if (other.indexOf(language) >= 0) wait = true
    if (localStorage.getItem('auth_token')) wait = true
    var theme = localStorage.getItem('theme')
    if (theme === 'dark' || (theme === 'system' && matchMedia('(prefers-color-scheme: dark)').matches)) wait = true
  } catch (e) {
    // no storage: the app decides as a guest too
  }
  if (wait) html.classList.add('pr-wait')
})()
