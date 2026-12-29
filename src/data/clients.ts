export interface ClientItem {
  name: string;
  sector: string;
  logoPath?: string;
}

export const clients: ClientItem[] = [
  {
    name: 'Merck',
    sector: 'Wissenschaft & Technologie',
    logoPath: '/images/clients/merck.webp',
  },
  {
    name: 'Lufthansa Group',
    sector: 'Aviation & Konzern',
    logoPath: '/images/clients/lufthansa-group.webp',
  },
  {
    name: 'DB Netze',
    sector: 'Infrastruktur & Mobilität',
    logoPath: '/images/clients/db-netze.webp',
  },
  {
    name: 'DekaBank',
    sector: 'Finanzsektor',
    logoPath: '/images/clients/deka.webp',
  },
  {
    name: 'R+V',
    sector: 'Versicherung & Finanzen',
    logoPath: '/images/clients/ruv.webp',
  },
  {
    name: 'BASF',
    sector: 'Chemie & Industrie',
    logoPath: '/images/clients/basf.webp',
  },
  {
    name: 'Deutsche Telekom',
    sector: 'Telekommunikation & Tech',
    logoPath: '/images/clients/telekom.webp',
  },
  {
    name: 'Kultur einer Digitalstadt',
    sector: 'Kultur & Digitalisierung',
    logoPath: '/images/clients/kultur-digitalstadt.webp',
  },
  {
    name: 'ME/CFS Research Foundation',
    sector: 'Medizinische Forschung',
    logoPath: '/images/clients/mecfs-research.webp',
  },
];
