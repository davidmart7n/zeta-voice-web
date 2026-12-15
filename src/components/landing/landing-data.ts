export type SectionMeta = {
  eyebrow: string;
  title: string;
  subtitle: string;
};

export const hero = {
  preheader: "PARA FOUNDERS B2B QUE NO TIENEN UNA HORA AL DÍA",
  title: "Eres el mejor en lo tuyo. Pero en LinkedIn no existes.",
  subtitle:
    "Llevas meses posponiéndolo por falta de tiempo. Y mientras tú callas, otros con la mitad de tu experiencia se están llevando tu mercado.",
  cta: "Quiero cambiar esto (sin perder tiempo)",
  ctaSubtext: "Sin tarjeta. Sin llamada.",
  imageSrc: "/landing/antes-despues-voice.png",
  imageAlt: "Vista principal del hub de clientes de Zeta Voice",
};

export type RealityTruth = {
  step: string;
  hook: string;
  body: string;
};

export const realitySection: SectionMeta = {
  eyebrow: "3 verdades incómodas para tu cartera",
  title: "Lo que está pasando en tu LinkedIn hoy.",
  subtitle: "",
};

export const realityTruths: RealityTruth[] = [
  {
    step: "01",
    hook: "Te investigan y no te lo dicen.",
    body: "Después de una llamada o un mensaje, tu cliente abre tu perfil. Encuentra un perfil parado. No te lo va a comentar nunca: simplemente deja de contestar.",
  },
  {
    step: "02",
    hook: "Entras siempre en frío.",
    body: "Si no te ha leído antes en su feed, tu mensaje es un desconocido pidiendo una reunión. Si te ha leído tres veces, eres alguien con el que ya tenía ganas de hablar.",
  },
  {
    step: "03",
    hook: "Tu sector está callado. Y esa es tu mejor noticia.",
    body: "Casi nadie en tu industria publica con constancia. No por vagos: por lo mismo que tú, no tienen la hora. El sitio se lo queda el que abra la boca primero.",
  },
];

export const painSection: SectionMeta = {
  eyebrow: "Lo que vives cada lunes",
  title: "Sabes que deberías publicar. Y no haces nada.",
  subtitle: "Marca mentalmente la que has dicho en voz alta este mes.",
};

export type PainSymptom = {
  icon: string;
  title: string;
  body: string;
};

export const painSymptoms: PainSymptom[] = [
  {
    icon: "01",
    title: "«Mañana lo publico, hoy no tengo tiempo»",
    body: "Llevas semanas diciéndolo. No es pereza: es que regalarle una hora a LinkedIn cada día es un lujo que tu agenda no tiene.",
  },
  {
    icon: "02",
    title: "«Lo que cierra ventas lo digo con la boca»",
    body: "El argumento letal que te compra un cliente lo dices tú en una reunión. En LinkedIn, ni rastro. Tu mejor contenido está atrapado en tu cabeza.",
  },
  {
    icon: "03",
    title: "«Este post no suena a mí (parece de robot)»",
    body: "Lo escribes tú, ChatGPT, o un copywriter que no conoce tu sector. El resultado es el mismo: no hay tono propio ni autenticidad. Y eso ni vende ni engancha.",
  },
  {
    icon: "04",
    title: "«El bobo sigue posteando»",
    body: "Tú, otra semana sin publicar. Y el tipo con menos experiencia ya publicó tres veces. No porque sea mejor — porque sabe la importancia de estar presente.",
  },
];

export const enemyComparisonSection: SectionMeta = {
  eyebrow: "Lo que ya has probado",
  title: "Los parches \"lógicos\"",
  subtitle: "",
};

export type EnemyContrast = {
  label: string;
  now: string;
  zeta: string;
};

export type EnemyIntroOption = {
  title: string;
  body: string;
};

export type EnemyIntro = {
  lead: string;
  options: EnemyIntroOption[];
  closing: string;
};

