/*
 * DESIGN: Industrial Precision
 * Single source of truth for site content across all pages.
 * Images: existing photography is reused; anything missing falls back to
 * the branded <Placeholder> component (see components/Placeholder.tsx).
 */
import {
  Package,
  Flame,
  Drill,
  Radiation,
  Factory,
  Lightbulb,
  Globe,
  Star,
  ShieldCheck,
  Handshake,
  Target,
  Gauge,
  type LucideIcon,
} from "lucide-react";
import type { Lang } from "@/contexts/LanguageContext";

/* ---------------------------------------------------------------- images */
export const IMAGES = {
  hero: "https://private-us-east-1.manuscdn.com/sessionFile/WhH059VFfKYv4N6lbz6flm/sandbox/15V5z9oyZLSbcU7viXATBY-img-1_1771969417000_na1fn_aGVyb19iZw.jpg?x-oss-process=image/resize,w_1920,h_1920/format,webp/quality,q_80&Expires=1798761600&Policy=eyJTdGF0ZW1lbnQiOlt7IlJlc291cmNlIjoiaHR0cHM6Ly9wcml2YXRlLXVzLWVhc3QtMS5tYW51c2Nkbi5jb20vc2Vzc2lvbkZpbGUvV2hIMDU5VkZmS1l2NE42bGJ6NmZsbS9zYW5kYm94LzE1VjV6OW95WkxTYmNVN3ZpWEFUQlktaW1nLTFfMTc3MTk2OTQxNzAwMF9uYTFmbl9hR1Z5YjE5aVp3LmpwZz94LW9zcy1wcm9jZXNzPWltYWdlL3Jlc2l6ZSx3XzE5MjAsaF8xOTIwL2Zvcm1hdCx3ZWJwL3F1YWxpdHkscV84MCIsIkNvbmRpdGlvbiI6eyJEYXRlTGVzc1RoYW4iOnsiQVdTOkVwb2NoVGltZSI6MTc5ODc2MTYwMH19fV19&Key-Pair-Id=K2HSFNDJXOU9YS&Signature=krg1OK85NtTxIeJPcDHC8OMzegjxLD4ldhi3YGXaAWpbM4NLV1CMAm-7SjuMTQSOdIw1kBy5SWaeft-UsXUhYXWU59wtn7W~WM9I~CwKneErN0Hf5u6HBOeghmpndDw0SzwQLYy~1AoNRIKdFMjRCfxVGca-eSzGoc-BE5w1BwQ9ygN-QF7ElNKqTim4JBS1iUImE3RgKN9NC5AYPVUcSVjgWDkhPZcvqcGBu8X6TGyhv9ZSVpWQ2wCR8jtLdd9ofBvkp~xlQI5OV-QcOUkfy-ZhY065oMnzNXt2X7PX5dD43iDlupDVlXP~TwaCG5mu8FhifPmjeKmP3PJM8jMt-w__",
  refinery: "https://private-us-east-1.manuscdn.com/sessionFile/WhH059VFfKYv4N6lbz6flm/sandbox/15V5z9oyZLSbcU7viXATBY-img-2_1771969408000_na1fn_YWJvdXRfYmc.jpg?x-oss-process=image/resize,w_1920,h_1920/format,webp/quality,q_80&Expires=1798761600&Policy=eyJTdGF0ZW1lbnQiOlt7IlJlc291cmNlIjoiaHR0cHM6Ly9wcml2YXRlLXVzLWVhc3QtMS5tYW51c2Nkbi5jb20vc2Vzc2lvbkZpbGUvV2hIMDU5VkZmS1l2NE42bGJ6NmZsbS9zYW5kYm94LzE1VjV6OW95WkxTYmNVN3ZpWEFUQlktaW1nLTJfMTc3MTk2OTQwODAwMF9uYTFmbl9ZV0p2ZFhSZlltYy5qcGc~eC1vc3MtcHJvY2Vzcz1pbWFnZS9yZXNpemUsd18xOTIwLGhfMTkyMC9mb3JtYXQsd2VicC9xdWFsaXR5LHFfODAiLCJDb25kaXRpb24iOnsiRGF0ZUxlc3NUaGFuIjp7IkFXUzpFcG9jaFRpbWUiOjE3OTg3NjE2MDB9fX1dfQ__&Key-Pair-Id=K2HSFNDJXOU9YS&Signature=Y1Kue-CnMe6nLpicue1S1qszatDahj8X6wlEOFFckkNkZQyQsW1AAMdMReynNFrsLTHg1O2R04KEHJ0NlL4swxO5oeUKEgCEfSNk56NXT5GeXkdViUUMFdhYAxfvVFUwxWdjkqklJu7YHnh6pV-MCwFIxDVnArOo6aSL7a5ECWq0~wilQ4YGoeYp-5lpD~p95jCzPb0p46Tfp9qhlO9j4zo2Bn2rxix9nqUWMz3ct1PtIpmurJkXwYBZsSPmyqHK5IR~jdA5g5xz6OK9DQ0k5yW4lw3r8cWOTsT1ARnFqSBhoLcf0tA23F64iTtp1XA6K2J6H-GKBPPpratYjW3gWQ__",
  luanda: "https://private-us-east-1.manuscdn.com/sessionFile/WhH059VFfKYv4N6lbz6flm/sandbox/15V5z9oyZLSbcU7viXATBY-img-4_1771969412000_na1fn_Y29udGFjdF9iZw.jpg?x-oss-process=image/resize,w_1920,h_1920/format,webp/quality,q_80&Expires=1798761600&Policy=eyJTdGF0ZW1lbnQiOlt7IlJlc291cmNlIjoiaHR0cHM6Ly9wcml2YXRlLXVzLWVhc3QtMS5tYW51c2Nkbi5jb20vc2Vzc2lvbkZpbGUvV2hIMDU5VkZmS1l2NE42bGJ6NmZsbS9zYW5kYm94LzE1VjV6OW95WkxTYmNVN3ZpWEFUQlktaW1nLTRfMTc3MTk2OTQxMjAwMF9uYTFmbl9ZMjl1ZEdGamRGOWlady5qcGc~eC1vc3MtcHJvY2Vzcz1pbWFnZS9yZXNpemUsd18xOTIwLGhfMTkyMC9mb3JtYXQsd2VicC9xdWFsaXR5LHFfODAiLCJDb25kaXRpb24iOnsiRGF0ZUxlc3NUaGFuIjp7IkFXUzpFcG9jaFRpbWUiOjE3OTg3NjE2MDB9fX1dfQ__&Key-Pair-Id=K2HSFNDJXOU9YS&Signature=XA-5XmuqoY37kXVteNW7A2goHKBaES0Cok71K5YLyj~l5KrCZHXgpQM3~pRg4mFE-LdJMyXnFBtrs~BqFJp7Eok7-wptu~9UBdJBOUoZacWcB55U97InReap1YzjLCLBNpA6wR9jJAl3rT3AcPvQ60tnFFz4DnlrEEFjaUqSK6cIv38EtzkuxfUpfMHm8GIRK8t2rwpL1ui8n9NNVKsXRQTzvAAQQ492pOMC4ajeLbTs~Tk1kigaickC24sOx89gTb4u2c5MNCCChwht31eWZgOWbiff17-tSvy0GQxgnvjuHpI2IDXn4ZwRIVC9lF4cF8-rxsDtTgzo7QB5dtqUgA__",
  logo: "https://files.manuscdn.com/user_upload_by_module/session_file/310519663380883368/zRsEZfyGAqKxoUDT.webp",
};

