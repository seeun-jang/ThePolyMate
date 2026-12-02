// Keep the public welcome screens in the original brand palette without
// overwriting the theme the user chose for their personal space.
export function pageTheme(savedTheme, path) {
  return path === "/" || path === "/login" ? "home" : savedTheme;
}
