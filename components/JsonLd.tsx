const SITE_URL = "https://trigitaltech.com";

type PageType = "WebPage" | "AboutPage" | "ContactPage" | "CollectionPage";

export type Faq = { question: string; answer: string };

type PageSchemaInput = {
  path: string;
  name: string;
  description: string;
  type?: PageType;
  faqs?: Faq[];
};

function buildGraph({ path, name, description, type = "WebPage", faqs }: PageSchemaInput) {
  const url = path === "/" ? `${SITE_URL}/` : `${SITE_URL}${path}`;
  const graph: Record<string, unknown>[] = [
    {
      "@type": type,
      "@id": `${url}#webpage`,
      url,
      name,
      description,
      inLanguage: "en",
      isPartOf: { "@id": `${SITE_URL}/#website` },
      publisher: { "@id": `${SITE_URL}/#organization` },
      breadcrumb: { "@id": `${url}#breadcrumb` },
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${url}#breadcrumb`,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
        ...(path === "/" ? [] : [{ "@type": "ListItem", position: 2, name, item: url }]),
      ],
    },
  ];

  if (faqs?.length) {
    graph.push({
      "@type": "FAQPage",
      "@id": `${url}#faq`,
      mainEntity: faqs.map((f) => ({
        "@type": "Question",
        name: f.question,
        acceptedAnswer: { "@type": "Answer", text: f.answer },
      })),
    });
  }
  return graph;
}

// Site-wide entities, emitted once from the root layout.
export const siteGraph = [
  {
    "@type": "Organization",
    "@id": `${SITE_URL}/#organization`,
    name: "Trigital Technologies",
    url: SITE_URL,
    logo: `${SITE_URL}/assets/logo-lockup.png`,
    email: "hello@trigitaltech.com",
    address: { "@type": "PostalAddress", addressLocality: "Hyderabad", addressCountry: "IN" },
  },
  {
    "@type": "WebSite",
    "@id": `${SITE_URL}/#website`,
    url: SITE_URL,
    name: "Trigital Technologies",
    inLanguage: "en",
    publisher: { "@id": `${SITE_URL}/#organization` },
  },
];

function serialize(graph: unknown[]) {
  // Escape "<" so content can never close the script tag.
  return JSON.stringify({ "@context": "https://schema.org", "@graph": graph }).replace(/</g, "\u003c");
}

export function SiteJsonLd() {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serialize(siteGraph) }} />;
}

export default function JsonLd(props: PageSchemaInput) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serialize(buildGraph(props)) }} />;
}
