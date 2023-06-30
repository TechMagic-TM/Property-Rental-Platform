const { defineConfig, splitVendorChunkPlugin } = require("vite");
const react = require("@vitejs/plugin-react-swc");
const es6_compat_plugin = require("vite-plugin-es6-compat")

module.exports = defineConfig({
  plugins: [react(), splitVendorChunkPlugin(), es6_compat_plugin()],
  server:{
    open: true,
    host: true,
  },
  hmr: {
      overlay: false,
  }
});
