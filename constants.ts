
import { Project, NavItem } from './types';

export const NAV_ITEMS: NavItem[] = [
  { label: 'Startseite', href: '#home' },
  { label: 'Leistungen', href: '#services' },
  { label: 'Über uns', href: '#about' },
  { label: 'Projekte', href: '#projects' },
  { label: 'Kontakt', href: '#contact' },
];

export const PROJECTS: Project[] = [
  {
    id: '1',
    title: 'Neubau Quartier West',
    description: 'Vollständige Verfugung eines modernen Wohnkomplexes mit farblich abgestimmtem Fugenmörtel für ein monolithisches Erscheinungsbild.',
    imageUrl: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=1200',
    category: 'Neubau'
  },
  {
    id: '2',
    title: 'Denkmalpflege Speicherstadt',
    description: 'Behutsame Fugensanierung an historischem Ziegelmauerwerk unter Verwendung von traditionellem Kalk-Trass-Mörtel.',
    imageUrl: 'https://images.unsplash.com/photo-1516156008625-3a9d6067fab5?auto=format&fit=crop&q=80&w=1200',
    category: 'Sanierung'
  },
  {
    id: '3',
    title: 'Glasfassade & Klinker-Mix',
    description: 'Spezialverfugung für kombinierte Materialfassaden. Präzise Anschlüsse und dauerelastische Fugenlösungen.',
    imageUrl: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=1200',
    category: 'Modern'
  },
  {
    id: '4',
    title: 'Industriehalle Nord',
    description: 'Großflächige Industrieverfugung an einer modernen Produktionshalle. Fokus auf Witterungsbeständigkeit und statische Belastbarkeit.',
    imageUrl: 'https://images.unsplash.com/photo-1516937941344-00b4e0337589?auto=format&fit=crop&q=80&w=1200',
    category: 'Gewerbe'
  },
  {
    id: '5',
    title: 'Privatvilla Elbvororte',
    description: 'Exklusive Fugengestaltung im Schattenfugen-Design zur Unterstreichung der horizontalen Linienführung.',
    imageUrl: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&q=80&w=1200',
    category: 'Exklusiv'
  },
  {
    id: '6',
    title: 'Kirchenmauer Restauration',
    description: 'Reinigung und Neuverfugung von Naturstein-Mauerwerk an einer historischen Kapelle. Erhalt der Substanz durch JOS-Verfahren.',
    imageUrl: 'https://images.unsplash.com/photo-1548689816-c399f954f3d8?auto=format&fit=crop&q=80&w=1200',
    category: 'Historisch'
  }
];