/* ------------------------------------------------------------ navigation */
export interface NavItem {
  label: string;
  path: string;
}

export const NAV_ITEMS: Record<Lang, NavItem[]> = {
  pt: [
    { label: "Início", path: "/" },
    { label: "Quem Somos", path: "/quem-somos" },
    { label: "Serviços", path: "/servicos" },
    { label: "Parceiros", path: "/parceiros" },
    { label: "Eventos", path: "/eventos" },
    { label: "Contate-nos", path: "/contato" },
  ],
  en: [
    { label: "Home", path: "/" },
    { label: "About Us", path: "/quem-somos" },
    { label: "Services", path: "/servicos" },
    { label: "Partners", path: "/parceiros" },
    { label: "Events", path: "/eventos" },
    { label: "Contact Us", path: "/contato" },
  ],
};

/* -------------------------------------------------------------- contacts */
export const CONTACT = {
  phones: ["+244 222 119430", "+244 927 730 374", "+244 926 878 341"],
  freeConsult: "+244 222 119430 / +244 944 457 285",
  emails: ["comercial@grupombtati.com", "vendas@grupombtati.com"],
  whatsapp: "https://wa.me/244944457285",
  address: "Rua Major Kanhangulo Nº 254, R/C",
  city: "Luanda, Angola",
};

