/*
 * DESIGN: Industrial Precision
 * Static UI copy (headings, buttons, labels) that lives directly in JSX,
 * as opposed to content data (services, events, etc.) which is bilingual
 * inside data/site.ts. TypeScript enforces that pt/en stay in sync.
 */
import type { Lang } from "@/contexts/LanguageContext";

export interface Translations {
  navbar: {
    freeConsult: string;
    contact: string;
    toggleMenu: string;
  };
  footer: {
    tagline: string;
    navigation: string;
    services: string;
    contact: string;
    rights: string;
  };
  hero: {
    eyebrow: string;
    titleLine1: string;
    titleLine2: string;
    subtitleHeading: string;
    paragraph: string;
    ctaServices: string;
    ctaContact: string;
  };
  servicesSection: {
    eyebrow: string;
    title: string;
    lead: string;
    viewAll: string;
    learnMore: string;
  };
  whyUs: {
    eyebrow: string;
    titleLine1: string;
    titleLine2: string;
    worldClassTitle: string;
    worldClassSubtitle: string;
  };
  aboutSection: {
    eyebrow: string;
    titlePlain: string;
    titleHighlight: string;
    paragraph1: string;
    paragraph2: string;
    highlightsTitle: string;
    cta: string;
    statFounded: string;
    statExperience: string;
    statPartners: string;
    statProjects: string;
  };
  partnersSection: {
    eyebrow: string;
    title: string;
    lead: string;
    clientsEyebrow: string;
    clientsTitle: string;
    clientsLead: string;
    viewAll: string;
  };
  eventsSection: {
    eyebrow: string;
    titlePlain: string;
    titleHighlight: string;
    readMore: string;
  };
  ctaBand: {
    defaultTitle: string;
    defaultSubtitle: string;
    contact: string;
    callNow: string;
  };
  pageHero: {
    home: string;
  };
  floatingActions: {
    backToTop: string;
    whatsapp: string;
  };
  placeholder: {
    image: string;
  };
  aboutPage: {
    eyebrow: string;
    title: string;
    highlight: string;
    subtitle: string;
    crumb: string;
    introEyebrow: string;
    introTitle: string;
    introHighlight: string;
    paragraph1: string;
    paragraph2: string;
    highlightsTitle: string;
    missionLabel: string;
    missionText: string;
    visionLabel: string;
    visionText: string;
    valuesEyebrow: string;
    valuesTitle: string;
    valuesHighlight: string;
    timelineEyebrow: string;
    timelineTitle: string;
    timelineHighlight: string;
    reasonsEyebrow: string;
    reasonsTitle: string;
    reasonsHighlight: string;
  };
  servicesPage: {
    eyebrow: string;
    title: string;
    highlight: string;
    subtitle: string;
    crumb: string;
    sectionEyebrow: string;
    sectionTitle: string;
    sectionHighlight: string;
    lead: string;
    viewDetails: string;
  };
  serviceDetail: {
    whatWeOffer: string;
    allServices: string;
    otherServices: string;
    requestQuote: string;
    ctaTitle: string;
    ctaSubtitle: string;
  };
  partnersPage: {
    eyebrow: string;
    title: string;
    highlight: string;
    subtitle: string;
    crumb: string;
    gridEyebrow: string;
    gridTitle: string;
    gridHighlight: string;
    benefitsEyebrow: string;
    benefitsTitle: string;
    benefitsHighlight: string;
    globalPartnersBadge: string;
    clientsEyebrow: string;
    clientsTitle: string;
    clientsHighlight: string;
    clientsLead: string;
    becomePartner: string;
    benefits: { title: string; text: string }[];
  };
  eventsPage: {
    eyebrow: string;
    title: string;
    highlight: string;
    subtitle: string;
    crumb: string;
    sectionEyebrow: string;
    sectionTitle: string;
    sectionHighlight: string;
  };
  eventDetail: {
    allEvents: string;
    otherNews: string;
  };
  contactPage: {
    eyebrow: string;
    title: string;
    highlight: string;
    subtitle: string;
    crumb: string;
    cardPhone: string;
    cardEmail: string;
    cardAddress: string;
    formTitle: string;
    formSubtitle: string;
    sentTitle: string;
    sentText: string;
    labelName: string;
    labelPhone: string;
    labelEmail: string;
    labelMessage: string;
    placeholderName: string;
    placeholderPhone: string;
    placeholderEmail: string;
    placeholderMessage: string;
    submit: string;
    usefulInfoTitle: string;
    hoursLabel: string;
    hoursText: string;
    whatsappLabel: string;
    whatsappCta: string;
    addressLabel: string;
    mapLabel: string;
  };
  notFound: {
    title: string;
    text: string;
    backHome: string;
  };
}

