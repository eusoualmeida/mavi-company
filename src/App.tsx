import { useEffect, useRef } from "react"
import ContactPage from "./ContactPage"
import { BrandMark } from "./components/BrandMark"
import ContactSection from "./components/ContactSection"

const contactUrl = "/contato"

const pillars = [
  {
    number: "01",
    title: "Posicionamento",
    description:
      "Definimos a tese da marca: o que ela domina, quem precisa alcançar e o ponto de vista que só ela pode defender.",
  },
  {
    number: "02",
    title: "Conteúdo",
    description:
      "Um estrategista acompanha sua vertical. Textos, roteiros e direção criativa partem de conversas e do contexto real do negócio.",
  },
  {
    number: "03",
    title: "Operação",
    description:
      "Organizamos calendário, aprovação e publicação em um fluxo que respeita a rotina da empresa — e envolve jurídico ou compliance quando necessário.",
  },
  {
    number: "04",
    title: "Leitura de resultado",
    description:
      "Consolidamos em um relatório mensal o alcance, a evolução da audiência e o engajamento. Onde houver dados disponíveis, olhamos também perfil, cargo e empresa.",
  },
]

const channels = [
  {
    name: "Instagram",
    number: "01",
    role: "Descoberta e relacionamento",
    description:
      "Uma presença próxima e consistente para iniciar conversas e manter sua marca na lembrança.",
    label: "IDEIAS QUE APROXIMAM",
  },
  {
    name: "YouTube",
    number: "02",
    role: "Profundidade e autoridade",
    description:
      "Um espaço para desenvolver ideias com contexto e mostrar como sua experiência resolve problemas reais.",
    label: "CONTEÚDO QUE APROFUNDA",
  },
  {
    name: "LinkedIn",
    number: "03",
    role: "Autoridade e oportunidades",
    description:
      "A perspectiva da sua marca ou liderança diante do mercado, das pessoas e das conversas certas.",
    label: "PRESENÇA QUE POSICIONA",
  },
]

const steps = [
  {
    number: "01",
    title: "Diagnóstico",
    description:
      "Analisamos seu perfil, seu setor e as vozes que já ocupam o espaço que você quer conquistar.",
  },
  {
    number: "02",
    title: "Imersão",
    description:
      "Conversamos para encontrar histórias, opiniões e a tese que vão orientar o conteúdo.",
  },
  {
    number: "03",
    title: "Produção contínua",
    description:
      "Você recebe o conteúdo para aprovar, no ritmo combinado. Depois da aprovação, cuidamos da publicação.",
  },
  {
    number: "04",
    title: "Revisão de rota",
    description:
      "Olhamos os resultados juntos e decidimos como o conteúdo e a audiência podem evoluir.",
  },
]

const questions = [
  {
    question: "Quais canais vocês atendem?",
    answer:
      "Instagram, YouTube e LinkedIn. A estratégia define o papel de cada canal para sua marca; não é necessário estar em todos.",
  },
  {
    question: "Em quanto tempo começa a rodar?",
    answer:
      "O início depende do escopo, dos acessos e da disponibilidade das pessoas que participam da imersão. Combinamos o cronograma depois do diagnóstico.",
  },
  {
    question: "Eu preciso aparecer ou participar?",
    answer:
      "Sua participação ajuda a encontrar histórias e pontos de vista que só você conhece. O formato e a frequência das conversas são combinados de acordo com sua rotina.",
  },
  {
    question: "Como acompanho os resultados?",
    answer:
      "Você acompanha o calendário e as aprovações durante a operação e recebe uma leitura mensal de alcance, crescimento da audiência e engajamento disponível em cada canal.",
  },
]

function ArrowIcon({ diagonal = false }: { diagonal?: boolean }) {
  return (
    <svg
      aria-hidden="true"
      className="arrow-icon"
      viewBox="0 0 20 20"
      fill="none"
      focusable="false"
    >
      {diagonal ? (
        <path d="M5 15 15 5M6 5h9v9" />
      ) : (
        <path d="M3.5 10h12m-5-5 5 5-5 5" />
      )}
    </svg>
  )
}