export const enemyComparison = {
  intro: {
    lead: "Seguro que ya has probado una de estas dos cosas:",
    options: [
      {
        title: "La agencia (o el copywriter) de miles de euros.",
        body:
          "Les pagas para delegar, y te roban el tiempo con tres reuniones a la semana. Al final te entregan textos y resultados que no suenan a ti. Y acabas corrigiéndolos tú mismo.",
      },
      {
        title: "✨ ChatGPT ✨.",
        body:
          "Le pides un post. Te devuelve un texto robótico lleno de emojis y expresiones que no usas. Y en total, 2 horas gastadas en editarlo para que sea publicable.",
      },
    ],
    closing: "Mediocridad devuelve mediocridad.",
  } satisfies EnemyIntro,
  bridge: "Lo que montamos es otra cosa. Te lo cuento en cuatro líneas.",
  contrasts: [
    {
      label: "Las ideas",
      now: "Ahora dependes de tu inspiración o de las alucinaciones de ChatGPT.",
      zeta: "Nosotros buscamos las tendencias de tu sector y escribimos desde cero.",
    },
    {
      label: "Tu voz",
      now: "Ahora cambia según quién demonios te escriba esta semana.",
      zeta: "Nosotros la extraemos una sola vez. El sistema aprende de ti y la clava en cada post.",
    },
    {
      label: "El contexto",
      now: "Ahora lo tienes tirado entre audios de WhatsApp, Notion y lo que recuerdes.",
      zeta: "Con nosotros, vive en un sistema centralizado.",
    },
    {
      label: "El tiempo (lo más importante)",
      now: "Ahora sufres cadenas de emails y mensajes de «¿puedes revisar esto, porfa?».",
      zeta: "Con nosotros te llega un aviso al móvil. Lees, apruebas con un toque, publicado. Tu voz y tu cabeza, sin tu tiempo.",
    },
  ] satisfies EnemyContrast[],
};

export const resultsSection: SectionMeta = {
  eyebrow: "EL RETORNO DE TU INVERSIÓN",
  title: "Recuperas tu autoridad. Y dejas de regalar clientes.",
  subtitle: "Esto no es \"marca personal\" vacía. Es un canal de captación autónomo y constante.",
};

export type ResultOutcomeAccent = "cyan" | "emerald" | "amber";

export type ResultOutcome = {
  icon: string;
  title: string;
  body: string;
  accent: ResultOutcomeAccent;
};

export const resultsOutcomes: ResultOutcome[] = [
  {
    icon: "01",
    title: "1 a 5 posts por semana sin perder un segundo",
    body: "Aparecen listos en tu móvil. Apruebas el lunes y sigues con tu semana. No vuelves a abrir un documento en blanco.",
    accent: "cyan",
  },
  {
    icon: "02",
    title: "Tus clientes te leen y responden",
    body: "Te empiezan a leer en silencio. Cuando se deciden a escribirte, ya confían. No es puerta fría: es puerta abierta.",
    accent: "emerald",
  },
  {
    icon: "03",
    title: "Dejas de corregir textos cada semana",
    body: "Lo que se publica suena a ti. No a un becario, no a ChatGPT. Te leen y piensan: «lo ha escrito él».",
    accent: "amber",
  },
];

export const foundersSection: SectionMeta = {
  eyebrow: "Por qué existe esto",
  title: "",
  subtitle: "",
};

export type FounderProfile = {
  name: string;
  imageSrc: string;
  imageAlt: string;
  linkedIn: string;
  signature: string;
};

export type ScenePhoto = {
  src: string;
  alt: string;
  label: string;
  aspect: "horizontal" | "vertical";
  colSpan?: number;
};

export const founders = {
  noteTitle: "Yo también dejé de publicar",
  noteParagraphs: [
    "Como creador, construí una audiencia de más de 2 millones de vistas. Aprendí cómo captar atención y generar interés. Y era una gran pasión. Pero con las responsabilidades profesionales reales, me vi obligado a dejarlo.",
    "Contratar editores o una agencia me exigía demasiadas reuniones para resultados mediocres. ChatGPT daba pena leerlo y no era una solución completa. ¡No había algo premium para el profesional que quiere publicar pero tiene mil cosas que hacer!",
    "Así que construí Zeta Voice para mí. Un sistema que extrae mi historia, experiencia y conocimiento, y publica en piloto automático con mi propia voz. Si quieres ver exactamente cómo lo hacemos por dentro, déjame tu correo aquí abajo.",
  ],
  founder: {
    name: "David",
    imageSrc: "/landing/grabando-corporativo-vertical.png",
    imageAlt: "David Martín, fundador de Zeta Makers, grabando contenido",
    linkedIn: "https://www.linkedin.com/in/david-mart%C3%ADn-encuentra",
    signature: "David Martín",
  } satisfies FounderProfile,
  scenePhotos: [
    {
      src: "/landing/grabando-horizontal.png",
      alt: "David grabando contenido de vídeo",
      label: "Grabando",
      aspect: "horizontal",
      colSpan: 2,
    },
    {
      src: "/landing/grabando-corporativo-vertical.png",
      alt: "David grabando contenido corporativo vertical",
      label: "Grabando",
      aspect: "vertical",
    },
    {
      src: "/landing/perfil-tiktok.PNG",
      alt: "Perfil de TikTok de David, creador de contenido",
      label: "TikTok Fútbol",
      aspect: "vertical",
    },
    {
      src: "/landing/programando-norrsken.jpg",
      alt: "David en un espacio de trabajo Norrsken",
      label: "Tech",
      aspect: "vertical",
    },
    {
      src: "/landing/programando-terraza.jpg",
      alt: "David programando al aire libre en una terraza",
      label: "Visión",
      aspect: "vertical",
    },
    {
      src: "/landing/programando-cafeteria.jpg",
      alt: "David trabajando en una cafetería",
      label: "Pasión",
      aspect: "vertical",
    },
  ] satisfies ScenePhoto[],
};

