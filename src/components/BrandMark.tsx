export function BrandMark({ homeHref = "#inicio" }: { homeHref?: string }) {
  return (
    <a className="brand-mark" href={homeHref} aria-label="MaviCompany, início">
      <span className="brand-symbol" aria-hidden="true">
        ✳
      </span>
      <span>
        Mavi<span className="brand-light">Company</span>
      </span>
      <span className="brand-period">.</span>
    </a>
  )
}