/* ---------------------------------------------------------------- stats */
export const STATS: Record<Lang, { number: string; label: string }[]> = {
  pt: [
    { number: "20+", label: "Anos de Experiência" },
    { number: "50+", label: "Parceiros Globais" },
    { number: "100+", label: "Clientes Satisfeitos" },
    { number: "4", label: "Setores de Atuação" },
  ],
  en: [
    { number: "20+", label: "Years of Experience" },
    { number: "50+", label: "Global Partners" },
    { number: "100+", label: "Satisfied Clients" },
    { number: "4", label: "Sectors of Activity" },
  ],
};

/* -------------------------------------------------------------- services */
export interface Service {
  slug: string;
  number: string;
  icon: LucideIcon;
  title: string;
  subtitle: string;
  short: string;
  description: string;
  image: string;
  tag: string | null;
  features: string[];
}

const SERVICES_PT: Service[] = [
  {
    slug: "aquisicao-bens-servicos",
    number: "01",
    icon: Package,
    title: "Aquisição de Bens e Serviços",
    subtitle: "Procurement",
    short:
      "Terceirização de serviços e compra de bens configuradas de forma personalizada para cada cliente.",
    description:
      "O Grupo M&B oferece um conjunto flexível de opções para terceirização de serviços e compra de bens, configurados de forma personalizada para atender às necessidades específicas de cada cliente. A nossa rede global de fornecedores garante qualidade, prazos competitivos e conformidade em cada aquisição.",
    image:
      "https://files.manuscdn.com/user_upload_by_module/session_file/310519663380883368/atsEajenZvQBPGev.webp",
    tag: null,
    features: [
      "Gestão integral do ciclo de procurement",
      "Rede global de fornecedores homologados",
      "Logística e desembaraço aduaneiro",
      "Controlo de qualidade e conformidade",
    ],
  },
  {
    slug: "soldadura-treinamento-certificacao",
    number: "02",
    icon: Flame,
    title: "Serviços de Soldadura, Treinamento e Certificação",
    subtitle: "Parceria com SAIW",
    short:
      "Representação oficial do Southern African Institute of Welding em Angola.",
    description:
      "Firmamos um acordo com a Southern African Institute of Welding (SAIW) para representação oficial em Angola, oferecendo treinamento e certificação de soldadores de alto nível. Os nossos programas seguem padrões internacionais reconhecidos pela indústria de petróleo e gás.",
    image:
      "https://files.manuscdn.com/user_upload_by_module/session_file/310519663380883368/fjjoYSgiQzfdhTof.webp",
    tag: "RECENTE",
    features: [
      "Certificação de soldadores segundo normas internacionais",
      "Formação teórica e prática",
      "Inspeção e ensaios não destrutivos",
      "Representação oficial SAIW em Angola",
    ],
  },
  {
    slug: "ferramentas-perfuracao",
    number: "03",
    icon: Drill,
    title: "Fornecimento e Aluguer de Ferramentas",
    subtitle: "Perfuração de Poços",
    short:
      "Soluções abrangentes de ferramentas para perfuração de poços de petróleo e gás.",
    description:
      "Fornecemos soluções abrangentes para a indústria do petróleo e gás. Uma parte crucial dessas soluções engloba o fornecimento e aluguer de ferramentas para perfuração de poços, com equipamentos mantidos segundo os mais elevados padrões de segurança e desempenho.",
    image:
      "https://files.manuscdn.com/user_upload_by_module/session_file/310519663380883368/yhQoZRFZbCKOFqtG.webp",
    tag: null,
    features: [
      "Aluguer de ferramentas de perfuração",
      "Manutenção e inspeção de equipamentos",
      "Apoio técnico em campo",
      "Disponibilidade rápida de stock",
    ],
  },
  {
    slug: "calibracao-instrumentos",
    number: "04",
    icon: Radiation,
    title: "Calibração e Reparação de Instrumentos",
    subtitle: "Detecção de Radiação",
    short:
      "Precisão e conformidade para instrumentos de detecção de radiação.",
    description:
      "Os instrumentos de detecção de radiação para monitoramento do ambiente de trabalho estão sujeitos a condições variáveis de temperatura e umidade. Garantimos precisão e conformidade através de serviços rigorosos de calibração e reparação, prolongando a vida útil dos seus equipamentos.",
    image:
      "https://files.manuscdn.com/user_upload_by_module/session_file/310519663380883368/LokscNOlORbdGblF.webp",
    tag: null,
    features: [
      "Calibração rastreável a padrões internacionais",
      "Reparação de instrumentos de medição",
      "Certificados de conformidade",
      "Manutenção preventiva programada",
    ],
  },
];

