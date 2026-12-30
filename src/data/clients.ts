import type { Lang } from './i18n';

export interface ClientItem {
  name: string;
  sector: string;
  logoPath?: string;
}

export function getClients(lang: Lang = 'de'): ClientItem[] {
  const isEn = lang === 'en';
  return [
    {
      name: 'Merck',
      sector: isEn ? 'Science & Technology' : 'Wissenschaft & Technologie',
      logoPath: '/images/clients/merck.webp',
    },
    {
      name: 'Lufthansa Group',
      sector: isEn ? 'Aviation & Enterprise' : 'Aviation & Konzern',
      logoPath: '/images/clients/lufthansa-group.webp',
    },
    {
      name: 'DB Netze',
      sector: isEn ? 'Infrastructure & Mobility' : 'Infrastruktur & Mobilität',
      logoPath: '/images/clients/db-netze.webp',
    },
    {
      name: 'DekaBank',
      sector: isEn ? 'Financial Sector' : 'Finanzsektor',
      logoPath: '/images/clients/deka.webp',
    },
    {
      name: 'R+V',
      sector: isEn ? 'Insurance & Finance' : 'Versicherung & Finanzen',
      logoPath: '/images/clients/ruv.webp',
    },
    {
      name: 'BASF',
      sector: isEn ? 'Chemicals & Industry' : 'Chemie & Industrie',
      logoPath: '/images/clients/basf.webp',
    },
    {
      name: 'Deutsche Telekom',
      sector: isEn ? 'Telecommunications & Tech' : 'Telekommunikation & Tech',
      logoPath: '/images/clients/telekom.webp',
    },
    {
      name: 'Kultur einer Digitalstadt',
      sector: isEn ? 'Culture & Digitalization' : 'Kultur & Digitalisierung',
      logoPath: '/images/clients/kultur-digitalstadt.webp',
    },
    {
      name: 'ME/CFS Research Foundation',
      sector: isEn ? 'Medical Research' : 'Medizinische Forschung',
      logoPath: '/images/clients/mecfs-research.webp',
    },
  ];
}
