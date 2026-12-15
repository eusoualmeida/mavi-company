import { mkdir, readFile, writeFile } from "node:fs/promises"
import { fileURLToPath } from "node:url"
import { createElement, StrictMode } from "react"
import { renderToString } from "react-dom/server"
import { createServer } from "vite"

const vite = await createServer({
  optimizeDeps: { noDiscovery: true },
  server: { middlewareMode: true },
  appType: "custom",
})

try {
  const { default: App } = await vite.ssrLoadModule("/src/App.tsx")
  const outputPath = fileURLToPath(new URL("../dist/index.html", import.meta.url))
  const document = await readFile(outputPath, "utf8")
  const rootPlaceholder = '<div id="root"></div>'

  if (!document.includes(rootPlaceholder)) {
    throw new Error("Could not find the empty React root in the generated HTML.")
  }

  function renderRoute(pathname, title, description) {
    const markup = renderToString(
      createElement(StrictMode, null, createElement(App, { pathname })),
    )

    return document
      .replace(rootPlaceholder, `<div id="root" data-route="${pathname}">${markup}</div>`)
      .replace(/<title>[\s\S]*?<\/title>/, `<title>${title}</title>`)
      .replace(
        /<meta\s+name="description"\s+content="[\s\S]*?"\s*\/>/,
        `<meta name="description" content="${description}" />`,
      )
      .replace(
        /<meta\s+property="og:title"\s+content="[^"]*"\s*\/>/,
        `<meta property="og:title" content="${title}" />`,
      )
      .replace(
        /<meta\s+property="og:description"\s+content="[\s\S]*?"\s*\/>/,
        `<meta property="og:description" content="${description}" />`,
      )
  }

  const homeTitle = "MaviCompany — presença digital com estratégia"
  const homeDescription =
    "Estratégia, conteúdo e operação para Instagram, YouTube e LinkedIn. Transforme presença digital em autoridade e oportunidades de venda."
  const contactTitle = "Contato | MaviCompany"
  const contactDescription =
    "Conte sobre seu projeto e converse com a MaviCompany sobre estratégia, conteúdo e operação digital."
  const contactOutputPath = fileURLToPath(new URL("../dist/contato/index.html", import.meta.url))

  await writeFile(outputPath, renderRoute("/", homeTitle, homeDescription))
  await mkdir(new URL("../dist/contato/", import.meta.url), { recursive: true })
  await writeFile(
    contactOutputPath,
    renderRoute("/contato", contactTitle, contactDescription),
  )
} finally {
  await vite.close()
}
