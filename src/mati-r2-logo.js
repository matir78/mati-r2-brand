const template = `<style>
:host{display:inline-flex;vertical-align:middle;--brand-color:#3b82f6;--logo-text:#fff;--logo-size:18px}
a{display:inline-flex;align-items:center;gap:.5em;font-family:inherit;font-size:var(--logo-size);font-weight:750;letter-spacing:-.035em;color:var(--logo-text);text-decoration:none;white-space:nowrap}
.icon{display:grid;place-items:center;padding:.45em;border-radius:.5em;color:var(--brand-color);background:color-mix(in srgb,var(--brand-color) 10%,transparent);transition:background .25s,transform .4s cubic-bezier(.34,1.56,.64,1)}
svg{width:1.3em;height:1.3em}.accent{color:var(--brand-color)}
a:hover .icon{background:color-mix(in srgb,var(--brand-color) 20%,transparent);transform:rotate(-8deg) scale(1.08)}a:active .icon{transform:scale(.92)}a:focus-visible{outline:2px solid var(--brand-color);outline-offset:5px;border-radius:6px}[hidden]{display:none}
@media(prefers-reduced-motion:reduce){.icon{transition:none!important;transform:none!important}}
</style><a aria-label="mati_R2"><span class="icon"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m18 16 4-4-4-4"/><path d="m6 8-4 4 4 4"/><path d="m14.5 4-5 16"/></svg></span><span class="wordmark">mati<span class="accent">_R2</span></span></a>`;
export function registerMatiR2Logo(){
 if(typeof window==='undefined'||!window.customElements)return;
 if(customElements.get('mati-r2-logo'))return customElements.get('mati-r2-logo');
 class MatiR2Logo extends HTMLElement{
 static observedAttributes=['color','theme','size','href','target','icon-only'];
 constructor(){super();this.attachShadow({mode:'open'}).innerHTML=template;}
 connectedCallback(){this.update();}
 attributeChangedCallback(){this.update();}
 update(){const a=this.shadowRoot.querySelector('a');const sizes={xs:12,sm:14,md:18,lg:24,xl:32};const color=this.getAttribute('color');if(color&&CSS.supports('color',color))a.style.setProperty('--brand-color',color);else a.style.removeProperty('--brand-color');const theme=this.getAttribute('theme');a.style.setProperty('--logo-text',theme==='light'?'#0f172a':'#ffffff');a.style.setProperty('--logo-size',`${sizes[this.getAttribute('size')]||18}px`);this.shadowRoot.querySelector('.wordmark').hidden=this.hasAttribute('icon-only');const href=this.getAttribute('href');a.removeAttribute('href');if(href){try{const url=new URL(href,document.baseURI);if(['http:','https:','mailto:','tel:'].includes(url.protocol))a.setAttribute('href',href);}catch{}}a.target=this.getAttribute('target')==='_blank'?'_blank':'_self';a.rel='noopener noreferrer';}
 }
 customElements.define('mati-r2-logo',MatiR2Logo);return MatiR2Logo;
}
registerMatiR2Logo();
