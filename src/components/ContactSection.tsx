import { useState, type FormEvent } from "react"

const serviceOptions = [
  { value: "social_media_strategy", label: "Estratégia e posicionamento" },
  { value: "instagram_content", label: "Conteúdo para Instagram" },
  { value: "youtube_content", label: "Conteúdo para YouTube" },
  { value: "linkedin_content", label: "Conteúdo para LinkedIn" },
  { value: "multichannel", label: "Estratégia para vários canais" },
  { value: "other", label: "Outro / ainda quero entender" },
] as const

type ServiceInterest = (typeof serviceOptions)[number]["value"]
type FormStatus = { type: "success" | "error"; message: string } | null

function getFieldValue(data: FormData, name: string) {
  const value = data.get(name)
  return typeof value === "string" ? value.trim() : ""
}

function isServiceInterest(value: string): value is ServiceInterest {
  return serviceOptions.some((option) => option.value === value)
}

function ArrowIcon() {
  return (
    <svg
      aria-hidden="true"
      className="arrow-icon"
      viewBox="0 0 20 20"
      fill="none"
      focusable="false"
    >
      <path d="M3.5 10h12m-5-5 5 5-5 5" />
    </svg>
  )
}

function ContactForm() {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [status, setStatus] = useState<FormStatus>(null)

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    const form = event.currentTarget
    const data = new FormData(form)
    const serviceInterest = getFieldValue(data, "service_interest")

    if (!isServiceInterest(serviceInterest)) {
      setStatus({ type: "error", message: "Selecione o assunto da sua mensagem." })
      return
    }

    const submission = {
      full_name: getFieldValue(data, "full_name"),
      email: getFieldValue(data, "email").toLowerCase(),
      phone: getFieldValue(data, "phone") || null,
      service_interest: serviceInterest,
      project_details: getFieldValue(data, "project_details"),
    }

    setIsSubmitting(true)
    setStatus(null)

    try {
      const { supabase } = await import("../lib/supabase")

      if (!supabase) {
        setStatus({
          type: "error",
          message: "O formulário está temporariamente indisponível. Tente novamente mais tarde.",
        })
        return
      }

      const { error } = await supabase.from("contact_submissions").insert(submission)

      if (error) {
        console.error("Contact form submission failed.", { code: error.code })
        setStatus({
          type: "error",
          message:
            "Não foi possível enviar sua mensagem agora. Verifique sua conexão e tente novamente.",
        })
        return
      }

      form.reset()
      setStatus({
        type: "success",
        message: "Recebemos sua mensagem. Em breve entraremos em contato.",
      })
    } catch (error) {
      console.error(
        "Contact form request failed.",
        error instanceof Error ? error.message : "Unknown network error",
      )
      setStatus({
        type: "error",
        message:
          "Não foi possível enviar sua mensagem agora. Verifique sua conexão e tente novamente.",
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <form className="contact-form" onSubmit={handleSubmit} aria-busy={isSubmitting}>
      <div className="contact-form-grid">
        <label className="contact-field">
          <span>
            Nome completo <span className="required-mark" aria-hidden="true">*</span>
          </span>
          <input
            autoComplete="name"
            name="full_name"
            type="text"
            placeholder="Seu nome"
            minLength={2}
            maxLength={120}
            required
          />
        </label>

        <label className="contact-field">
          <span>
            E-mail <span className="required-mark" aria-hidden="true">*</span>
          </span>
          <input
            autoComplete="email"
            name="email"
            type="email"
            placeholder="voce@email.com"
            maxLength={254}
            required
          />
        </label>

        <label className="contact-field">
          <span>Telefone / WhatsApp</span>
          <input
            autoComplete="tel"
            name="phone"
            type="tel"
            placeholder="(00) 00000-0000"
            minLength={8}
            maxLength={32}
          />
        </label>

        <label className="contact-field">
          <span>
            O que você precisa? <span className="required-mark" aria-hidden="true">*</span>
          </span>
          <select name="service_interest" defaultValue="" required>
            <option value="" disabled>
              Selecione
            </option>
            {serviceOptions.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </label>

        <label className="contact-field contact-field-full">
          <span>
            Sobre o seu projeto <span className="required-mark" aria-hidden="true">*</span>
          </span>
          <textarea
            name="project_details"
            placeholder="Conte um pouco sobre o seu negócio e o que você espera."
            rows={5}
            minLength={10}
            maxLength={4000}
            required
          />
        </label>
      </div>

      {status && (
        <p
          className={`contact-form-status contact-form-status-${status.type}`}
          role={status.type === "error" ? "alert" : "status"}
          aria-live={status.type === "error" ? "assertive" : "polite"}
        >
          {status.message}
        </p>
      )}

      <button className="button button-orange contact-submit" type="submit" disabled={isSubmitting}>
        {isSubmitting ? "Enviando..." : "Quero ser contatado"}
        {!isSubmitting && <ArrowIcon />}
      </button>
      <p className="contact-form-privacy">
        Seus dados serão usados apenas para responder à sua solicitação.
      </p>
    </form>
  )
}

export default function ContactSection({
  id = "contato",
  className = "",
  headingLevel = "h2",
}: {
  id?: string
  className?: string
  headingLevel?: "h1" | "h2"
}) {
  const Heading = headingLevel

  return (
    <section className={`contact-section ${className}`.trim()} id={id}>
      <div className="contact-inner page-shell">
        <div className="contact-copy">
          <p className="eyebrow eyebrow-light">
            <span className="eyebrow-mark" />
            O próximo passo
          </p>
          <Heading className="contact-copy-title">
            Sua presença pode trabalhar com mais <span>intenção.</span>
          </Heading>
          <p>
            Conte um pouco sobre seu negócio e os canais que quer desenvolver. Vamos entender juntos
            se a MaviCompany faz sentido para o seu momento.
          </p>
          <a className="button button-orange contact-button" href="#formulario">
            Iniciar uma conversa <ArrowIcon />
          </a>
          <span className="contact-note">Preencha o formulário ao lado para iniciar a conversa.</span>
        </div>

        <div className="contact-form-card" id="formulario">
          <div className="contact-form-card-heading">
            <span className="contact-form-card-symbol" aria-hidden="true">
              ✳
            </span>
            <div>
              <p className="contact-section-eyebrow">VAMOS TRABALHAR JUNTOS</p>
              <h3>Trabalhe conosco</h3>
              <p className="contact-form-card-intro">
                Conte sobre o seu projeto. Os campos com <span aria-hidden="true">*</span> são
                obrigatórios.
              </p>
            </div>
          </div>

          <ContactForm />

          <div className="contact-alternatives">
            <span>Prefere outro canal?</span>
            <a href="mailto:contato@mavicompany.com.br">E-mail</a>
            <a href="https://instagram.com/mavicompanybr" target="_blank" rel="noreferrer">
              Instagram
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
