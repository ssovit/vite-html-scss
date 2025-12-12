import { defineConfig } from "vite";
import fg from "fast-glob";
import path from "path";
import { createHtmlPlugin } from "vite-plugin-html";
const noAttr = () => {
  return {
    name: "no-attribute",
    transformIndexHtml(html) {
      return html.replace(` crossorigin `, " ");
    }
  }
}
export default defineConfig(async () => {
  // Find all HTML files in src/
  const htmlFiles = await fg(["src/**/*.html"]);
  // Convert to Rollup input object
  const input = htmlFiles.reduce((obj, file) => {
    const name = path
      .relative("src", file)
      .replace(/\\/g, "/")
      .replace(/\.html$/, "");
    obj[name] = path.resolve(__dirname, file);
    return obj;
  }, {});

  return {
    root: "src", // Vite serves from src/
    base: "./",
    plugins:[createHtmlPlugin({
        minify: false,
        inject: {
          // do not add crossorigin
          data: {},
          tags: [],
        },
      }),],
    build: {
      outDir: "../build", // Build to project-root/dist
      emptyOutDir: true,
      cssCodeSplit: false, // single CSS file
      copyPublicDir: true,
      modulePreload: false,
      rollupOptions: {
        input,
        output: {
          //entryFileNames: "assets/scripts.js",
          chunkFileNames: "assets/scripts.js",
          assetFileNames: (assetInfo) => {
            if (assetInfo.name && assetInfo.name.endsWith(".css")) {
              return "assets/style.css"; // single CSS
            }
            return "assets/[name][extname]";
          },
        },
      },
    },
    server: {
      open: true,
    },
  };
});
