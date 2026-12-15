import React from "react"
import { createRoot, hydrateRoot } from "react-dom/client"
import App from "./App"
import "./styles.css"

const rootElement = document.getElementById("root")!
const currentPath = window.location.pathname.replace(/\/+$/, "") || "/"
const canHydrate = rootElement.hasChildNodes() && rootElement.dataset.route === currentPath
const app = (
  <React.StrictMode>
    <App />
  </React.StrictMode>
)

if (canHydrate) {
  hydrateRoot(rootElement, app)
} else {
  createRoot(rootElement).render(app)
}
