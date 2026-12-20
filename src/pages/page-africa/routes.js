export const legacyRoutes = {
  '/index.html': '',
  '/about.html': '/about',
  '/programs.html': '/programs',
  '/involved.html': '/get-involved',
  '/impact.html': '/impact',
  '/faq.html': '/faq',
}

export function normalizePath(pathname) {
  const path = pathname.replace(/\/+$/, '').replace(/\/index\.html$/, '')
  return Object.hasOwn(legacyRoutes, path) ? legacyRoutes[path] : path
}
