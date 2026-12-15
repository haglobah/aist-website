// The Contact tab (/#contact) opens the contact form. On wide screens the contact block is already in view,
// so the jump alone barely moves the page and the form stays folded away: the tab seemed to do nothing.
// Markup contract:
//   <aside id="contact"> <details>…the contact form…</details> … </aside>

const form = document.querySelector<HTMLDetailsElement>('#contact details')

function open() {
  if (form) form.open = true
}

// Arriving from another page, e.g. the archive or the Impressum.
if (location.hash === '#contact') open()
window.addEventListener('hashchange', () => { if (location.hash === '#contact') open() })
// Clicking the tab again while the address already ends in #contact fires no hashchange.
document.addEventListener('click', event => {
  const link = (event.target as Element).closest?.<HTMLAnchorElement>('a[href]')
  if (link && link.hash === '#contact' && link.pathname === location.pathname) open()
})