const SERVICES_EN: Service[] = [
  {
    slug: "aquisicao-bens-servicos",
    number: "01",
    icon: Package,
    title: "Procurement of Goods and Services",
    subtitle: "Procurement",
    short:
      "Outsourced services and goods purchasing, custom-configured for every client.",
    description:
      "Grupo M&B offers a flexible set of options for outsourcing services and purchasing goods, custom-configured to meet each client's specific needs. Our global supplier network guarantees quality, competitive lead times and compliance on every procurement.",
    image:
      "https://files.manuscdn.com/user_upload_by_module/session_file/310519663380883368/atsEajenZvQBPGev.webp",
    tag: null,
    features: [
      "End-to-end procurement cycle management",
      "Global network of approved suppliers",
      "Logistics and customs clearance",
      "Quality control and compliance",
    ],
  },
  {
    slug: "soldadura-treinamento-certificacao",
    number: "02",
    icon: Flame,
    title: "Welding, Training and Certification Services",
    subtitle: "Partnership with SAIW",
    short:
      "Official representation of the Southern African Institute of Welding in Angola.",
    description:
      "We signed an agreement with the Southern African Institute of Welding (SAIW) for official representation in Angola, offering high-level welder training and certification. Our programs follow international standards recognized by the oil and gas industry.",
    image:
      "https://files.manuscdn.com/user_upload_by_module/session_file/310519663380883368/fjjoYSgiQzfdhTof.webp",
    tag: "RECENT",
    features: [
      "Welder certification to international standards",
      "Theoretical and practical training",
      "Inspection and non-destructive testing",
      "Official SAIW representation in Angola",
    ],
  },
  {
    slug: "ferramentas-perfuracao",
    number: "03",
    icon: Drill,
    title: "Supply and Rental of Tools",
    subtitle: "Well Drilling",
    short:
      "Comprehensive tooling solutions for oil and gas well drilling.",
    description:
      "We provide comprehensive solutions for the oil and gas industry. A crucial part of these solutions covers the supply and rental of well-drilling tools, with equipment maintained to the highest standards of safety and performance.",
    image:
      "https://files.manuscdn.com/user_upload_by_module/session_file/310519663380883368/yhQoZRFZbCKOFqtG.webp",
    tag: null,
    features: [
      "Drilling tool rental",
      "Equipment maintenance and inspection",
      "On-site technical support",
      "Fast stock availability",
    ],
  },
  {
    slug: "calibracao-instrumentos",
    number: "04",
    icon: Radiation,
    title: "Instrument Calibration and Repair",
    subtitle: "Radiation Detection",
    short:
      "Precision and compliance for radiation detection instruments.",
    description:
      "Radiation detection instruments used to monitor the work environment are subject to varying temperature and humidity conditions. We ensure precision and compliance through rigorous calibration and repair services, extending the service life of your equipment.",
    image:
      "https://files.manuscdn.com/user_upload_by_module/session_file/310519663380883368/LokscNOlORbdGblF.webp",
    tag: null,
    features: [
      "Calibration traceable to international standards",
      "Repair of measurement instruments",
      "Certificates of compliance",
      "Scheduled preventive maintenance",
    ],
  },
];

