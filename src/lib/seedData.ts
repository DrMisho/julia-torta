export interface Branch {
  id: 'milano' | 'crema';
  city: string;
  label: string;
  street: string;
  postalCode: string;
  region: string;
  country: string;
  fullAddress: string;
  hours: string;
  lat: number;
  lng: number;
  mapsUrl: string;
}

export interface CategoryRecord {
  id: number;
  name: string;
  slug: string;
  description: string;
  image: string;
  sortOrder: number;
  updatedAt: string;
}

export interface CakeRecord {
  id: number;
  cakeName: string;
  slug: string;
  categoryId: number;
  price: number;
  unit: string;
  servings: string;
  thumbnail: string;
  description: string;
  allergens: string;
  isFeatured: boolean;
  isAvailable: boolean;
  sortOrder: number;
  metaTitle: string;
  metaDescription: string;
  updatedAt: string;
}

export interface ContactRecord {
  id: number;
  name: string;
  email: string;
  phone: string;
  branch: 'milano' | 'crema';
  subject: string;
  message: string;
  isRead: boolean;
  createdAt: string;
}

export const STORE_INFO = {
  name: 'La Torta Di Julia',
  tagline: 'Alta Pasticceria Artigianale dal 2008',
  email: 'Mishooo@hotmail.it',
  phone: '+39 380 691 6116',
  phoneHref: '+393806916116',
  founded: 2008,
  socials: {
    instagram: 'https://www.instagram.com/la.torta.di.julia',
    tiktok: 'https://www.tiktok.com/@la.torta.di.julia',
    facebook: 'https://www.facebook.com/profile.php?id=100064403393986',
  },
  branches: [
    {
      id: 'milano',
      city: 'Milano',
      label: 'Sede di Milano',
      street: 'Via Padova, 95',
      postalCode: '20127',
      region: 'MI',
      country: 'Italy',
      fullAddress: 'Via Padova, 95, 20127 Milano MI, Italy',
      hours: 'Mar – Dom: 08:30 – 20:00',
      lat: 45.4959,
      lng: 9.2248,
      mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Via+Padova+95+20127+Milano+MI+Italy',
    },
    {
      id: 'crema',
      city: 'Crema',
      label: 'Sede di Crema',
      street: 'Viale Alcide De Gasperi, 7',
      postalCode: '26013',
      region: 'CR',
      country: 'Italy',
      fullAddress: 'Viale Alcide De Gasperi, 7, 26013 Crema CR, Italy',
      hours: 'Mar – Dom: 08:30 – 20:00',
      lat: 45.3591,
      lng: 9.6889,
      mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Viale+Alcide+De+Gasperi+7+26013+Crema+CR+Italy',
    },
  ] as Branch[],
};

export function createInitialCategories(): CategoryRecord[] {
  const now = new Date().toISOString();
  return [
    {
      id: 1,
      name: 'Torte per Eventi e Cerimonie',
      slug: 'torte-eventi-cerimonie',
      description: 'Torte monumentali a più piani, 18esimi, matrimoni e ricevimenti rifiniti a mano con dettagli preziosi.',
      image: '/assets/aistudio/photo_2025-01-22_19-12-08_c609388c.jpg',
      sortOrder: 1,
      updatedAt: now,
    },
    {
      id: 2,
      name: 'Torte di Compleanno Personalizzate',
      slug: 'torte-compleanno-personalizzate',
      description: 'Creazioni su misura in pasta di zucchero, stile fumetto Pop-Art, Vintage Lambeth e torte tematiche artigianali.',
      image: '/assets/aistudio/photo_2024-10-26_23-07-03_c7a64c41.jpg',
      sortOrder: 2,
      updatedAt: now,
    },
    {
      id: 3,
      name: 'Torte per Bambini & Nascita',
      slug: 'torte-bambini-nascita',
      description: 'Torte fiabesche per battesimi, baby shower e feste dei più piccoli, preparate con ingredienti genuini.',
      image: '/assets/aistudio/IMG-20250121-WA0005_69a85c66.jpg',
      sortOrder: 3,
      updatedAt: now,
    },
    {
      id: 4,
      name: 'Torte alla Frutta & Fresche',
      slug: 'torte-frutta-fresche',
      description: 'Cheesecake ai frutti di bosco e crostate di pasta frolla con crema pasticcera alla vaniglia e frutta fresca di stagione.',
      image: '/assets/aistudio/photo_2024-10-26_23-07-07_0a21b0c0.jpg',
      sortOrder: 4,
      updatedAt: now,
    },
    {
      id: 5,
      name: 'Dolci Orientali & Baklava',
      slug: 'dolci-orientali-baklava',
      description: 'Autentica pasticceria mediorientale fatta a mano ogni giorno: baklava, mabroumeh, nidi di fillo e maamoul al pistacchio.',
      image: '/assets/aistudio/IMG-20250121-WA0006_ea0dc643.jpg',
      sortOrder: 5,
      updatedAt: now,
    },
  ];
}

