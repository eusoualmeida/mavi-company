import { useEffect } from "react"
import { BrandMark } from "./components/BrandMark"
import ContactSection from "./components/ContactSection"

export default function ContactPage() {
  useEffect(() => {
    const title = "Contato | MaviCompany"
    const description =
      "Conte sobre seu projeto e converse com a MaviCompany sobre estratégia, conteúdo e operação digital."

    document.title = title
    document.querySelector('meta[name="description"]')?.setAttribute("content", description)
    document.querySelector('meta[property="og:title"]')?.setAttribute("content", title)
    document.querySelector('meta[property="og:description"]')?.setAttribute("content", description)
  }, [])

  return (
    <>
      <a className="skip-link" href="#conteudo">
        Pular para o conteúdo
      </a>

      <header className="site-header">
        <div className="header-inner contact-route-header">
          <BrandMark homeHref="/" />
          <a className="header-cta" href="/">
            Voltar ao site
          </a>
        </div>
      </header>

      <main id="conteudo">
        <ContactSection className="contact-section-route" headingLevel="h1" />
      </main>

      <footer className="site-footer">
        <div className="footer-inner page-shell">
          <BrandMark homeHref="/" />
          <p>Estratégia, conteúdo e operação para marcas que querem crescer com intenção.</p>
          <a href="/#inicio" className="back-to-top">
            Voltar ao início <span aria-hidden="true">↑</span>
          </a>
          <span className="footer-copyright">© {new Date().getFullYear()} MaviCompany</span>
        </div>
      </footer>
    </>
  )
}
