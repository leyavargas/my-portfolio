// Configuración por sitio. El mismo código construye tres sitios (UX, Brand y Strategy);
// la variable de entorno PUBLIC_SITE ("ux", "brand" o "strategy") decide cuál se usa.
// Todo lo demás (estilos, componentes, diseño) es compartido.

export const SITE_IDS = ['ux', 'brand', 'strategy'] as const;
export type SiteId = (typeof SITE_IDS)[number];

type Link = { label: string; href: string };

interface SiteConfig {
  /** Dirección pública del sitio (para links absolutos y la vista previa al compartir). */
  url: string;
  /** Rol en el título de la pestaña: "Leyla Vargas — <role>". */
  role?: string;
  /** Descripción para Google y la vista previa al compartir. */
  description: string;
  /** Titular del hero del inicio. Cada elemento es una línea en pantallas anchas. */
  heroTitle: string[];
  /** Tira de disciplinas sobre el titular del hero. */
  disciplines: string[];
  /** Escala del tamaño del titular del hero (1 = tamaño normal). Para frases más largas. */
  heroTitleScale?: number;
  /** Imagen de fondo del hero (en /public) en lugar del video, y color del texto encima. */
  heroImage?: { src: string; textColor: string };
  about: {
    title: string;
    paragraphs: string[];
    /** Texto provisional: se muestra con una marca visible de "pendiente". */
    pending?: boolean;
  };
  /** Links del footer además de Home y LinkedIn (comunes a ambos sitios). */
  footerLinks: Link[];
}

/** Imagen del hero del inicio, igual en los tres sitios. */
const HERO_IMAGE = { src: '/hero/cover-image-v2.jpg', textColor: '#43546D' };

export const sites: Record<SiteId, SiteConfig> = {
  ux: {
    url: 'https://www.leylavargas.com',
    role: 'UX/UI Designer',
    description: 'UX/UI design portfolio: research, design systems and human-centered interfaces.',
    heroTitle: ['Product designer with a', 'background in brand identity'],
    heroImage: HERO_IMAGE,
    disciplines: ['Product Design', 'UX/UI', 'Visual Systems'],
    about: {
      title: 'Hello, hello!',
      paragraphs: [
        'I’m Leyla, senior designer with 10 years of experience in brand and visual design, now focused on digital product.',
        'Around 2020, at DiDi, I started applying product thinking to brand work. As Senior Marketing Designer focused on Digital Design, I led two interconnected design systems across eight Latin American markets, using methods like user surveys, heuristic evaluation, and iterative testing.',
        'I’m drawn to complex problems that need both systematic thinking and clear visual direction, and I believe good design makes complexity easier to navigate.',
      ],
    },
    footerLinks: [],
  },
  brand: {
    url: 'https://www.leylavargas.net',
    description: 'Bridging conceptual thinking and scalable visual systems.',
    heroTitle: ['Bridging conceptual thinking', 'and scalable visual systems'],
    heroImage: HERO_IMAGE,
    // 85% del tamaño normal: así la primera línea cabe completa en laptops y monitores.
    heroTitleScale: 0.85,
    disciplines: ['Art Direction', 'Illustration', 'Visual Systems'],
    about: {
      title: 'Hello, hello!',
      paragraphs: [
        'I’m Leyla, a designer who turns ideas into clear concepts and scalable visual systems. With more than ten years of experience, I work across brand strategy, art direction, and product, guiding execution across markets, channels, and contexts.',
        'I consider myself a designer first. Illustration has been part of my work from the beginning, first as a practical tool born out of necessity, and later as a deeper practice, formalized with a postgraduate degree from EINA in Barcelona. For me, illustration isn’t decoration, but a way of solving problems that other tools can’t.',
      ],
    },
    footerLinks: [
      { label: 'Behance', href: 'https://www.behance.net/meteorita_' },
    ],
  },
  strategy: {
    // Todavía sin dominio propio: cambiar por la dirección definitiva cuando exista.
    url: 'https://strategy-portfolio-six.vercel.app',
    role: 'Design Strategist',
    description: 'Design strategist turning complex problems into clear decisions.',
    heroTitle: ['Design strategist turning complex', 'problems into clear decisions.'],
    heroImage: HERO_IMAGE,
    heroTitleScale: 0.85,
    disciplines: ['Design Strategy', 'Research', 'Systems Thinking'],
    about: {
      title: 'Hello, hello!',
      paragraphs: [
        'I’m Leyla, a design strategist who turns complex problems into clear decisions, brands, and services. In more than ten years of brand and visual design, conceptualization has always been my strength: finding the idea at the center of a problem and defining how it should come to life.',
        'At DiDi, I started applying product thinking to brand work. I led two interconnected design systems across eight Latin American markets and redesigned how our team received requests, cutting back-and-forth with stakeholders. Since then, I’ve added formal training in UX and research.',
        'I’m drawn to challenges that need both systematic thinking and clear strategic direction.',
      ],
    },
    footerLinks: [],
  },
};

// Si PUBLIC_SITE no está definida, o está vacía, se construye el sitio UX por defecto.
const DEFAULT_SITE: SiteId = 'ux';
const raw = (import.meta.env.PUBLIC_SITE ?? '').trim().toLowerCase() || DEFAULT_SITE;
if (!(SITE_IDS as readonly string[]).includes(raw)) {
  throw new Error(`PUBLIC_SITE="${raw}" no es válido. Usa uno de: ${SITE_IDS.join(', ')}.`);
}

/** Sitio que se está construyendo. */
export const currentSiteId = raw as SiteId;
export const currentSite = sites[currentSiteId];