function LandingPage() {
  const processRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const section = processRef.current
    if (!section) return

    section.classList.add("has-motion")

    if (
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      !("IntersectionObserver" in window)
    ) {
      section.classList.add("is-visible")
      return
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          section.classList.add("is-visible")
          observer.disconnect()
        }
      },
      { threshold: 0.25, rootMargin: "0px 0px -8% 0px" },
    )

    observer.observe(section)
    return () => observer.disconnect()
  }, [])

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: questions.map(({ question, answer }) => ({
      "@type": "Question",
      name: question,
      acceptedAnswer: { "@type": "Answer", text: answer },
    })),
  }

  return (
    <>
      <a className="skip-link" href="#conteudo">
        Pular para o conteúdo
      </a>

      <header className="site-header" id="inicio">
        <div className="header-inner">
          <BrandMark />
          <nav className="desktop-nav" aria-label="Navegação principal">
            <a href="#atuacao">O que fazemos</a>
            <a href="#canais">Canais</a>
            <a href="#processo">Processo</a>
            <a href="#faq">Dúvidas</a>
          </nav>
          <a className="header-cta" href={contactUrl}>
            Vamos conversar <ArrowIcon diagonal />
          </a>
          <details className="mobile-menu">
            <summary aria-label="Abrir navegação">
              <span />
              <span />
            </summary>
            <nav aria-label="Navegação móvel">
              <a href="#atuacao">O que fazemos</a>
              <a href="#canais">Canais</a>
              <a href="#processo">Processo</a>
              <a href="#faq">Dúvidas</a>
              <a href="#contato">Contato</a>
            </nav>
          </details>
        </div>
      </header>

      <main id="conteudo">
        <section className="hero-section">
          <div className="hero-inner page-shell">
            <div className="hero-copy">
              <p className="eyebrow eyebrow-light">
                <span className="eyebrow-mark" />
                Estratégia de conteúdo e operação
              </p>
              <h1>
                Sua presença digital merece <span>estratégia.</span>
              </h1>
              <p className="hero-description">
                A MaviCompany cuida da estratégia, do conteúdo e da operação para Instagram,
                YouTube e LinkedIn — para transformar presença digital em autoridade e vendas.
              </p>
              <div className="hero-actions">
                <a className="button button-orange" href={contactUrl}>
                  Falar sobre o meu negócio <ArrowIcon />
                </a>
                <p>Uma conversa para entender o momento da sua marca.</p>
              </div>
              <a className="hero-scroll" href="#atuacao">
                Conheça nosso trabalho <span aria-hidden="true">↓</span>
              </a>
            </div>
          </div>
          <div className="hero-footnote page-shell">
            <span>01 — UMA PRESENÇA COM DIREÇÃO</span>
            <span>Instagram &nbsp;·&nbsp; YouTube &nbsp;·&nbsp; LinkedIn</span>
          </div>
        </section>

        <section className="pillars-section light-section" id="atuacao">
          <div className="page-shell">
            <div className="section-intro pillars-intro">
              <p className="eyebrow">
                <span className="eyebrow-mark" />
                O que fazemos
              </p>
              <h2>
                Conteúdo bom começa <span>antes</span> de publicar.
              </h2>
              <p>
                Uma equipe estratégica ao seu lado, do posicionamento à leitura do que está
                funcionando.
              </p>
            </div>
            <div className="pillars-grid">
              {pillars.map((pillar) => (
                <article className="pillar-card" key={pillar.number}>
                  <div className="card-topline">
                    <span>{pillar.number}</span>
                    <span className="card-marker" aria-hidden="true" />
                  </div>
                  <h3>{pillar.title}</h3>
                  <p>{pillar.description}</p>
                  <span className="card-rule" aria-hidden="true" />
                </article>
              ))}
            </div>
            <div className="pillars-note">
              <span className="note-mark" aria-hidden="true" />
              <p>Estratégia para sua marca. Operação que cabe na rotina do seu negócio.</p>
              <a href="#processo" aria-label="Veja como funciona nosso processo">
                <ArrowIcon diagonal />
              </a>
            </div>
          </div>
        </section>

        <section className="channels-section" id="canais">
          <div className="page-shell">
            <div className="section-intro channels-intro">
              <p className="eyebrow eyebrow-light">
                <span className="eyebrow-mark" />
                Cada canal tem um papel
              </p>
              <h2>
                Uma ideia central.
                <br />
                <span>Três formas de chegar.</span>
              </h2>
              <p>
                Presença conectada, com uma função clara em cada plataforma — e uma estratégia
                pensada para o seu público.
              </p>
            </div>
            <div className="channels-grid">
              {channels.map((channel) => (
                <article className="channel-card" key={channel.name}>
                  <div className="channel-topline">
                    <span>{channel.label}</span>
                    <span>{channel.number} / 03</span>
                  </div>
                  <div className="channel-art" aria-hidden="true">
                    <span className="channel-art-ring" />
                    <span className="channel-art-glyph">{channel.number}</span>
                    <span className="channel-art-label">MAVI / SOCIAL</span>
                  </div>
                  <h3>{channel.name}</h3>
                  <p className="channel-role">{channel.role}</p>
                  <p className="channel-description">{channel.description}</p>
                  <span className="channel-rule" aria-hidden="true" />
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="process-section light-section" id="processo" ref={processRef}>
          <div className="page-shell">
            <div className="section-intro process-intro">
              <p className="eyebrow">
                <span className="eyebrow-mark" />
                Como funciona
              </p>
              <h2>Um processo que dá forma às boas ideias.</h2>
              <p>Clareza para a estratégia. Continuidade para a operação. Espaço para evoluir.</p>
            </div>
            <div className="process-grid">
              <svg
                className="process-diagram"
                viewBox="0 0 1000 100"
                preserveAspectRatio="none"
                aria-hidden="true"
                focusable="false"
              >
                <path pathLength={1} d="M125 86 C125 8 375 8 375 86" />
                <path pathLength={1} d="M375 86 C375 8 625 8 625 86" />
                <path
                  className="process-diagram-final"
                  pathLength={1}
                  d="M625 86 C625 8 875 8 875 86"
                />
              </svg>
              {steps.map((step, index) => (
                <article className={`process-step process-step-${index + 1}`} key={step.number}>
                  <div className={`step-node${index === steps.length - 1 ? " step-node-last" : ""}`}>
                    <span>{step.number}</span>
                  </div>
                  <h3>{step.title}</h3>
                  <p>{step.description}</p>
                </article>
              ))}
            </div>
            <div className="process-aside">
              <span>01—04</span>
              <p>Um caminho compartilhado, com as próximas etapas sempre à vista.</p>
              <span className="process-aside-mark" aria-hidden="true">
                →
              </span>
            </div>
          </div>
        </section>

        <section className="fit-section">
          <div className="page-shell">
            <div className="fit-heading">
              <div className="fit-heading-copy">
                <p className="eyebrow eyebrow-light">
                  <span className="eyebrow-mark" />
                  Para trabalhar bem juntos
                </p>
                <h2>
                  Estratégia funciona melhor quando existe <span>intenção.</span>
                </h2>
              </div>
              <p className="fit-intro">
                Uma parceria próxima funciona quando há clareza sobre o objetivo e abertura para
                construir com consistência.
              </p>
            </div>
            <div className="fit-grid">
              <article className="fit-card fit-card-yes">
                <div className="fit-card-topline">
                  <span>01 / É PARA VOCÊ</span>
                  <span className="fit-symbol" aria-hidden="true">
                    +
                  </span>
                </div>
                <h3>Você quer construir uma presença que cresce com o negócio.</h3>
                <ul>
                  <li>Quer construir autoridade com consistência.</li>
                  <li>Vê os canais como parte do crescimento do negócio.</li>
                  <li>Topa colaborar em um processo com estratégia e continuidade.</li>
                </ul>
              </article>
              <article className="fit-card fit-card-no">
                <div className="fit-card-topline">
                  <span>02 / TALVEZ NÃO</span>
                  <span className="fit-symbol" aria-hidden="true">
                    –
                  </span>
                </div>
                <h3>Você procura volume de posts sem estratégia.</h3>
                <ul>
                  <li>Procura apenas posts avulsos, sem contexto ou direção.</li>
                  <li>Espera uma fórmula mágica ou resultado garantido.</li>
                  <li>Quer volume de publicação sem estratégia.</li>
                </ul>
              </article>
            </div>
            <p className="fit-footnote">
              <span className="fit-footnote-mark" aria-hidden="true" />
              Sem julgamento: uma conversa ajuda a entender se o formato combina com seu momento.
            </p>
          </div>
        </section>

        <section className="faq-section light-section" id="faq">
          <div className="page-shell faq-layout">
            <div className="section-intro faq-intro">
              <p className="eyebrow">
                <span className="eyebrow-mark" />
                Perguntas frequentes
              </p>
              <h2>O que você quer saber antes de começar.</h2>
              <p>Se sua dúvida não estiver aqui, a gente conversa sobre ela.</p>
              <a className="text-link" href={contactUrl}>
                Envie sua pergunta <ArrowIcon />
              </a>
            </div>
            <div className="faq-list">
              {questions.map(({ question, answer }, index) => (
                <details className="faq-item" key={question}>
                  <summary>
                    <span className="faq-number">0{index + 1}</span>
                    <span>{question}</span>
                    <span className="faq-toggle" aria-hidden="true">
                      +
                    </span>
                  </summary>
                  <p>{answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <ContactSection />
      </main>

      <footer className="site-footer">
        <div className="footer-inner page-shell">
          <BrandMark />
          <p>Estratégia, conteúdo e operação para marcas que querem crescer com intenção.</p>
          <a href="#inicio" className="back-to-top">
            Voltar ao início <span aria-hidden="true">↑</span>
          </a>
          <span className="footer-copyright">© {new Date().getFullYear()} MaviCompany</span>
        </div>
      </footer>

      <script type="application/ld+json">{JSON.stringify(faqSchema)}</script>
    </>
  )
}

export default function App({ pathname }: { pathname?: string } = {}) {
  const currentPath =
    pathname ?? (typeof window === "undefined" ? "/" : window.location.pathname)
  const normalizedPath = currentPath.replace(/\/+$/, "") || "/"

  if (normalizedPath === "/contato") {
    return <ContactPage />
  }

  return <LandingPage />
}
