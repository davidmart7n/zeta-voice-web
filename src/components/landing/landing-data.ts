export type SectionMeta = {
  eyebrow: string;
  title: string;
  subtitle: string;
};

/** Única fuente de verdad del destino del CTA. Si cambia la URL, se cambia aquí. */
export const appUrl = "https://app.zetamakers.com/auth/register";

/**
 * El CTA se repite en cuatro sitios (hero, prueba, oferta y cierre)
 * y en los cuatro dice exactamente lo mismo. Eso es a propósito.
 */
export const signupCta = {
  button: "Ver mi primer post gratis",
  micro: "Cuenta gratis. Sin tarjeta, sin llamada.",
};

export const hero = {
  preheader: "PARA FOUNDERS B2B QUE NO TIENEN UNA HORA AL DÍA",
  title: "Eres el mejor en lo tuyo. Pero en LinkedIn no existes.",
  subtitle:
    "Llevas meses posponiéndolo por falta de tiempo. Y mientras tú callas, otros con la mitad de tu experiencia se están llevando tu mercado.",
  cta: "Ver mi primer post gratis",
  ctaSubtext: "Cuenta gratis. El primero lo tienes escrito nada más entrar.",
  imageSrc: "/landing/antes-despues-voice.png",
  imageAlt: "Vista principal del hub de clientes de Zeta Voice",
};

export type ProblemTruth = {
  step: string;
  hook: string;
  body: string;
};

export const problemSection: SectionMeta = {
  eyebrow: "Lo que pasa mientras tú no publicas",
  title: "Sabes que deberías publicar. Y no haces nada.",
  subtitle: "Primero lo que pasa fuera. Después lo que te dices dentro.",
};