const pt: Translations = {
  navbar: {
    freeConsult: "Consulta Grátis:",
    contact: "Contate-nos",
    toggleMenu: "Alternar menu",
  },
  footer: {
    tagline:
      "Colaborações Estratégicas e Soluções de Excelência. Especialistas em Petróleo e Gás desde 2005.",
    navigation: "Navegação",
    services: "Serviços",
    contact: "Contacto",
    rights: "Todos os direitos reservados.",
  },
  hero: {
    eyebrow: "Desde 2005 — Luanda, Angola",
    titleLine1: "Colaborações",
    titleLine2: "Estratégicas",
    subtitleHeading: "Soluções de Excelência",
    paragraph:
      "Criado em 2005, o Grupo M&B TATI é uma empresa angolana especializada em Petróleo e Gás, com uma vasta rede global de parceiros estratégicos.",
    ctaServices: "Nossos Serviços",
    ctaContact: "Contate-nos",
  },
  servicesSection: {
    eyebrow: "O Que Fazemos",
    title: "Nossos Serviços",
    lead: "Soluções abrangentes para a indústria do petróleo e gás, procurement estratégico e serviços especializados de certificação.",
    viewAll: "Ver Todos",
    learnMore: "Saber Mais",
  },
  whyUs: {
    eyebrow: "Por Que Nos Escolher",
    titleLine1: "Porque Escolher o",
    titleLine2: "Grupo M&B Tati?",
    worldClassTitle: "Infraestrutura de Classe Mundial",
    worldClassSubtitle: "Operações em Angola e além",
  },
  aboutSection: {
    eyebrow: "Nossa História",
    titlePlain: "Quem",
    titleHighlight: "Somos",
    paragraph1:
      "Criado em 2005, o Grupo M&B TATI, Lda surgiu como uma empresa de serviços focada no setor de Petróleo e Gás, sem negligenciar outros setores de atividade, em linha com a visão e experiência dos seus fundadores.",
    paragraph2:
      "Ao longo dos anos, alcançamos várias etapas significativas que fortaleceram ainda mais a nossa presença e capacidades no mercado angolano e além das fronteiras nacionais.",
    highlightsTitle: "Por Que Nos Destacamos",
    cta: "Conheça a Nossa História",
    statFounded: "Ano de Fundação",
    statExperience: "Anos de Experiência",
    statPartners: "Parceiros Globais",
    statProjects: "Projetos Realizados",
  },
  partnersSection: {
    eyebrow: "Nossas Alianças",
    title: "Alianças Estratégicas",
    lead: "Descubra as parcerias que impulsionam o nosso sucesso e beneficiam os nossos clientes.",
    clientsEyebrow: "Quem Confia em Nós",
    clientsTitle: "Clientes Satisfeitos",
    clientsLead: "Dedicados à Excelência no Atendimento às Necessidades dos Nossos Clientes",
    viewAll: "Ver Todos os Parceiros",
  },
  eventsSection: {
    eyebrow: "Novidades",
    titlePlain: "Eventos &",
    titleHighlight: "Anúncios",
    readMore: "Ler Mais",
  },
  ctaBand: {
    defaultTitle: "Vamos Construir Algo Excecional Juntos",
    defaultSubtitle:
      "Fale com um dos nossos especialistas e descubra como o Grupo M&B Tati pode apoiar o seu próximo projeto.",
    contact: "Contate-nos",
    callNow: "Ligar Agora",
  },
  pageHero: {
    home: "Início",
  },
  floatingActions: {
    backToTop: "Voltar ao topo",
    whatsapp: "Fale connosco no WhatsApp",
  },
  placeholder: {
    image: "Imagem",
  },
  aboutPage: {
    eyebrow: "Desde 2005 — Luanda, Angola",
    title: "Quem",
    highlight: "Somos",
    subtitle:
      "Uma empresa angolana de serviços focada em Petróleo e Gás, construída sobre parcerias estratégicas e mais de duas décadas de experiência.",
    crumb: "Quem Somos",
    introEyebrow: "A Nossa Empresa",
    introTitle: "Colaborações",
    introHighlight: "Estratégicas",
    paragraph1:
      "Criado em 2005, o Grupo M&B TATI, Lda surgiu como uma empresa de serviços focada no setor de Petróleo e Gás, sem negligenciar outros setores de atividade, em linha com a visão e experiência dos seus fundadores.",
    paragraph2:
      "Ao longo dos anos, alcançámos várias etapas significativas que fortaleceram ainda mais a nossa presença e capacidades no mercado angolano e além das fronteiras nacionais. Hoje, servimos operadores e empreiteiras de referência com uma rede global de parceiros.",
    highlightsTitle: "Por Que Nos Destacamos",
    missionLabel: "Missão",
    missionText:
      "Fornecer soluções industriais de excelência para o setor de Petróleo e Gás, ligando os nossos clientes a uma rede global de parceiros e a serviços especializados que impulsionam o seu sucesso.",
    visionLabel: "Visão",
    visionText:
      "Ser o parceiro de referência em Angola para procurement, certificação e serviços técnicos, reconhecidos pela nossa integridade, rigor e capacidade de entrega.",
    valuesEyebrow: "O Que Nos Move",
    valuesTitle: "Os Nossos",
    valuesHighlight: "Valores",
    timelineEyebrow: "Nossa História",
    timelineTitle: "Marcos",
    timelineHighlight: "Importantes",
    reasonsEyebrow: "Por Que Nos Escolher",
    reasonsTitle: "A Vantagem",
    reasonsHighlight: "M&B Tati",
  },
  servicesPage: {
    eyebrow: "O Que Fazemos",
    title: "Nossos",
    highlight: "Serviços",
    subtitle:
      "Soluções abrangentes para a indústria do petróleo e gás — do procurement estratégico à certificação de soldadura e calibração de instrumentos.",
    crumb: "Serviços",
    sectionEyebrow: "Áreas de Atuação",
    sectionTitle: "Quatro Pilares de",
    sectionHighlight: "Excelência",
    lead: "Cada serviço é configurado de forma personalizada para as necessidades específicas de cada cliente.",
    viewDetails: "Ver Detalhes",
  },
  serviceDetail: {
    whatWeOffer: "O Que Oferecemos",
    allServices: "Todos os Serviços",
    otherServices: "Outros Serviços",
    requestQuote: "Pedir Orçamento",
    ctaTitle: "Precisa Deste Serviço?",
    ctaSubtitle: "Fale com a nossa equipa e receba uma proposta ajustada ao seu projeto.",
  },
  partnersPage: {
    eyebrow: "Nossas Alianças",
    title: "Parceiros &",
    highlight: "Clientes",
    subtitle:
      "Descubra as parcerias estratégicas que impulsionam o nosso sucesso e beneficiam diretamente os nossos clientes.",
    crumb: "Parceiros",
    gridEyebrow: "Alianças Estratégicas",
    gridTitle: "Parceiros",
    gridHighlight: "Globais",
    benefitsEyebrow: "Por Que Colaborar",
    benefitsTitle: "O Valor de uma",
    benefitsHighlight: "Parceria",
    globalPartnersBadge: "Parceiros Globais",
    clientsEyebrow: "Quem Confia em Nós",
    clientsTitle: "Clientes",
    clientsHighlight: "Satisfeitos",
    clientsLead: "Dedicados à excelência no atendimento às necessidades dos nossos clientes.",
    becomePartner: "Torne-se Nosso Parceiro",
    benefits: [
      {
        title: "Alcance Global",
        text: "Acesso a fornecedores e tecnologias líderes em várias indústrias, em qualquer parte do mundo.",
      },
      {
        title: "Qualidade Garantida",
        text: "Parceiros homologados que cumprem os padrões internacionais da indústria de petróleo e gás.",
      },
      {
        title: "Relações de Confiança",
        text: "Colaborações de longo prazo construídas sobre transparência e resultados comprovados.",
      },
    ],
  },
  eventsPage: {
    eyebrow: "Novidades",
    title: "Eventos &",
    highlight: "Anúncios",
    subtitle: "Acompanhe as parcerias, certificações e marcos mais recentes do Grupo M&B Tati.",
    crumb: "Eventos",
    sectionEyebrow: "Últimas Notícias",
    sectionTitle: "Em",
    sectionHighlight: "Destaque",
  },
  eventDetail: {
    allEvents: "Todos os Eventos",
    otherNews: "Outras Novidades",
  },
  contactPage: {
    eyebrow: "Fale Connosco",
    title: "Entre em",
    highlight: "Contacto",
    subtitle:
      "Estamos à disposição para ajudá-lo(a) com conhecimento especializado em qualquer dúvida que possa ter.",
    crumb: "Contate-nos",
    cardPhone: "Telefone",
    cardEmail: "Email",
    cardAddress: "Endereço",
    formTitle: "Envie uma Mensagem",
    formSubtitle: "Preencha o formulário e um dos nossos especialistas entrará em contacto.",
    sentTitle: "Mensagem Enviada!",
    sentText: "Entraremos em contacto em breve.",
    labelName: "Nome *",
    labelPhone: "Telefone",
    labelEmail: "Email *",
    labelMessage: "Mensagem",
    placeholderName: "O seu nome",
    placeholderPhone: "O seu telefone",
    placeholderEmail: "O seu email",
    placeholderMessage: "Comentário ou mensagem",
    submit: "Enviar Mensagem",
    usefulInfoTitle: "Informações Úteis",
    hoursLabel: "Horário",
    hoursText: "Segunda a Sexta · 08h00 — 17h00",
    whatsappLabel: "WhatsApp",
    whatsappCta: "Fale connosco diretamente",
    addressLabel: "Endereço",
    mapLabel: "Mapa — Luanda, Angola",
  },
  notFound: {
    title: "Página Não Encontrada",
    text: "A página que procura não existe ou foi movida. Use os atalhos abaixo para continuar a navegar.",
    backHome: "Voltar ao Início",
  },
};