export const SERVICES: Record<Lang, Service[]> = { pt: SERVICES_PT, en: SERVICES_EN };

/* ------------------------------------------------------------- why us */
type Reason = { icon: LucideIcon; title: string; description: string };

export const REASONS: Record<Lang, Reason[]> = {
  pt: [
    {
      icon: Factory,
      title: "Expertise em Diversas Indústrias",
      description:
        "Escolher o Grupo M&B Tati significa optar por uma empresa com um profundo conhecimento em diversas indústrias, acumulado ao longo de mais de 20 anos de atuação.",
    },
    {
      icon: Lightbulb,
      title: "Compromisso com a Inovação",
      description:
        "Na busca contínua pela excelência, o Grupo M&B Tati coloca a inovação no centro de tudo o que fazemos. Estamos comprometidos em identificar as mais recentes tendências e tecnologias.",
    },
    {
      icon: Globe,
      title: "Rede Global de Parceiros",
      description:
        "Optar pelo Grupo M&B Tati é aproveitar a nossa vasta rede global de parceiros estratégicos. Trabalhamos em estreita colaboração com empresas líderes em várias indústrias.",
    },
    {
      icon: Star,
      title: "Dedicação ao Sucesso do Cliente",
      description:
        "O sucesso dos nossos clientes é a nossa prioridade número um. Trabalhamos de perto com os nossos clientes para entender as suas metas e desafios específicos.",
    },
  ],
  en: [
    {
      icon: Factory,
      title: "Expertise Across Diverse Industries",
      description:
        "Choosing Grupo M&B Tati means partnering with a company that has deep knowledge across diverse industries, built up over more than 20 years in the market.",
    },
    {
      icon: Lightbulb,
      title: "Commitment to Innovation",
      description:
        "In our continuous pursuit of excellence, Grupo M&B Tati places innovation at the center of everything we do. We are committed to identifying the latest trends and technologies.",
    },
    {
      icon: Globe,
      title: "Global Partner Network",
      description:
        "Choosing Grupo M&B Tati means tapping into our extensive global network of strategic partners. We work closely with leading companies across multiple industries.",
    },
    {
      icon: Star,
      title: "Dedication to Client Success",
      description:
        "Our clients' success is our number-one priority. We work closely with our clients to understand their specific goals and challenges.",
    },
  ],
};

/* --------------------------------------------------------------- values */
type Value = { icon: LucideIcon; title: string; description: string };

export const VALUES: Record<Lang, Value[]> = {
  pt: [
    {
      icon: ShieldCheck,
      title: "Segurança",
      description:
        "A integridade das pessoas e das operações orienta cada decisão que tomamos em campo e no escritório.",
    },
    {
      icon: Target,
      title: "Excelência",
      description:
        "Buscamos o mais alto padrão em cada serviço, do procurement à certificação de soldadura.",
    },
    {
      icon: Handshake,
      title: "Parceria",
      description:
        "Construímos relações de longo prazo com clientes e fornecedores, baseadas em confiança e transparência.",
    },
    {
      icon: Gauge,
      title: "Rigor",
      description:
        "Conformidade, precisão e cumprimento de prazos são inegociáveis em tudo o que entregamos.",
    },
  ],
  en: [
    {
      icon: ShieldCheck,
      title: "Safety",
      description:
        "The integrity of people and operations guides every decision we make, in the field and in the office.",
    },
    {
      icon: Target,
      title: "Excellence",
      description:
        "We pursue the highest standard in every service, from procurement to welding certification.",
    },
    {
      icon: Handshake,
      title: "Partnership",
      description:
        "We build long-term relationships with clients and suppliers, grounded in trust and transparency.",
    },
    {
      icon: Gauge,
      title: "Rigor",
      description:
        "Compliance, precision and on-time delivery are non-negotiable in everything we deliver.",
    },
  ],
};

