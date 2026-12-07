
/**
 * Mati R2 Brand Component
 * @version 1.1.0
 * @author Matías Roldán
 * @website https://mati-r2.netlify.app/
 */

const DEFAULTS = Object.freeze({
  href: "https://mati-r2.netlify.app/",
  target: "_blank",
  color: "#3b82f6",
  theme: "dark",
  size: "md",
  title: "Designed & developed by Matías Roldán",
});

const SIZES = Object.freeze({
  xs: 12,
  sm: 14,
  md: 18,
  lg: 24,
  xl: 32,
});

const template = `
  <style>
    :host {
      display: inline-flex;
      vertical-align: middle;
      --brand-color: #3b82f6;
      --logo-text: #fff;
      --logo-size: 18px;
    }

    a {
      display: inline-flex;
      align-items: center;
      gap: .5em;
      font-family: inherit;
      font-size: var(--logo-size);
      font-weight: 750;
      letter-spacing: -.035em;
      color: var(--logo-text);
      text-decoration: none;
      white-space: nowrap;
      cursor: pointer;
      -webkit-tap-highlight-color: transparent;
    }

    .icon {
      display: grid;
      place-items: center;
      flex-shrink: 0;
      padding: .45em;
      border-radius: .5em;
      color: var(--brand-color);

      background: color-mix(
        in srgb,
        var(--brand-color) 10%,
        transparent
      );

      transition:
        background .25s,
        transform .4s cubic-bezier(.34, 1.56, .64, 1);
    }

    svg {
      width: 1.3em;
      height: 1.3em;
      display: block;
    }

    .wordmark {
      line-height: 1;
    }

    .accent {
      color: var(--brand-color);
    }

    a:hover .icon {
      background: color-mix(
        in srgb,
        var(--brand-color) 20%,
        transparent
      );

      transform: rotate(-8deg) scale(1.08);
    }

    a:active .icon {
      transform: scale(.92);
    }

    a:focus-visible {
      outline: 2px solid var(--brand-color);
      outline-offset: 5px;
      border-radius: 6px;
    }

    [hidden] {
      display: none;
    }

    @media (prefers-reduced-motion: reduce) {
      .icon {
        transition: none !important;
        transform: none !important;
      }
    }
  </style>

  <a part="link" aria-label="mati_R2 — Matías Roldán">
    <span class="icon" part="icon">
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="2"
        stroke-linecap="round"
        stroke-linejoin="round"
        aria-hidden="true"
        focusable="false"
      >
        <path d="m18 16 4-4-4-4"/>
        <path d="m6 8-4 4 4 4"/>
        <path d="m14.5 4-5 16"/>
      </svg>
    </span>

    <span class="wordmark" part="wordmark">
      mati<span class="accent" part="accent">_R2</span>
    </span>
  </a>
`;

export function registerMatiR2Logo() {
  // Compatible con SSR y Next.js.
  if (
    typeof window === "undefined" ||
    !window.customElements
  ) {
    return;
  }

  const registry = window.customElements;

  // Evita registros duplicados.
  if (registry.get("mati-r2-logo")) {
    return registry.get("mati-r2-logo");
  }

  class MatiR2Logo extends HTMLElement {
    static observedAttributes = [
      "color",
      "theme",
      "size",
      "href",
      "target",
      "icon-only",
      "title",
    ];

    constructor() {
      super();

      this.attachShadow({
        mode: "open",
      }).innerHTML = template;
    }

    connectedCallback() {
      this.update();
    }

    attributeChangedCallback(name, oldValue, newValue) {
      if (oldValue !== newValue) {
        this.update();
      }
    }

    update() {
      const a = this.shadowRoot.querySelector("a");
      const wordmark =
        this.shadowRoot.querySelector(".wordmark");

      // COLOR
      const color = this.getAttribute("color");

      if (
        color &&
        window.CSS &&
        CSS.supports("color", color)
      ) {
        a.style.setProperty("--brand-color", color);
      } else {
        a.style.removeProperty("--brand-color");
      }

      // TEMA
      const theme =
        this.getAttribute("theme") || DEFAULTS.theme;

      a.style.setProperty(
        "--logo-text",
        theme === "light" ? "#0f172a" : "#ffffff"
      );

      // TAMAÑO
      const size =
        this.getAttribute("size") || DEFAULTS.size;

      const fontSize = Object.hasOwn(SIZES, size)
        ? SIZES[size]
        : SIZES.md;

      a.style.setProperty(
        "--logo-size",
        `${fontSize}px`
      );

      // MODO ICONO
      wordmark.hidden = this.hasAttribute("icon-only");

      // ENLACE AL PORTFOLIO
      const href =
        this.getAttribute("href") || DEFAULTS.href;

      let safeHref = DEFAULTS.href;

      try {
        const url = new URL(href, document.baseURI);

        const allowedProtocols = [
          "http:",
          "https:",
          "mailto:",
          "tel:",
        ];

        if (allowedProtocols.includes(url.protocol)) {
          safeHref = href;
        }
      } catch {
        // Si la URL no es válida, usa el portfolio.
      }

      a.setAttribute("href", safeHref);

      // NUEVA PESTAÑA POR DEFECTO
      const target =
        this.getAttribute("target") || DEFAULTS.target;

      a.target = target === "_self"
        ? "_self"
        : "_blank";

      a.rel = "noopener noreferrer";

      // TOOLTIP
      a.title =
        this.getAttribute("title") || DEFAULTS.title;

      // ACCESIBILIDAD
      a.setAttribute(
        "aria-label",
        a.target === "_blank"
          ? "mati_R2 — Matías Roldán (opens in a new tab)"
          : "mati_R2 — Matías Roldán"
      );
    }
  }

  registry.define("mati-r2-logo", MatiR2Logo);

  return MatiR2Logo;
}

// Registro automático.
registerMatiR2Logo();
