import './HeroPortrait.scss'

export default function HeroPortrait() {
  return (
    <figure className="hero-portrait">
      <svg className="hero-portrait__shape" viewBox="0 0 220 224" aria-hidden="true">
        <path d="M12 79Q27 36 69 29L117 12Q161 2 179 36L190 61Q222 89 211 126L215 154Q211 188 164 199L98 216Q44 221 24 184L15 153Q-4 125 12 79Z" />
      </svg>
      <img src="/images/about/amanda.webp" alt="Amanda wearing a backwards cap and a graphic T-shirt" />
      <svg className="hero-portrait__stars" viewBox="0 0 80 80" aria-hidden="true">
        <path d="M24 7Q28 29 47 29Q27 33 29 55Q22 34 3 35Q24 29 24 7Z" />
        <path d="M62 43Q63 56 77 60Q64 60 59 76Q60 61 46 58Q60 57 62 43Z" />
      </svg>
      <figcaption>
        Oh, hi! That's me.
        <svg viewBox="0 0 64 36" aria-hidden="true">
          <path d="M60 4Q48 34 5 24M17 15L4 24L16 33" />
        </svg>
      </figcaption>
    </figure>
  )
}
