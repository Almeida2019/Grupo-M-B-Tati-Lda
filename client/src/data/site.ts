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

export const NAV_ITEMS: NavItem[] = [
  { label: "Início", path: "/" },
  { label: "Quem Somos", path: "/quem-somos" },
  { label: "Serviços", path: "/servicos" },
  { label: "Parceiros", path: "/parceiros" },
  { label: "Eventos", path: "/eventos" },
  { label: "Contate-nos", path: "/contato" },
];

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
export const STATS = [
  { number: "20+", label: "Anos de Experiência" },
  { number: "50+", label: "Parceiros Globais" },
  { number: "100+", label: "Clientes Satisfeitos" },
  { number: "4", label: "Setores de Atuação" },
];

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

export const SERVICES: Service[] = [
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

/* ------------------------------------------------------------- why us */
export const REASONS: { icon: LucideIcon; title: string; description: string }[] = [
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
];

/* --------------------------------------------------------------- values */
export const VALUES: { icon: LucideIcon; title: string; description: string }[] = [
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
];

/* ------------------------------------------------------------- milestones */
export const MILESTONES = [
  { year: "2005", event: "Fundação do Grupo M&B TATI, Lda em Luanda, Angola" },
  { year: "2010", event: "Expansão para serviços de Procurement e Oil & Gas" },
  { year: "2018", event: "Estabelecimento de rede global de parceiros estratégicos" },
  { year: "2023", event: "Parceria oficial com SAIW para certificação de soldadura em Angola" },
  { year: "2024", event: "Parceria com Tubefit Engineers para válvulas e conexões" },
];

export const HIGHLIGHTS = [
  "Especialistas em Petróleo e Gás",
  "Representação oficial da SAIW em Angola",
  "Rede global de parceiros estratégicos",
  "Clientes como TotalEnergies, Chevron e Sonangol",
  "Mais de 20 anos de experiência no mercado",
  "Soluções personalizadas para cada cliente",
];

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

export const EVENTS: EventItem[] = [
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