/* ------------------------------------------------------------- milestones */
type Milestone = { year: string; event: string };

export const MILESTONES: Record<Lang, Milestone[]> = {
  pt: [
    { year: "2005", event: "Fundação do Grupo M&B TATI, Lda em Luanda, Angola" },
    { year: "2010", event: "Expansão para serviços de Procurement e Oil & Gas" },
    { year: "2018", event: "Estabelecimento de rede global de parceiros estratégicos" },
    { year: "2023", event: "Parceria oficial com SAIW para certificação de soldadura em Angola" },
    { year: "2024", event: "Parceria com Tubefit Engineers para válvulas e conexões" },
  ],
  en: [
    { year: "2005", event: "Founding of Grupo M&B TATI, Lda in Luanda, Angola" },
    { year: "2010", event: "Expansion into Procurement and Oil & Gas services" },
    { year: "2018", event: "Establishment of a global network of strategic partners" },
    { year: "2023", event: "Official partnership with SAIW for welding certification in Angola" },
    { year: "2024", event: "Partnership with Tubefit Engineers for valves and fittings" },
  ],
};

export const HIGHLIGHTS: Record<Lang, string[]> = {
  pt: [
    "Especialistas em Petróleo e Gás",
    "Representação oficial da SAIW em Angola",
    "Rede global de parceiros estratégicos",
    "Clientes como TotalEnergies, Chevron e Sonangol",
    "Mais de 20 anos de experiência no mercado",
    "Soluções personalizadas para cada cliente",
  ],
  en: [
    "Oil and Gas specialists",
    "Official SAIW representation in Angola",
    "Global network of strategic partners",
    "Clients including TotalEnergies, Chevron and Sonangol",
    "Over 20 years of market experience",
    "Customized solutions for every client",
  ],
};

/* --------------------------------------------------------------- partners */
export const PARTNERS = [
  { name: "Ridex Investments LLC", url: "https://files.manuscdn.com/user_upload_by_module/session_file/310519663380883368/CNKekPNzZsimAzsN.webp" },
  { name: "Tubefit Engineers", url: "https://files.manuscdn.com/user_upload_by_module/session_file/310519663380883368/DZYnvAlcpizCPGEt.webp" },
  { name: "SAIW", url: "https://files.manuscdn.com/user_upload_by_module/session_file/310519663380883368/XIRHZBesLVTnJWxj.webp" },
  { name: "Global Partner", url: "https://files.manuscdn.com/user_upload_by_module/session_file/310519663380883368/fRWneXBXqdlxYhDu.webp" },
  { name: "R&L Heavy Lift & Transport", url: "https://files.manuscdn.com/user_upload_by_module/session_file/310519663380883368/JEeYILdBXFeWIWbT.webp" },
];

export const CLIENTS = [
  { name: "Sonangol", url: "https://files.manuscdn.com/user_upload_by_module/session_file/310519663380883368/tbpxocEOWldGXHGz.png" },
  { name: "Cliente", url: "https://files.manuscdn.com/user_upload_by_module/session_file/310519663380883368/SLKjNMnFFeTpVGZx.png" },
  { name: "Griner", url: "https://files.manuscdn.com/user_upload_by_module/session_file/310519663380883368/GwvbHLwbknQptJFZ.png" },
  { name: "TotalEnergies", url: "https://files.manuscdn.com/user_upload_by_module/session_file/310519663380883368/aneXCOsBCuwpFkyZ.png" },
  { name: "Chevron", url: "https://files.manuscdn.com/user_upload_by_module/session_file/310519663380883368/tFdpbDaSzhRgPtGE.png" },
  { name: "LIS", url: "https://files.manuscdn.com/user_upload_by_module/session_file/310519663380883368/hDtQPXSSZBzbONYc.png" },
];