export const problemTruths: ProblemTruth[] = [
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

export const problemSymptomsLead =
  "Y esto es lo de dentro. Marca la que hayas dicho en voz alta este mes.";

export type ProblemSymptom = {
  icon: string;
  title: string;
  body: string;
};

export const problemSymptoms: ProblemSymptom[] = [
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
    title: "5 posts semanales sin perder un segundo",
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
    "Hice más de dos millones de vistas como creador. Te lo cuento no porque tenga nada que ver con tu sector, sino porque ahí aprendí lo único que importa: la atención se gana apareciendo. Todas las semanas. Y que dejar de aparecer te borra en un mes.",
    "Lo dejé cuando el trabajo de verdad me comió la agenda. Y probé lo mismo que has probado tú: editores, una agencia, ChatGPT. Demasiadas reuniones para resultados mediocres, y textos que no sonaban a mí.",
    "Así que construí Zeta Voice para mí. Un sistema que saca mi historia, mi experiencia y lo que sé, y publica con mi voz sin que yo me siente a escribir. Si quieres ver qué incluye y cuánto cuesta, lo tienes un poco más abajo.",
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
      src: "/landing/grabando-corporativo-vertical.png",
      alt: "David Martín grabando contenido",
      label: "Grabando",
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
      text: "Acabas de empezar y 99 € al mes te duelen de verdad. Entonces hoy no es para ti. Mira los tres posts gratis y vuelve cuando el precio sea una línea más en la cuenta.",
    },
    {
      icon: "✕",
      text: "No quieres crecer. No te gusta vender ni que te vendan. Esto va de lo contrario, así que nos vamos a llevar mal.",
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

export const proofSection: SectionMeta = {
  eyebrow: "Prueba, no adjetivos",
  title: "Lo que te puedo enseñar hoy, y lo que no.",
  subtitle: "",
};

export type ProofCase = {
  name: string;
  role: string;
  result: string;
};

/**
 * Vacío a propósito: no inventamos casos.
 * En cuanto haya uno con cifra y con nombre, se añade aquí y la sección lo pinta sola.
 */
export const proofCases: ProofCase[] = [];

export const proofNote = {
  paragraphs: [
    "No te voy a enseñar cuarenta casos de éxito. No los tengo. Llevamos poco, y prefiero decírtelo yo antes de que lo pienses tú.",
    "Tampoco te voy a enseñar capturas de cuentas que no son mías, ni porcentajes sacados de un informe que ninguno de los dos ha leído.",
    "Lo que sí te puedo enseñar es el sistema por dentro: el contexto que carga sobre tu empresa, cómo escribe un post con tu voz y cómo lo apruebas desde el móvil en menos de un minuto.",
    "Lo miras tú y decides tú. A estas alturas es la única prueba que me parece honesta.",
  ],
};

export const offerSection: SectionMeta = {
  eyebrow: "Qué recibes y qué cuesta",
  title: "99 € al mes. Esto es lo que entra.",
  subtitle: "",
};

export type OfferItem = {
  title: string;
  body: string;
};

export const offerItems: OfferItem[] = [
  {
    title: "5 posts semanales, escritos con tu voz",
    body: "No son plantillas rellenadas. El sistema busca el ángulo en tu sector, escribe el post y te lo deja listo.",
  },
  {
    title: "Un onboarding, una vez",
    body: "Una hora contándonos quién eres, qué haces y cómo piensas. Es introspección, no formulario. Y no se repite.",
  },
  {
    title: "Aprobación desde el móvil",
    body: "Te llega un aviso. Lees, apruebas con un toque, publicado. Menos de diez minutos a la semana.",
  },
  {
    title: "El contexto de tu empresa, en un sitio",
    body: "Deja de estar repartido entre audios de WhatsApp, Notion y lo que recuerdes. Cada iteración lo deja mejor.",
  },
];

export const offerPrice = {
  amount: "99 €",
  period: "al mes",
  lines: [
    "Antes de pagar nada, el sistema te escribe tres posts gratis. Si no suenan a ti, no sigues.",
    "Y te digo el precio aquí y no al final, para que no pierdas diez minutos si no es tu rango.",
  ],
  sayNo:
    "Y si lo que esperas es que el sistema escriba sin que tú cuentes nada, no entres. Esto saca lo que ya sabes. No lo inventa.",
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
    q: "¿Qué pasa exactamente cuando me registro?",
    a: "Creas la cuenta, nos cuentas quién eres y qué hace tu empresa, y el sistema te escribe el primer post con tu voz ahí mismo. El segundo te llega a las 24 horas y el tercero a las 48. Son tres y son gratis. A partir de ahí decides si te pasas a los 99 € al mes.",
  },
  {
    q: "¿Tengo que poner la tarjeta para los tres posts?",
    a: "No. Ni tarjeta, ni llamada, ni comercial detrás. Si los tres posts no suenan a ti, no haces nada y ahí se acaba.",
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
    q: "¿Y si lo que escribe no suena a mí?",
    a: "Entonces no lo publicas. Nada sale sin que tú lo leas y lo apruebes. Y para eso están los tres posts gratis: son la prueba, no un folleto. Si al leerlos piensas «yo esto no lo diría», lo sabrás el primer día y no el tercer mes.",
  },
];

export const signupClose = {
  title: "Tres posts con tu voz. Gratis. Y luego decides.",
  paragraphs: [
    "Creas la cuenta y el primer post lo tienes escrito nada más entrar. El segundo a las 24 horas. El tercero a las 48.",
    "Los lees. Si suenan a ti, te pasas a 99 € al mes y publicas todas las semanas sin volver a abrir un documento en blanco. Si no suenan a ti, cierras la pestaña y no te vuelvo a escribir.",
    "No hay tarjeta. No hay llamada. No hay demo de cuarenta y cinco minutos con un comercial esperando a que cojas el teléfono.",
  ],
  sayNo:
    "Si lo que buscas es que alguien lo haga todo sin que tú cuentes nada, no te registres. Esto saca lo que ya sabes. No lo inventa.",
};

/**
 * Texto de la newsletter. No se renderiza en ningun sitio ahora mismo:
 * la ocultamos porque todavia no la tenemos activa (ver el bloque
 * comentado en sections/signup-cta-section.tsx). Se guarda aqui para
 * cuando arranque. Mientras tanto, la landing no la menciona en ningun
 * sitio: no prometemos correos que hoy no salen.
 */
export const newsletter = {
  title: "¿Todavía no quieres cuenta?",
  body: "Te escribo con ideas incómodas sobre tecnología, negocio y cómo dominar tu mercado publicando sin mover un dedo. Si entras, te venderé mis servicios. Si no te gusta, te das de baja con un click. No dejamos traumas psicológicos a nadie.",
  button: "Recibir el primer correo",
};

export const microcopy = {
  placeholder: "tu@empresa.com",
  trustLine: "Sin compromiso. Entras y sales.",
};

export const bridgeTexts = {
  afterHero:
    "No es una opinión. Es lo que pasa cada semana en tu perfil.",
  afterProblem:
    "Y lo intentaste arreglar. Dos veces.",
  afterResults:
    "Esto no lo diseñó una IA ni una consultora. Lo construyó alguien que lo necesitaba tanto como tú.",
};