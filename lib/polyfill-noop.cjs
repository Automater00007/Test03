/*
 * Intentionally empty.
 *
 * `next/dist/build/polyfills/polyfill-module` is Next's always-on bundle of
 * ES2019-era polyfills (trimStart/trimEnd, Symbol.description, Array.flat,
 * flatMap, at, Object.fromEntries, Object.hasOwn, Promise.finally). Every
 * browser in this project's browserslist (Chrome/Edge 104+, Firefox 104+,
 * Safari/iOS 15.4+) supports all of them natively, so shipping ~12 KB of
 * dead polyfill code is pure waste.
 *
 * `next.config.ts` aliases the polyfill module to this file for client
 * bundles. See the `webpack` hook there for the matching rule.
 */
module.exports = {};
