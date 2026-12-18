import './HeroPortrait.scss'

export default function HeroPortrait() {
  return (
    <figure className="hero-portrait">
      <svg className="hero-portrait__shape" viewBox="0 0 220 224" aria-hidden="true">
        <path id="portrait-cutout" d="M12 79Q27 36 69 29L117 12Q161 2 179 36L190 61Q222 89 211 126L215 154Q211 188 164 199L98 216Q44 221 24 184L15 153Q-4 125 12 79Z" />
        <clipPath id="portrait-ink-clip">
          <use href="#portrait-cutout" />
        </clipPath>
        <g className="hero-portrait__doodle">
          <rect x="-47" y="2" width="70" height="58" pointerEvents="all" stroke="none" />
          <g id="portrait-friend">
            <g transform="rotate(-12 -10 19)">
              <path d="M-8 5C-17 3-25 10-24 20S-16 34-8 33C1 32 6 25 4 16S-3 4-11 5" />
              <path d="M-15 16v2M-5 15.5l.2 2" strokeWidth="2.6" />
              <path d="M-16 23Q-10 30-4 22" />
            </g>
            <path d="M-6 33Q4 47 17 56T47 74M1 42Q-14 56-29 46M6 47Q19 37 40 44" />
            <g className="hero-portrait__wave">
              <g className="hero-portrait__hand">
                <path d="M-29 46Q-36 41-36 29" />
                <path d="M-36 29Q-42 28-43 21Q-44 17-40 20L-39 21L-41 13Q-41 10-38 12L-35 19L-34 11Q-32 8-31 12L-32 20Q-27 14-27 18Q-28 26-36 29Z" />
              </g>
            </g>
          </g>
        </g>
        <g clipPath="url(#portrait-ink-clip)" pointerEvents="none">
          <use href="#portrait-friend" className="hero-portrait__doodle hero-portrait__ink" />
        </g>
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
