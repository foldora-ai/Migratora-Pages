import React from "react";
import fs from "node:fs";
import path from "node:path";
import { renderToString } from "react-dom/server";
import { HelmetProvider } from "react-helmet-async";
import App from "../src/App";
import { pages } from "../src/content/pages";
import { absoluteUrl } from "../src/config/product";


const output = path.resolve("dist");
const template = fs.readFileSync(path.join(output, "index.html"), "utf8");
const routes = ["", ...Object.keys(pages).map(route => route + "/")];

for (const route of routes) {
  const context: { helmet?: any } = {};
  const content = renderToString(<HelmetProvider context={context}><App pathname={"/" + route} /></HelmetProvider>);
  const metadata = context.helmet;
  if (!metadata) throw new Error("Missing page metadata for " + route);
  const html = template
    .replace(/<title>.*?<\/title>/s, "")
    .replace("</head>", [metadata.title, metadata.meta, metadata.link, metadata.script].map(tag => tag.toString()).join("\n") + "</head>")
    .replace('<div id="root"></div>', '<div id="root">' + content + '</div>');
  const canonical = html.match(/<link\b[^>]*rel="canonical"[^>]*>/g) ?? [];
  const robots = html.match(/<meta\b[^>]*name="robots"[^>]*>/g) ?? [];
  if (canonical.length !== 1 || !canonical[0].includes(`href="${absoluteUrl(route)}"`) ||
      robots.length !== 1 || !robots[0].includes('content="index,follow"')) {
    throw new Error("Check canonical and indexing metadata for /" + route);
  }
  const folder = path.join(output, route);
  fs.mkdirSync(folder, { recursive: true });
  fs.writeFileSync(path.join(folder, "index.html"), html);
}

const sitemap = '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' + routes.map(route => "<url><loc>" + absoluteUrl(route) + "</loc></url>").join("") + "</urlset>";
fs.writeFileSync(path.join(output, "sitemap.xml"), sitemap);
console.log("Generated", routes.length, "static pages and sitemap.");
