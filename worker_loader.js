// Cache-busted module Web Worker loader.
//
// WebWorkerClient opens this file as a module Worker with `?v=<build id>`.
// `import.meta.url` carries that query, and both the wasm-bindgen glue and the
// wasm module are imported with the same query so a deploy cannot mix a cached
// glue file or wasm binary with a newer loader.
const search = new URL(import.meta.url).search;
const { default: init } = await import(`./worker.js${search}`);
await init({ module_or_path: `./worker_bg.wasm${search}` });
