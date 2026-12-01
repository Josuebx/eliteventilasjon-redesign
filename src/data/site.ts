import montasje from '../assets/img/montasje.jpg';
import isolering from '../assets/img/isolering.jpg';
import innregulering from '../assets/img/innregulering.jpg';
import vannforsyning from '../assets/img/ref-vannforsyning.jpg';
import eineasen from '../assets/img/ref-eineasen.jpg';
import unso from '../assets/img/ref-unso.jpg';
import haukasen from '../assets/img/ref-haukasen.jpg';
import fridtjof from '../assets/img/ref-fridtjof.jpg';
import osl from '../assets/img/ref-osl.jpg';
import thehub from '../assets/img/ref-thehub.jpg';
import asCampus from '../assets/img/ref-as-campus.jpg';

/** Samme menypunkter som eliteventilasjon.no. Kun to er lenket i denne versjonen. */
export const nav = [
  { label: 'Om oss', href: null },
  { label: 'Våre tjenester', href: '/vare-tjenester' },
  { label: 'Referanser', href: '/referanser' },
  { label: 'Ledige stillinger', href: null },
  { label: 'Kontakt', href: null },
] as const;

export const contact = {
  company: 'Elite Ventilasjon AS',
  phone: '+47 99 745 790',
  phoneHref: 'tel:+4799745790',
  email: 'robert@eliteventilasjon.no',
  street: 'Kristoffer Robins vei 13',
  city: '0978 Oslo',
};

export const services = [
  {
    id: 'montasje',
    no: '01',
    title: 'Montasje',
    short: 'Komplett montasje av ventilasjonsanlegg – fra aggregat og kanalnett til siste ventil.',
    lead: 'Vi monterer komplette ventilasjonsanlegg i boliger og næringsbygg. Med egne baser og montører har vi kapasitet til både store og små prosjekter – på fastpris eller timer.',
    points: [
      'Balansert ventilasjon',
      'Avtrekkssystemer',
      'Varmegjenvinning',
      'Aggregatskift og rehabilitering',
      'Ny montering i bolig og næring',
    ],
    image: montasje,
    alt: 'Ventilasjonsaggregat heises på plass på et tak med kran',
  },
  {
    id: 'isolering',
    no: '02',
    title: 'Isolering',
    short: 'Isolering av kanalnett for energieffektive bygg som møter dagens krav.',
    lead: 'Riktig isolering er avgjørende for et energieffektivt og velfungerende bygg. Våre isolatører sørger for at kanalnettet isoleres etter prosjektets krav – inne og ute.',
    points: [
      'Isolering av kanaler og føringer',
      'Utvendige anlegg på tak',
      'Tilpasset prosjektets beskrivelse',
      'Utført av egne isolatører',
    ],
    image: isolering,
    alt: 'Isolerte ventilasjonskanaler på et tak med utsikt over fjorden',
  },
  {
    id: 'innregulering',
    no: '03',
    title: 'Innregulering',
    short: 'Justering og innregulering av anlegg, slik at luftmengdene blir som prosjektert.',
    lead: 'Et anlegg er aldri bedre enn innreguleringen. Vi justerer og regulerer luftmengdene, og følger anlegget fra overlevering til prøvedrift.',
    points: [
      'Innregulering av luftmengder',
      'Justering av eksisterende anlegg',
      'Oppfølging gjennom prøvedrift',
      'Klart til overlevering',
    ],
    image: innregulering,
    alt: 'Montør fra Elite Ventilasjon justerer en ventil i taket',
  },
];

export type Category = 'Skole' | 'Samferdsel' | 'Næring' | 'Infrastruktur';

export const projects: {
  title: string;
  place?: string;
  client?: string;
  category: Category;
  image?: ImageMetadata;
  credit?: string;
}[] = [
  { title: 'Ny vannforsyning Oslo', place: 'Huseby vannbehandlingsanlegg', category: 'Infrastruktur', image: vannforsyning, credit: 'Foto: Vann- og avløpsetaten' },
  { title: 'UNSØ Terminal Gardermoen', client: 'AF Energi AS', category: 'Samferdsel', image: unso },
  { title: 'Eineåsen skole', place: 'Rykkinn', client: 'Bjerke Ventilasjon AS', category: 'Skole', image: eineasen },
  { title: 'The HUB', place: 'Hotell, Oslo sentrum', client: 'Haaland Klima AS', category: 'Næring', image: thehub, credit: 'Foto: Betonmast' },
  { title: 'Nye Haukåsen skole', client: 'Norsk Teknisk Installasjon AS', category: 'Skole', image: haukasen },
  { title: 'PIR Nord Gardermoen', place: 'OSL-prosjekt', client: 'GK Norge AS', category: 'Samferdsel', image: osl, credit: 'Foto: Stian Lysberg Solum / NTB' },
  { title: 'Fridtjof Nansens vei 12', place: 'Kontorbygg', client: 'Energima Prosjekt AS', category: 'Næring', image: fridtjof },
  { title: 'Ås Campus', place: '1 bygg', client: 'GK Norge AS', category: 'Skole', image: asCampus },
  { title: 'Krogstad Biogass', place: 'Renseanlegg NRVA', client: 'Caverion Norge AS', category: 'Infrastruktur' },
];

export const testimonials = [
  {
    name: 'Tommy Godiksen',
    role: 'Prosjektleder',
    company: 'Caverion Norge AS',
    quote:
      'Som prosjektleder i Caverion har jeg benyttet Elite Ventilasjon siden 2016, der de har utført store og mindre prosjekter for meg. Oppdragene har vært basert på fastprisjobber, men også at de går på timer. For meg er det viktig at sluttproduktet blir bra. Her har Elite Ventilasjon levert fullt ut hver gang, takket være god kommunikasjon, gode montører, baser og ledelse i Elite Ventilasjon. Vi ser for oss et fortsatt godt samarbeid for fremtiden.',
  },
  {
    name: 'Marius Sætha',
    role: '',
    company: 'Northerm Service AS',
    quote:
      'Northerm Service AS har brukt Elite Ventilasjon til både store og små oppdrag, i flere år. Aggregatskift, rehabilitering og ny montering. Vi ser for oss et fortsatt godt samarbeid for fremtiden.',
  },
  {
    name: 'Per Kristian Vellan',
    role: 'Prosjektleder',
    company: 'Energima AS',
    quote:
      'I mange år har jeg brukt Elite Ventilasjon AS. I mitt arbeid som prosjektleder synes jeg det er veldig viktig med punktlighet og leveringsgjennomføring. Det mener jeg Elite viser gjennom sitt ønske om å levere et godt produkt og samarbeid. Jeg ser på Elite som en god samarbeidspartner fra tilbudsfasen, til overlevering og prøvedrift.',
  },
];

export const partners = [
  'Caverion Norge AS',
  'GK Norge AS',
  'Energima AS',
  'AF Energi AS',
  'Northerm Service AS',
  'Haaland Klima AS',
  'Bjerke Ventilasjon AS',
  'Norsk Teknisk Installasjon AS',
];

export const roles = [
  'Baser',
  'Ventilasjonsmontører',
  'Innregulerere',
  'Isolatører',
  'Blikkenslagere',
  'Ventilasjonsteknikere',
];
