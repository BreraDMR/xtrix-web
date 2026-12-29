import { useEffect } from 'react'

// public/boot.js hid the ready HTML of a public page from whoever it does not fit (XT-1215);
// the app's own page is on screen now
export default function Drawn() {
  useEffect(() => { document.documentElement.classList.remove('pr-wait') }, [])
  return null
}