export const notForSection: SectionMeta = {
  eyebrow: "Antes de seguir, una aclaración",
  title: "Esto no es para todo el mundo",
  subtitle: "",
};

export type NotForItem = {
  icon: string;
  text: string;
};

export const notFor: {
  notThem: NotForItem[];
  yesThem: NotForItem[];
} = {
  notThem: [
    {
      icon: "✕",
      text: "Acabas de empezar y no tienes presupuesto. El servicio no es para ti, la newsletter quizás.",
    },
    {
      icon: "✕",
      text: "No quieres crecer. No te gusta vender ni que te vendan. Ni el servicio, ni la newsletter son para ti.",
    },
  ],
  yesThem: [
    {
      icon: "✓",
      text: "Sabes que tu empresa es buena, pero en LinkedIn nadie se ha enterado.",
    },
    {
      icon: "✓",
      text: "Quieres que te conozcan y vender más, sin pasarte horas delante del teclado cada semana.",
    },
  ],
};

export const faqSection: SectionMeta = {
  eyebrow: "\"MMM tengo alguna duda\"",
  title: "Dudas posibles y respuestas sinceras.",
  subtitle: "Sin letra pequeña.",
};

export const faqItems = [
  {
    q: "¿De verdad hace falta todo un \"sistema\" para unos posts en LinkedIn?",
    a: "No. Puedes hacerlo tú. Buscas la idea. Escribes el post. No te suena a ti. Lo reescribes. Le pides a la IA que le quite los emojis. Te los vuelve a poner. Buscas una imagen. No encaja. Otra. Le pones el logo. Se lo quitas. Son las 00:40 y mañana tienes tres reuniones. Eso es un martes. Nosotros hacemos ese martes veinte veces al mes, y tú lees y apruebas desde el móvil.",
  },
  {
    q: "¿Cuánto tiempo me quita al principio?",
    a: "Al inicio completas un onboarding para que aprendamos quién eres, qué haces, qué has hecho y cómo piensas. Es introspección, no burocracia. A partir de ahí el sistema va solo: menos de 10 minutos a la semana si quieres pre-validar desde el móvil.",
  },
  {
    q: "¿Para qué tipo de perfiles de empresa encaja mejor?",
    a: "Cualquiera que se tome en serio su carrera debería publicar en LinkedIn. Pero si quieres que te diga a quién le cuesta más dinero su silencio: directivos, autónomos y fundadores de empresas B2B, consultoras, agencias, startups y SaaS. Gente a la que su cliente busca por el nombre antes de contestarle.",
  },
  {
    q: "¿Cuánto tarda en verse el impacto?",
    a: "La consistencia es inmediata. En las primeras semanas notarás más autoridad percibida en tu sector y entrada de conversaciones comerciales con clientes que te investigaban en la sombra.",
  },
  {
    q: "¿Qué mandáis en el newsletter?",
    a: "Ideas incómodas sobre tecnología, negocio y, sobre todo, cómo dominar el mercado publicando contenido premium a lo bestia sin mover un dedo.",
  },
];

export const emailCta = {
  title: "Te cuento los secretos de nuestros procesos.",
  paragraphs: [
    "Corto y directo al valor.",
    "Las claves que hacen que nuestros clientes estén en la mente de su audiencia todos los días sin escribir una sola línea.",
    "Si entras, te educaré sobre el futuro del contenido y te venderé mis servicios. Si no te gusta, te das de baja con un click. No dejamos traumas psicológicos a nadie.",
    "Pon tu correo si quieres recibir el primero hoy.",
  ],
  button: "Recibir el primer correo hoy",
};

export const microcopy = {
  placeholder: "tu@empresa.com",
  trustLine: "Sin compromiso. Entras y sales.",
};

export const bridgeTexts = {
  afterHero:
    "No es una opinión. Es lo que pasa cada semana en tu perfil.",
  afterReality:
    "Pero la verdad es que saberlo no cambia nada.",
  afterPain:
    "Y lo intentaste arreglar. Dos veces.",
  afterResults:
    "Esto no lo diseñó una IA ni una consultora. Lo construyó alguien que lo necesitaba tanto como tú.",
};