export function createInitialCakes(): CakeRecord[] {
  const now = new Date().toISOString();
  return [
    {
      id: 1,
      cakeName: 'Torta Reale 18 Anni con Corona',
      slug: 'torta-reale-18-anni-con-corona',
      categoryId: 1,
      price: 58,
      unit: 'al kg',
      servings: '30 – 50 porzioni (3 piani)',
      thumbnail: '/assets/aistudio/photo_2025-01-22_19-12-08_c609388c.jpg',
      description: 'Scenografica torta a tre piani rivestita in pasta di zucchero bianco avorio, impreziosita da fasce di strass argentati, rose scolpite a mano, numero 18 scintillante e tiara reale sulla sommità. Farcitura personalizzabile a scelta tra crema chantilly, frutti di bosco, pistacchio o cioccolato belga.',
      allergens: 'Glutine, Uova, Latte, possibili tracce di Frutta a guscio',
      isFeatured: true,
      isAvailable: true,
      sortOrder: 1,
      metaTitle: 'Torta 18 Anni a Tre Piani con Corona | La Torta Di Julia Milano & Crema',
      metaDescription: 'Ordina la nostra Torta Reale 18 Anni a 3 piani con tiara e rose in pasta di zucchero. Pasticceria artigianale a Milano e Crema.',
      updatedAt: now,
    },
    {
      id: 2,
      cakeName: 'Torta Corona Reale Blu & Oro',
      slug: 'torta-corona-reale-blu-e-oro',
      categoryId: 1,
      price: 52,
      unit: 'al kg',
      servings: '15 – 25 porzioni',
      thumbnail: '/assets/aistudio/IMG-20250121-WA0004_18cc4709.jpg',
      description: 'Eleganza regale in pasta di zucchero blu notte con lavorazione matelassé trapuntata a mano, perle dorate, fregi barocchi in oro alimentare lungo la base e corona reale dorata. Ideale per compleanni esclusivi, anniversari ed eventi serali.',
      allergens: 'Glutine, Uova, Latte, Soia',
      isFeatured: true,
      isAvailable: true,
      sortOrder: 2,
      metaTitle: 'Torta Corona Reale Blu e Oro | Torte Eleganti Milano & Crema',
      metaDescription: 'Torta artigianale blu notte trapuntata con fregi barocchi oro e corona reale. Personalizzabile nei gusti da La Torta Di Julia.',
      updatedAt: now,
    },
    {
      id: 3,
      cakeName: 'Tavolo Dolci & Catering Boutique',
      slug: 'tavolo-dolci-catering-boutique',
      categoryId: 1,
      price: 95,
      unit: 'a vassoio evento',
      servings: '25 – 40 ospiti per selezione',
      thumbnail: '/assets/aistudio/photo_2024-10-26_23-07-02_225cb693.jpg',
      description: 'Il meglio del nostro banco pasticceria direttamente al tuo evento: selezione completa preparata al momento con torta personalizzata centrale, croissant sfogliati, baklava assortita, maamoul al pistacchio e mignon artigianali per feste private e aziendali a Milano e Crema.',
      allergens: 'Glutine, Uova, Latte, Frutta a guscio (Pistacchio, Noci, Nocciole)',
      isFeatured: false,
      isAvailable: true,
      sortOrder: 3,
      metaTitle: 'Catering Dolci & Tavoli Pasticceria | La Torta Di Julia Milano e Crema',
      metaDescription: 'Allestimento tavolo dolci artigianali con torte su misura e pasticceria fresca per cerimonie ed eventi a Milano e Crema.',
      updatedAt: now,
    },
    {
      id: 4,
      cakeName: 'Torta Fumetto Pop-Art "Julia"',
      slug: 'torta-fumetto-pop-art-julia',
      categoryId: 2,
      price: 48,
      unit: 'al kg',
      servings: '12 – 20 porzioni',
      thumbnail: '/assets/aistudio/photo_2024-10-26_23-07-03_c7a64c41.jpg',
      description: "L'iconica Cartoon Cake effetto 2D disegnata a mano! Glassatura colante rosa fragola con contorni neri stile fumetto, maxi candelina a righe, ciuffi di panna con ciliegie lucide e codette pop-art. Dedica personalizzabile sul vassoio.",
      allergens: 'Glutine, Uova, Latte',
      isFeatured: true,
      isAvailable: true,
      sortOrder: 4,
      metaTitle: 'Torta Fumetto 2D Cartoon Cake Personalizzata | Milano & Crema',
      metaDescription: 'Torta di compleanno stile fumetto 2D Pop-Art con drip rosa e ciliegie. Artigianale e personalizzabile da La Torta Di Julia.',
      updatedAt: now,
    },
    {
      id: 5,
      cakeName: 'Torta Chef & Pasticcere "Atelier"',
      slug: 'torta-chef-pasticcere-atelier',
      categoryId: 2,
      price: 55,
      unit: 'al kg',
      servings: '20 – 30 porzioni (2 piani)',
      thumbnail: '/assets/aistudio/photo_2024-10-26_23-07-08__2__7d962783.jpg',
      description: "Torta scultura a due piani dedicata agli amanti della cucina e dell'arte bianca: giacca da chef doppio petto, cappello da cuoco con nome inciso, e miniature interamente commestibili di baguette, croissant, mattarello, macaron e ciambelle.",
      allergens: 'Glutine, Uova, Latte, possibili tracce di Frutta a guscio',
      isFeatured: true,
      isAvailable: true,
      sortOrder: 5,
      metaTitle: 'Torta Tema Chef e Pasticcere a 2 Piani | La Torta Di Julia',
      metaDescription: 'Torta personalizzata tema chef con cappello, baguette e croissant in pasta di zucchero modellati a mano a Milano e Crema.',
      updatedAt: now,
    },
    {
      id: 6,
      cakeName: 'Torta Cuore Vintage Lambeth Lavanda',
      slug: 'torta-cuore-vintage-lambeth-lavanda',
      categoryId: 2,
      price: 44,
      unit: 'al kg',
      servings: '10 – 16 porzioni',
      thumbnail: '/assets/aistudio/IMG-20250121-WA0003_e445a4bb.jpg',
      description: "Raffinata torta a forma di cuore decorata con l'antica tecnica Lambeth in crema al burro meringata color lavanda: festoni, rosette e bordi a conchiglia con dedica ironica o romantica scritta a mano. Colori e frase interamente personalizzabili.",
      allergens: 'Glutine, Uova, Latte',
      isFeatured: true,
      isAvailable: true,
      sortOrder: 6,
      metaTitle: 'Torta Cuore Vintage Lambeth Personalizzata | Milano & Crema',
      metaDescription: 'Torta a cuore stile Vintage Lambeth color lavanda con dedica personalizzata in crema artigianale. Ordina a Milano o Crema.',
      updatedAt: now,
    },
    {
      id: 7,
      cakeName: 'Torta Marinaio Veliero & Timone',
      slug: 'torta-marinaio-veliero-e-timone',
      categoryId: 2,
      price: 46,
      unit: 'al kg',
      servings: '12 – 18 porzioni',
      thumbnail: '/assets/aistudio/photo_2024-10-26_23-07-04_c1dd38a7.jpg',
      description: 'Torta a tema nautico con veliero tridimensionale blu navy e bianco, timone dorato a rilievo, corda marinara, stelle marine, conchiglie perlate e sabbia di biscotto croccante. Perfetta per compleanni estivi e piccoli capitani.',
      allergens: 'Glutine, Uova, Latte',
      isFeatured: false,
      isAvailable: true,
      sortOrder: 7,
      metaTitle: 'Torta Tema Mare con Veliero e Timone | La Torta Di Julia',
      metaDescription: 'Torta artigianale marinaio con veliero 3D, timone oro e conchiglie commestibili. Personalizzabile con nome ed età.',
      updatedAt: now,
    },
    {
      id: 8,
      cakeName: 'Torta Fiaba del Ghiaccio (Frozen)',
      slug: 'torta-fiaba-del-ghiaccio-frozen',
      categoryId: 3,
      price: 45,
      unit: 'al kg',
      servings: '14 – 20 porzioni',
      thumbnail: '/assets/aistudio/IMG-20250121-WA0005_69a85c66.jpg',
      description: 'Incantevole torta alta rivestita in delicata crema celeste ghiaccio con sfumature lilla, ciuffi bicolore, fiocchi di neve in pasta di zucchero, perline di zucchero e stampa alimentare ad alta definizione dei personaggi preferiti dai bambini.',
      allergens: 'Glutine, Uova, Latte',
      isFeatured: true,
      isAvailable: true,
      sortOrder: 8,
      metaTitle: 'Torta Compleanno Bambini Tema Frozen | Milano & Crema',
      metaDescription: 'Torta artigianale per bambini tema Frozen con crema celeste, fiocchi di neve e personaggi. Pan di Spagna soffice e crema leggera.',
      updatedAt: now,
    },
    {
      id: 9,
      cakeName: 'Torta Nascita "Orsetto in Mongolfiera"',
      slug: 'torta-nascita-orsetto-in-mongolfiera',
      categoryId: 3,
      price: 40,
      unit: 'al kg',
      servings: '20 – 35 porzioni (rettangolare)',
      thumbnail: '/assets/aistudio/photo_2024-10-26_23-07-08_f8c6f193.jpg',
      description: 'Dolce torta rettangolare per baby shower, nascita e battesimo, rifinita con doppia cornice di ciuffi di panna montata celeste e avorio, perline di zucchero e illustrazione acquerello con orsetto in mongolfiera e dedica di benvenuto personalizzata.',
      allergens: 'Glutine, Uova, Latte',
      isFeatured: false,
      isAvailable: true,
      sortOrder: 9,
      metaTitle: 'Torta Nascita e Battesimo Orsetto in Mongolfiera | Milano & Crema',
      metaDescription: 'Torta personalizzata per nascita, baby shower e battesimo con panna fresca e illustrazione orsetto in mongolfiera.',
      updatedAt: now,
    },
    {
      id: 10,
      cakeName: 'Cheesecake ai Frutti di Bosco Freschi',
      slug: 'cheesecake-ai-frutti-di-bosco-freschi',
      categoryId: 4,
      price: 36,
      unit: 'al kg',
      servings: '8 – 14 porzioni',
      thumbnail: '/assets/aistudio/photo_2024-10-26_23-07-07_0a21b0c0.jpg',
      description: 'Base croccante di biscotto al burro, mousse vellutata al formaggio fresco e vaniglia del Madagascar, sigillata da una coulis rubino ai frutti rossi e coronata ogni mattina con fragole, more, mirtilli e ribes freschissimi.',
      allergens: 'Glutine, Latte, Uova',
      isFeatured: true,
      isAvailable: true,
      sortOrder: 10,
      metaTitle: 'Cheesecake Artigianale ai Frutti di Bosco | La Torta Di Julia',
      metaDescription: 'Cheesecake fresca con coulis ai frutti rossi, fragole, more, mirtilli e ribes freschi. Disponibile a Milano e Crema.',
      updatedAt: now,
    },
    {
      id: 11,
      cakeName: 'Crostata Reale di Frutta Fresca e Crema',
      slug: 'crostata-reale-di-frutta-fresca-e-crema',
      categoryId: 4,
      price: 34,
      unit: 'al kg',
      servings: '12 – 24 porzioni',
      thumbnail: '/assets/aistudio/IMG-20250121-WA0008_208c7bfa.jpg',
      description: 'Guscio friabile di pasta frolla al burro preparata artigianalmente, farcito con generosa crema pasticcera alla bacca di vaniglia e ricoperto a mosaico con pesche, kiwi, fragole, lamponi e mirtilli selezionati ogni giorno.',
      allergens: 'Glutine, Uova, Latte',
      isFeatured: false,
      isAvailable: true,
      sortOrder: 11,
      metaTitle: 'Crostata di Frutta Fresca e Crema Pasticcera | Milano & Crema',
      metaDescription: 'Crostata artigianale con frolla al burro, crema pasticcera e frutta fresca di stagione. Ideale per feste e pranzi in famiglia.',
      updatedAt: now,
    },
    {
      id: 12,
      cakeName: 'Vassoio Gran Selezione Baklava & Pistacchio',
      slug: 'vassoio-gran-selezione-baklava-pistacchio',
      categoryId: 5,
      price: 42,
      unit: 'al kg',
      servings: 'Vassoi da 500g, 1kg o 2kg',
      thumbnail: '/assets/aistudio/IMG-20250121-WA0006_ea0dc643.jpg',
      description: 'Assortimento regale di alta pasticceria mediorientale preparato nel nostro laboratorio: nidi di kataifi alla nocciola e pistacchio, dolcetti al cocco, rotolini croccanti di pistacchio verde, baklava sfogliata al burro chiarificato e ballorieh bianca. Perfetto come regalo di prestigio.',
      allergens: 'Glutine, Latte (burro chiarificato), Frutta a guscio (Pistacchio, Nocciole, Anacardi)',
      isFeatured: true,
      isAvailable: true,
      sortOrder: 12,
      metaTitle: 'Vassoio Baklava Artigianale al Pistacchio | Milano & Crema',
      metaDescription: 'Vassoio assortito di baklava artigianale, kataifi e dolci orientali al pistacchio fatti a mano da La Torta Di Julia.',
      updatedAt: now,
    },
    {
      id: 13,
      cakeName: 'Mabroumeh Croccante al Pistacchio',
      slug: 'mabroumeh-croccante-al-pistacchio',
      categoryId: 5,
      price: 38,
      unit: 'al kg',
      servings: 'Confezioni da 500g o 1kg',
      thumbnail: '/assets/aistudio/photo_2025-01-22_19-06-46_07ce437f.jpg',
      description: "Sottili fili dorati di pasta kataifi avvolti a mano attorno a un cuore generoso di pistacchi verdi interi tostati, cotti al forno fino a croccantezza dorata e bagnati con leggero sciroppo ai fiori d'arancio.",
      allergens: 'Glutine, Latte, Frutta a guscio (Pistacchio)',
      isFeatured: false,
      isAvailable: true,
      sortOrder: 13,
      metaTitle: 'Mabroumeh al Pistacchio Artigianale | Dolci Orientali Milano & Crema',
      metaDescription: 'Mabroumeh croccante di pasta kataifi ripiena di pistacchi verdi interi. Pasticceria orientale fresca a Milano e Crema.',
      updatedAt: now,
    },
    {
      id: 14,
      cakeName: 'Nidi di Fillo al Pistacchio (Osh El Bulbul)',
      slug: 'nidi-di-fillo-al-pistacchio-osh-el-bulbul',
      categoryId: 5,
      price: 36,
      unit: 'al kg',
      servings: 'Confezioni da 500g o 1kg',
      thumbnail: '/assets/aistudio/photo_2024-10-26_23-07-01_ac0eef65.jpg',
      description: 'Delicati nidi di pasta fillo arrotolati a mano, dorati lentamente con burro puro e farciti al centro con pistacchi selezionati interi. Leggeri, friabili e dal profumo irresistibile.',
      allergens: 'Glutine, Latte, Frutta a guscio (Pistacchio)',
      isFeatured: false,
      isAvailable: true,
      sortOrder: 14,
      metaTitle: 'Nidi di Fillo al Pistacchio Osh El Bulbul | La Torta Di Julia',
      metaDescription: 'Osh El Bulbul: friabili nidi di pasta fillo ripieni di pistacchi interi, preparati ogni giorno a Milano e Crema.',
      updatedAt: now,
    },
    {
      id: 15,
      cakeName: 'Maamoul Artigianali al Pistacchio',
      slug: 'maamoul-artigianali-al-pistacchio',
      categoryId: 5,
      price: 32,
      unit: 'al kg',
      servings: 'Confezioni da 500g o 1kg',
      thumbnail: '/assets/aistudio/photo_2024-10-26_23-06-59_582a40da.jpg',
      description: "Tradizionali frollini di semola profumati all'acqua di rose e mahlab, intagliati in stampi artigianali con un ricco ripieno di pistacchio verde e delicata spolverata di zucchero a velo. Disponibili anche con noci o datteri.",
      allergens: 'Glutine, Latte, Frutta a guscio (Pistacchio)',
      isFeatured: false,
      isAvailable: true,
      sortOrder: 15,
      metaTitle: 'Maamoul al Pistacchio Fatti a Mano | La Torta Di Julia',
      metaDescription: 'Maamoul artigianali di semola ripieni di pistacchio verde e zucchero a velo. Dolci tradizionali freschi a Milano e Crema.',
      updatedAt: now,
    },
  ];
}

export function createInitialContacts(): ContactRecord[] {
  return [
    {
      id: 1,
      name: 'Giulia Ferretti',
      email: 'giulia.ferretti@example.it',
      phone: '+39 347 812 4590',
      branch: 'milano',
      subject: 'Preventivo Torta 18 Anni con Corona (40 persone)',
      message: 'Buongiorno, vorrei ordinare la Torta Reale 18 Anni a 3 piani con farcitura crema chantilly e frutti di bosco per sabato 18 del mese prossimo, ritiro presso la sede di Via Padova a Milano.',
      isRead: false,
      createdAt: '2026-12-21T10:15:00.000Z',
    },
    {
      id: 2,
      name: 'Marco Bellini',
      email: 'marco.bellini@example.it',
      phone: '+39 339 540 2218',
      branch: 'crema',
      subject: 'Vassoio Gran Selezione Baklava da 2 kg',
      message: 'Salve, è possibile prenotare un vassoio da 2 kg di baklava mista e maamoul al pistacchio per domenica mattina con ritiro nel negozio di Viale De Gasperi a Crema?',
      isRead: true,
      createdAt: '2026-12-20T16:40:00.000Z',
    },
  ];
}
