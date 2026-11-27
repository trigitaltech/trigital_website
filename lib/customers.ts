// Client roster & case studies carried over from the trigitaltech.com React site.
export type Client = {
  company: string;
  logo?: string;
  country: string;
  flag?: "in" | "us" | "za" | "ng";
  industry: string;
  description: string;
  result: string;
};

export const CLIENTS: Client[] = [
  { company: "Telkom South Africa", logo: "/assets/customers/telkom-logo.svg", country: "South Africa", flag: "za", industry: "Telecom", description: "South Africa's leading telecommunications provider, operating across 38 African nations.", result: "Feature-rich mobile app developed and deployed across 38 countries." },
  { company: "POLIMERAAS", logo: "/assets/customers/polimeraas-logo.svg", country: "India", flag: "in", industry: "Retail & FMCG", description: "Fruit & vegetable retail chain with 150 stores and 50,000+ farmer connections across 5 states.", result: "Farm-to-home supply chain on Nipige, scaling from 50 to 150 stores." },
  { company: "Lagos Internal Revenue Service", logo: "/assets/customers/lirs-logo.svg", country: "Nigeria", flag: "ng", industry: "Government", description: "Nipige digitises outlet transactions, integrates point-of-sale devices via API and handles consumption-tax collection.", result: "Digitised high-volume tax transactions with POS & API integration." },
  { company: "Tayana Mobility", logo: "/assets/customers/tayana-logo.svg", country: "Bangalore, India", flag: "in", industry: "Telecom Software", description: "Telecom software products company serving CSPs globally with 3GPP-compliant digital BSS and network management.", result: "3GPP-compliant BSS and network-management solutions deployed globally." },
  { company: "5Factors", logo: "/assets/customers/5factors-logo.png", country: "USA", flag: "us", industry: "B2B Technology", description: "B2B intelligence company unifying cyber and fraud risk management with real-time visibility.", result: "AI-driven threat detection with real-time visibility." },
  { company: "AZA Finance", country: "Nigeria", flag: "ng", industry: "Fintech", description: "Digital financial platform for the Nigerian market — secure wallets for P2P payments and financial inclusion.", result: "Secure wallet-based platform simplifying P2P payments." },
  { company: "CALONEX", logo: "/assets/customers/calonex-logo.svg", country: "United States", flag: "us", industry: "PropTech", description: "Unified property-management platform for leasing, tenants, maintenance, payments and reporting.", result: "Multi-property operations unified in one platform." },
  { company: "TEKA", logo: "/assets/customers/teka-logo.svg", country: "India", flag: "in", industry: "B2B2C Commerce", description: "Farm-to-fork B2B2C model helping offline merchants go online.", result: "Offline merchants selling online through a single platform." },
];

export const CASE_STUDIES = [
  { company: "Telkom South Africa", flag: "za", country: "South Africa", industry: "Telecom", title: "Powering Telkom's mobile app across 38 African nations", body: "Telkom needed a feature-rich mobile platform to serve subscribers across 38 countries. Trigital designed, built and deployed it in record time.", kpis: ["38 countries", "Millions of users", "Feature-rich platform"] },
  { company: "POLIMERAAS", flag: "in", country: "India", industry: "Retail & FMCG", title: "From 50 stores to 150 with Nipige", body: "POLIMERAAS connected 50,000+ farmers to 150 retail stores across 5 states, running the entire farm-to-consumer supply chain on Nipige.", kpis: ["150 stores", "50,000+ farmers", "5 states"] },
  { company: "LIRS", flag: "ng", country: "Nigeria", industry: "Government", title: "Digitising tax collection for Lagos State", body: "LIRS needed to handle high-volume consumption-tax transactions across Lagos. Trigital built an integrated platform that transformed revenue collection.", kpis: ["Digitised transactions", "POS integration", "Open APIs"] },
] as const;

export const COMPANY_STATS = [
  { value: 13, suffix: "+", label: "Years in enterprise delivery" },
  { value: 500, suffix: "+", label: "Enterprise clients served" },
  { value: 1500, suffix: "+", label: "Projects delivered" },
  { value: 7, suffix: "+", label: "Countries served" },
];
