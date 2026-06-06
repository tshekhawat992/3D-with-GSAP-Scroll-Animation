// vite.config.js
import react from "file:///C:/Users/ADMIN/Desktop/3d/node_modules/@vitejs/plugin-react/dist/index.mjs";
import { transformWithEsbuild } from "file:///C:/Users/ADMIN/Desktop/3d/node_modules/vite/dist/node/index.js";
import glsl from "file:///C:/Users/ADMIN/Desktop/3d/node_modules/vite-plugin-glsl/src/index.js";
var vite_config_default = {
  root: "src/",
  publicDir: "../public/",
  base: "./",
  plugins: [
    // React support
    react(),
    // .js file support as if it was JSX
    {
      name: "load+transform-js-files-as-jsx",
      async transform(code, id) {
        if (!id.match(/src\/.*\.js$/))
          return null;
        return transformWithEsbuild(code, id, {
          loader: "jsx",
          jsx: "automatic"
        });
      }
    },
    glsl()
  ],
  server: {
    host: true,
    // Open to local network and display URL
    open: !("SANDBOX_URL" in process.env || "CODESANDBOX_HOST" in process.env)
    // Open if it's not a CodeSandbox
  },
  build: {
    outDir: "../dist",
    // Output in the dist/ folder
    emptyOutDir: true,
    // Empty the folder first
    sourcemap: true
    // Add sourcemap
  }
};
export {
  vite_config_default as default
};
//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsidml0ZS5jb25maWcuanMiXSwKICAic291cmNlc0NvbnRlbnQiOiBbImNvbnN0IF9fdml0ZV9pbmplY3RlZF9vcmlnaW5hbF9kaXJuYW1lID0gXCJDOlxcXFxVc2Vyc1xcXFxBRE1JTlxcXFxEZXNrdG9wXFxcXDNkXCI7Y29uc3QgX192aXRlX2luamVjdGVkX29yaWdpbmFsX2ZpbGVuYW1lID0gXCJDOlxcXFxVc2Vyc1xcXFxBRE1JTlxcXFxEZXNrdG9wXFxcXDNkXFxcXHZpdGUuY29uZmlnLmpzXCI7Y29uc3QgX192aXRlX2luamVjdGVkX29yaWdpbmFsX2ltcG9ydF9tZXRhX3VybCA9IFwiZmlsZTovLy9DOi9Vc2Vycy9BRE1JTi9EZXNrdG9wLzNkL3ZpdGUuY29uZmlnLmpzXCI7aW1wb3J0IHJlYWN0IGZyb20gJ0B2aXRlanMvcGx1Z2luLXJlYWN0J1xuaW1wb3J0IHsgdHJhbnNmb3JtV2l0aEVzYnVpbGQgfSBmcm9tICd2aXRlJ1xuaW1wb3J0IGdsc2wgZnJvbSAndml0ZS1wbHVnaW4tZ2xzbCdcblxuZXhwb3J0IGRlZmF1bHQge1xuICAgIHJvb3Q6ICdzcmMvJyxcbiAgICBwdWJsaWNEaXI6ICcuLi9wdWJsaWMvJyxcbiAgICBiYXNlOiAnLi8nLFxuICAgIHBsdWdpbnM6XG4gICAgW1xuICAgICAgICAvLyBSZWFjdCBzdXBwb3J0XG4gICAgICAgIHJlYWN0KCksXG5cbiAgICAgICAgLy8gLmpzIGZpbGUgc3VwcG9ydCBhcyBpZiBpdCB3YXMgSlNYXG4gICAgICAgIHtcbiAgICAgICAgICAgIG5hbWU6ICdsb2FkK3RyYW5zZm9ybS1qcy1maWxlcy1hcy1qc3gnLFxuICAgICAgICAgICAgYXN5bmMgdHJhbnNmb3JtKGNvZGUsIGlkKVxuICAgICAgICAgICAge1xuICAgICAgICAgICAgICAgIGlmICghaWQubWF0Y2goL3NyY1xcLy4qXFwuanMkLykpXG4gICAgICAgICAgICAgICAgICAgIHJldHVybiBudWxsXG5cbiAgICAgICAgICAgICAgICByZXR1cm4gdHJhbnNmb3JtV2l0aEVzYnVpbGQoY29kZSwgaWQsIHtcbiAgICAgICAgICAgICAgICAgICAgbG9hZGVyOiAnanN4JyxcbiAgICAgICAgICAgICAgICAgICAganN4OiAnYXV0b21hdGljJyxcbiAgICAgICAgICAgICAgICB9KTtcbiAgICAgICAgICAgIH0sXG4gICAgICAgIH0sXG4gICAgICAgIGdsc2woKSxcbiAgICBdLFxuICAgIHNlcnZlcjpcbiAgICB7XG4gICAgICAgIGhvc3Q6IHRydWUsIC8vIE9wZW4gdG8gbG9jYWwgbmV0d29yayBhbmQgZGlzcGxheSBVUkxcbiAgICAgICAgb3BlbjogISgnU0FOREJPWF9VUkwnIGluIHByb2Nlc3MuZW52IHx8ICdDT0RFU0FOREJPWF9IT1NUJyBpbiBwcm9jZXNzLmVudikgLy8gT3BlbiBpZiBpdCdzIG5vdCBhIENvZGVTYW5kYm94XG4gICAgfSxcbiAgICBidWlsZDpcbiAgICB7XG4gICAgICAgIG91dERpcjogJy4uL2Rpc3QnLCAvLyBPdXRwdXQgaW4gdGhlIGRpc3QvIGZvbGRlclxuICAgICAgICBlbXB0eU91dERpcjogdHJ1ZSwgLy8gRW1wdHkgdGhlIGZvbGRlciBmaXJzdFxuICAgICAgICBzb3VyY2VtYXA6IHRydWUgLy8gQWRkIHNvdXJjZW1hcFxuICAgIH0sXG59Il0sCiAgIm1hcHBpbmdzIjogIjtBQUF1USxPQUFPLFdBQVc7QUFDelIsU0FBUyw0QkFBNEI7QUFDckMsT0FBTyxVQUFVO0FBRWpCLElBQU8sc0JBQVE7QUFBQSxFQUNYLE1BQU07QUFBQSxFQUNOLFdBQVc7QUFBQSxFQUNYLE1BQU07QUFBQSxFQUNOLFNBQ0E7QUFBQTtBQUFBLElBRUksTUFBTTtBQUFBO0FBQUEsSUFHTjtBQUFBLE1BQ0ksTUFBTTtBQUFBLE1BQ04sTUFBTSxVQUFVLE1BQU0sSUFDdEI7QUFDSSxZQUFJLENBQUMsR0FBRyxNQUFNLGNBQWM7QUFDeEIsaUJBQU87QUFFWCxlQUFPLHFCQUFxQixNQUFNLElBQUk7QUFBQSxVQUNsQyxRQUFRO0FBQUEsVUFDUixLQUFLO0FBQUEsUUFDVCxDQUFDO0FBQUEsTUFDTDtBQUFBLElBQ0o7QUFBQSxJQUNBLEtBQUs7QUFBQSxFQUNUO0FBQUEsRUFDQSxRQUNBO0FBQUEsSUFDSSxNQUFNO0FBQUE7QUFBQSxJQUNOLE1BQU0sRUFBRSxpQkFBaUIsUUFBUSxPQUFPLHNCQUFzQixRQUFRO0FBQUE7QUFBQSxFQUMxRTtBQUFBLEVBQ0EsT0FDQTtBQUFBLElBQ0ksUUFBUTtBQUFBO0FBQUEsSUFDUixhQUFhO0FBQUE7QUFBQSxJQUNiLFdBQVc7QUFBQTtBQUFBLEVBQ2Y7QUFDSjsiLAogICJuYW1lcyI6IFtdCn0K
