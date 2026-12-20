/** Every route of the site is here, so that a path is never written out in a component. */
export const UrlProvider = {
  home: '/',
  page: (number: number) => `/page/${number}`,
  play: (number: number) => `/play/${number}`,
  print: '/print',
}
