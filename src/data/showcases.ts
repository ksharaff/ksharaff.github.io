import ecommerceImg from '../assets/ecom.webp'
import chessImg from '../assets/chess.webp'
import sentimentImg from '../assets/sentiment.webp'
import automataImg from '../assets/automata.jpg'
import bankSystemImg from '../assets/mtbank.jpg'
import carRentalImg from '../assets/carRental.jpg'
import takeoverImg from '../assets/takeover.avif'
import phishingImg from '../assets/phishing.webp'
import pod042Img from '../assets/pod042.webp'
import analyticsImg from '../assets/analytics.svg'
import zatcaImg from '../assets/zatca.svg'

// Extra text shown in a popup when a project has no public link.
export type ProjectDetails = {
  intro: string[] // paragraphs shown before the list
  parts?: { title: string; text: string }[] // bolded title + description
  outro?: string[] // paragraphs shown after the list
}

export type Project = {
  title: string
  description: string
  image: string
  href?: string // omit for private projects -> card opens the details popup
  details?: ProjectDetails
  stack: string[]
  category: string
}

const projects: Project[] = [
  {
    title: 'ZATCA E-Invoicing Server',
    description:
      "An in-house server that creates, signs and reports Saudi tax e-invoices (ZATCA Phase 2) for a retailer's website orders and retail branches.",
    image: zatcaImg,
    // No href: internal company system, so clicking opens the details popup.
    details: {
      intro: [
        "Saudi Arabia's tax authority (ZATCA) requires every sale to have a signed e-invoice that is reported to it within 24 hours. I built the company's own e-invoicing server to handle this across all its sales channels.",
      ],
      parts: [
        {
          title: 'Invoice generation.',
          text: 'Turns website orders into ZATCA-compliant XML invoices (UBL), including VAT, shipping, rounding and payment method. Refunds become credit notes linked to the original invoice.',
        },
        {
          title: 'Signing and reporting.',
          text: "Signs each invoice with the company's ZATCA certificate, builds the QR code and the tamper-proof invoice chain, and reports the invoice to ZATCA's API. Failed sends are retried, rejected invoices are held for review, and the chain only advances when ZATCA accepts.",
        },
        {
          title: 'Device onboarding.',
          text: "Handles ZATCA's full onboarding flow for each sales channel or branch: certificate request, compliance checks, then the production certificate.",
        },
        {
          title: 'ERP connection.',
          text: 'Reads sales from Microsoft Dynamics 365 so all retail branches report through the same server.',
        },
        {
          title: 'Monitoring.',
          text: 'A status page shows which invoices passed, which got warnings and which are blocked, with retry buttons and desktop alerts. Customers get a printable Arabic/English invoice copy with the QR code.',
        },
      ],
      outro: [
        "It has been tested end to end on ZATCA's simulation environment: invoices and credit notes from real website orders were all accepted.",
        "This is an internal company system, so the source code isn't public.",
      ],
    },
    stack: [
      'Python', 'FastAPI', 'SQLite', 'Java', 'Dynamics 365', 'WooCommerce API',
    ],
    category: 'Backend',
  },
  {
    title: 'E-Commerce Analytics & Warehouse Operations Platform',
    description:
      'A live sales dashboard and warehouse app for a Saudi home-goods retailer that sells on its own WooCommerce store and on Trendyol. It covers reporting, pick-and-pack, shipping and returns.',
    image: analyticsImg,
    // No href: internal company system, so clicking opens the details popup.
    details: {
      intro: [
        'I built this at my job for a Saudi home-goods retailer that relied on a paid third-party shipping platform and had no fast way to see how sales were doing.',
        'The platform has three parts:',
      ],
      parts: [
        {
          title: 'Analytics dashboard.',
          text: "Orders sync from WooCommerce every few minutes and from the Trendyol seller API into the platform's own database, so the live store never handles reporting queries. It shows sales, orders by status, average order value, return rate, top products and categories, and payment success rates, with a Website / Trendyol / All switch and a month-to-month comparison.",
        },
        {
          title: 'Warehouse app.',
          text: "Covers the Jeddah and Riyadh warehouses: pick lists, packing with barcode scans, truck loading with driver-signed sheets, and handover for orders collected at mall branches. It also powers the order tracking customers see on the store's website.",
        },
        {
          title: 'Shipping and returns.',
          text: "Connects directly to the shipping carriers' APIs, replacing the paid platform. Staff can create shipments, print labels, get live tracking updates, and run return pickups through to refunds.",
        },
      ],
      outro: [
        'The app is bilingual (Arabic/English, right-to-left), uses office and warehouse sign-ins, and has a sync that recovers on its own after failures. The data was checked month by month against the store, and the code is covered by hundreds of automated tests.',
        "This is an internal company system, so the source code isn't public.",
      ],
    },
    stack: [
      'Python', 'FastAPI', 'PostgreSQL', 'JavaScript', 'Chart.js', 'Docker',
      'WooCommerce REST API', 'Trendyol API', 'Carrier APIs',
    ],
    category: 'Backend',
  },
  {
    title: 'E-Commerce Microservices Platform',
    description:
      'Four independently deployable Spring Boot services behind an API gateway, with an event-driven order, payment, and stock flow over Kafka.',
    image: ecommerceImg,
    href: 'https://github.com/ksharaff/ecommerce',
    stack: ['Java', 'Spring Boot', 'Kafka', 'PostgreSQL', 'Docker', 'Kubernetes'],
    category: 'Backend',
  },
  {
    title: 'Car Rental System',
    description:
      'A Spring Boot API for searching cars, managing reservations, and handling rental workflows.',
    image: carRentalImg,
    href: 'https://github.com/ksharaff/carRental',
    stack: ['Java', 'Spring Boot', 'JPA', 'MySQL'],
    category: 'Backend',
  },
  {
    title: 'Multi-Threaded Bank System',
    description:
      'A C-based client-server banking system with epoll, thread pooling, and built-in stress testing.',
    image: bankSystemImg,
    href: 'https://github.com/ksharaff/Multi-Threaded-Bank-System',
    stack: ['C', 'POSIX Threads', 'epoll', 'Sockets'],
    category: 'OS',
  },
  {
    title: 'POD-042 System Diagnostics',
    description:
      'A NieR:Automata-inspired Linux terminal monitor that reads CPU, memory, disk, network, processes, and connections straight from /proc, with swappable feature "chips", an event log, and pod-to-pod TCP messaging.',
    image: pod042Img,
    href: 'https://github.com/ksharaff/pod042',
    stack: ['C++20', 'Linux', 'FTXUI', 'CMake', 'TCP Sockets'],
    category: 'OS',
  },
  {
    title: 'C+- Custom Chess Game',
    description:
      'A fully functioning chess game with custom game logic.',
    image: chessImg,
    href: 'https://github.com/kxredo/custom-chess',
    stack: ['Java', 'Java Swing'],
    category: 'Desktop',
  },
  {
    title: 'Sentiment Analysis',
    description:
      'Machine learning project using PyTorch to analyze Amazon products sentiment with NLP techniques',
    image: sentimentImg,
    href: 'https://github.com/ksharaff/sentiment-analysis',
    stack: ['Python', 'PyTorch', 'ML', 'NLP'],
    category: 'ML',
  },
  {
    title: 'Account Takeover KQL',
    description:
      'A SOC-focused KQL investigation project for identifying suspicious sign-in patterns and account takeover activity.',
    image: takeoverImg,
    href: 'https://github.com/ksharaff/soc-projects/tree/main/account-takeover-kql',
    stack: ['KQL', 'Microsoft Sentinel', 'Security', 'Detection'],
    category: 'Cybersecurity',
  },
  {
    title: 'Phishing Email Investigation',
    description:
      'An investigation workflow for analyzing phishing indicators, triaging suspicious email activity, and documenting the attack path.',
    image: phishingImg,
    href: 'https://github.com/ksharaff/soc-projects/tree/main/Phishing-Email-Investigation',
    stack: ['Email Security', 'Threat Hunting', 'KQL', 'SOC'],
    category: 'Cybersecurity',
  },
  {
    title: 'Automata Theory Program',
    description:
      'Contributed in enhancing the Automata Theory program.',
    image: automataImg,
    href: 'https://github.com/ksharaff/Automata_Practice_and_Test',
    stack: ['Java', 'Swing'],
    category: 'Desktop',
  },
]

// Always show projects A to Z by title, so new entries can be added anywhere above.
export const showcases = [...projects].sort((a, b) => a.title.localeCompare(b.title))

export default showcases