/* ---------------------------------------------------------------- events */
export interface EventItem {
  slug: string;
  date: string;
  category: string;
  title: string;
  description: string;
  body: string[];
  tag: string;
}

const EVENTS_PT: EventItem[] = [
  {
    slug: "parceria-tubefit-engineers",
    date: "2024",
    category: "Parceria",
    title: "Grupo M&B TATI & Tubefit Engineers: Parceria Inovadora",
    description:
      "Válvulas, conexões e acessórios de alta qualidade numa nova parceria estratégica que reforça o nosso compromisso com soluções industriais de excelência.",
    body: [
      "O Grupo M&B TATI tem o prazer de anunciar uma nova parceria estratégica com a Tubefit Engineers, especialista no fornecimento de válvulas, conexões e acessórios de alta qualidade para a indústria de petróleo e gás.",
      "Esta colaboração amplia significativamente o nosso portefólio de soluções, permitindo-nos oferecer aos clientes angolanos produtos certificados com os prazos de entrega mais competitivos do mercado.",
      "A parceria reforça o compromisso do Grupo M&B TATI em ser o parceiro de referência para operadores e empreiteiras no setor energético nacional.",
    ],
    tag: "NOVO",
  },
  {
    slug: "representacao-saiw-angola",
    date: "2023",
    category: "Certificação",
    title: "Representação Oficial da SAIW em Angola",
    description:
      "Firmamos um acordo com a Southern African Institute of Welding (SAIW) para representação oficial em Angola.",
    body: [
      "O Grupo M&B TATI é agora o representante oficial da Southern African Institute of Welding (SAIW) em Angola, uma das instituições de soldadura mais respeitadas do continente africano.",
      "Através desta representação, oferecemos treinamento e certificação de soldadores segundo padrões internacionais, contribuindo para o desenvolvimento de mão de obra qualificada no país.",
      "A certificação SAIW é reconhecida globalmente e abre portas para os profissionais angolanos em projetos de grande escala no setor de petróleo e gás.",
    ],
    tag: "DESTAQUE",
  },
];

const EVENTS_EN: EventItem[] = [
  {
    slug: "parceria-tubefit-engineers",
    date: "2024",
    category: "Partnership",
    title: "Grupo M&B TATI & Tubefit Engineers: An Innovative Partnership",
    description:
      "High-quality valves, fittings and accessories in a new strategic partnership that reinforces our commitment to industrial solutions of excellence.",
    body: [
      "Grupo M&B TATI is pleased to announce a new strategic partnership with Tubefit Engineers, a specialist in supplying high-quality valves, fittings and accessories for the oil and gas industry.",
      "This collaboration significantly expands our solutions portfolio, allowing us to offer Angolan clients certified products with the most competitive lead times on the market.",
      "The partnership reinforces Grupo M&B TATI's commitment to being the go-to partner for operators and contractors in the national energy sector.",
    ],
    tag: "NEW",
  },
  {
    slug: "representacao-saiw-angola",
    date: "2023",
    category: "Certification",
    title: "Official SAIW Representation in Angola",
    description:
      "We signed an agreement with the Southern African Institute of Welding (SAIW) for official representation in Angola.",
    body: [
      "Grupo M&B TATI is now the official representative of the Southern African Institute of Welding (SAIW) in Angola, one of the most respected welding institutions on the African continent.",
      "Through this representation, we offer welder training and certification to international standards, contributing to the development of skilled labor in the country.",
      "SAIW certification is recognized worldwide and opens doors for Angolan professionals on large-scale projects in the oil and gas sector.",
    ],
    tag: "FEATURED",
  },
];

export const EVENTS: Record<Lang, EventItem[]> = { pt: EVENTS_PT, en: EVENTS_EN };
