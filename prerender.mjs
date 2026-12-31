import { createServer } from "vite";
import { createElement } from "react";
import { renderToString } from "react-dom/server";
import { readFile, writeFile } from "node:fs/promises";
const vite = await createServer({
  mode: "production",
  server: { middlewareMode: true, hmr: false, watch: null },
  appType: "custom",
  optimizeDeps: { noDiscovery: true, include: [] },
});
try {
  const { default: App } = await vite.ssrLoadModule("/App.tsx");
  const html = await readFile("dist/index.html", "utf8");
  const markup = renderToString(createElement(App));
  if (
    !markup.includes("Screen Memory") ||
    !html.includes('<div id="root"></div>')
  )
    throw Error("Missing page content");
  await writeFile(
    "dist/index.html",
    html.replace(
      '<div id="root"></div>',
      () => '<div id="root">' + markup + "</div>",
    ),
  );
} finally {
  await vite.close();
}
