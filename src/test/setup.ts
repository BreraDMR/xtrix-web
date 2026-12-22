import { afterEach } from 'vitest'
import { cleanup } from '@testing-library/react'
import '@testing-library/jest-dom/vitest'
import { loadLocale } from '../i18n/runtime'

// JSDOM has no modal top layer. Browser tests cover native focus trapping and inertness.
if (typeof HTMLDialogElement !== 'undefined' && !HTMLDialogElement.prototype.showModal) {
  HTMLDialogElement.prototype.showModal = function () { this.open = true }
  HTMLDialogElement.prototype.close = function () { this.open = false }
}

afterEach(() => {
  cleanup()
})

// the app loads a language before showing it; tests switch languages synchronously, so all are here
await Promise.all((['ru', 'cs', 'pl', 'de'] as const).map(loadLocale))