const en: Translations = {
  navbar: {
    freeConsult: "Free Consultation:",
    contact: "Contact Us",
    toggleMenu: "Toggle menu",
  },
  footer: {
    tagline:
      "Strategic Collaborations and Solutions of Excellence. Oil and Gas specialists since 2005.",
    navigation: "Navigation",
    services: "Services",
    contact: "Contact",
    rights: "All rights reserved.",
  },
  hero: {
    eyebrow: "Since 2005 — Luanda, Angola",
    titleLine1: "Strategic",
    titleLine2: "Collaborations",
    subtitleHeading: "Solutions of Excellence",
    paragraph:
      "Founded in 2005, Grupo M&B TATI is an Angolan company specialized in Oil and Gas, with a vast global network of strategic partners.",
    ctaServices: "Our Services",
    ctaContact: "Contact Us",
  },
  servicesSection: {
    eyebrow: "What We Do",
    title: "Our Services",
    lead: "Comprehensive solutions for the oil and gas industry, strategic procurement and specialized certification services.",
    viewAll: "View All",
    learnMore: "Learn More",
  },
  whyUs: {
    eyebrow: "Why Choose Us",
    titleLine1: "Why Choose",
    titleLine2: "Grupo M&B Tati?",
    worldClassTitle: "World-Class Infrastructure",
    worldClassSubtitle: "Operations in Angola and beyond",
  },
  aboutSection: {
    eyebrow: "Our Story",
    titlePlain: "Who",
    titleHighlight: "We Are",
    paragraph1:
      "Founded in 2005, Grupo M&B TATI, Lda emerged as a services company focused on the Oil and Gas sector, without neglecting other sectors of activity, in line with the vision and experience of its founders.",
    paragraph2:
      "Over the years, we have reached several significant milestones that have further strengthened our presence and capabilities in the Angolan market and beyond national borders.",
    highlightsTitle: "Why We Stand Out",
    cta: "Discover Our Story",
    statFounded: "Year Founded",
    statExperience: "Years of Experience",
    statPartners: "Global Partners",
    statProjects: "Projects Delivered",
  },
  partnersSection: {
    eyebrow: "Our Alliances",
    title: "Strategic Alliances",
    lead: "Discover the partnerships that drive our success and benefit our clients.",
    clientsEyebrow: "Who Trusts Us",
    clientsTitle: "Satisfied Clients",
    clientsLead: "Dedicated to Excellence in Meeting Our Clients' Needs",
    viewAll: "View All Partners",
  },
  eventsSection: {
    eyebrow: "News",
    titlePlain: "Events &",
    titleHighlight: "Announcements",
    readMore: "Read More",
  },
  ctaBand: {
    defaultTitle: "Let's Build Something Exceptional Together",
    defaultSubtitle:
      "Talk to one of our specialists and discover how Grupo M&B Tati can support your next project.",
    contact: "Contact Us",
    callNow: "Call Now",
  },
  pageHero: {
    home: "Home",
  },
  floatingActions: {
    backToTop: "Back to top",
    whatsapp: "Chat with us on WhatsApp",
  },
  placeholder: {
    image: "Image",
  },
  aboutPage: {
    eyebrow: "Since 2005 — Luanda, Angola",
    title: "Who",
    highlight: "We Are",
    subtitle:
      "An Angolan services company focused on Oil and Gas, built on strategic partnerships and more than two decades of experience.",
    crumb: "About Us",
    introEyebrow: "Our Company",
    introTitle: "Strategic",
    introHighlight: "Collaborations",
    paragraph1:
      "Founded in 2005, Grupo M&B TATI, Lda emerged as a services company focused on the Oil and Gas sector, without neglecting other sectors of activity, in line with the vision and experience of its founders.",
    paragraph2:
      "Over the years, we have reached several significant milestones that have further strengthened our presence and capabilities in the Angolan market and beyond national borders. Today, we serve leading operators and contractors with a global network of partners.",
    highlightsTitle: "Why We Stand Out",
    missionLabel: "Mission",
    missionText:
      "To deliver industrial solutions of excellence for the Oil and Gas sector, connecting our clients to a global network of partners and specialized services that drive their success.",
    visionLabel: "Vision",
    visionText:
      "To be the go-to partner in Angola for procurement, certification and technical services, recognized for our integrity, rigor and delivery capability.",
    valuesEyebrow: "What Drives Us",
    valuesTitle: "Our",
    valuesHighlight: "Values",
    timelineEyebrow: "Our Story",
    timelineTitle: "Key",
    timelineHighlight: "Milestones",
    reasonsEyebrow: "Why Choose Us",
    reasonsTitle: "The",
    reasonsHighlight: "M&B Tati Advantage",
  },
  servicesPage: {
    eyebrow: "What We Do",
    title: "Our",
    highlight: "Services",
    subtitle:
      "Comprehensive solutions for the oil and gas industry — from strategic procurement to welding certification and instrument calibration.",
    crumb: "Services",
    sectionEyebrow: "Areas of Activity",
    sectionTitle: "Four Pillars of",
    sectionHighlight: "Excellence",
    lead: "Each service is custom-configured to the specific needs of every client.",
    viewDetails: "View Details",
  },
  serviceDetail: {
    whatWeOffer: "What We Offer",
    allServices: "All Services",
    otherServices: "Other Services",
    requestQuote: "Request a Quote",
    ctaTitle: "Need This Service?",
    ctaSubtitle: "Talk to our team and get a proposal tailored to your project.",
  },
  partnersPage: {
    eyebrow: "Our Alliances",
    title: "Partners &",
    highlight: "Clients",
    subtitle:
      "Discover the strategic partnerships that drive our success and directly benefit our clients.",
    crumb: "Partners",
    gridEyebrow: "Strategic Alliances",
    gridTitle: "Global",
    gridHighlight: "Partners",
    benefitsEyebrow: "Why Collaborate",
    benefitsTitle: "The Value of a",
    benefitsHighlight: "Partnership",
    globalPartnersBadge: "Global Partners",
    clientsEyebrow: "Who Trusts Us",
    clientsTitle: "Satisfied",
    clientsHighlight: "Clients",
    clientsLead: "Dedicated to excellence in meeting our clients' needs.",
    becomePartner: "Become Our Partner",
    benefits: [
      {
        title: "Global Reach",
        text: "Access to leading suppliers and technologies across multiple industries, anywhere in the world.",
      },
      {
        title: "Guaranteed Quality",
        text: "Approved partners that meet international standards for the oil and gas industry.",
      },
      {
        title: "Trusted Relationships",
        text: "Long-term collaborations built on transparency and proven results.",
      },
    ],
  },
  eventsPage: {
    eyebrow: "News",
    title: "Events &",
    highlight: "Announcements",
    subtitle: "Follow the latest partnerships, certifications and milestones from Grupo M&B Tati.",
    crumb: "Events",
    sectionEyebrow: "Latest News",
    sectionTitle: "In the",
    sectionHighlight: "Spotlight",
  },
  eventDetail: {
    allEvents: "All Events",
    otherNews: "Other News",
  },
  contactPage: {
    eyebrow: "Talk to Us",
    title: "Get in",
    highlight: "Touch",
    subtitle: "We are ready to help you with specialist knowledge on any question you may have.",
    crumb: "Contact Us",
    cardPhone: "Phone",
    cardEmail: "Email",
    cardAddress: "Address",
    formTitle: "Send a Message",
    formSubtitle: "Fill in the form and one of our specialists will get in touch.",
    sentTitle: "Message Sent!",
    sentText: "We will get in touch shortly.",
    labelName: "Name *",
    labelPhone: "Phone",
    labelEmail: "Email *",
    labelMessage: "Message",
    placeholderName: "Your name",
    placeholderPhone: "Your phone",
    placeholderEmail: "Your email",
    placeholderMessage: "Comment or message",
    submit: "Send Message",
    usefulInfoTitle: "Useful Information",
    hoursLabel: "Hours",
    hoursText: "Monday to Friday · 8:00 AM — 5:00 PM",
    whatsappLabel: "WhatsApp",
    whatsappCta: "Chat with us directly",
    addressLabel: "Address",
    mapLabel: "Map — Luanda, Angola",
  },
  notFound: {
    title: "Page Not Found",
    text: "The page you're looking for doesn't exist or has been moved. Use the shortcuts below to keep browsing.",
    backHome: "Back to Home",
  },
};

export const TRANSLATIONS: Record<Lang, Translations> = { pt, en };
