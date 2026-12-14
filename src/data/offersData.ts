export interface OfferActivity {
  title: string;
  description: string;
}

export interface OfferFAQ {
  question: string;
  answer: string;
}

export interface OfferData {
  id: string;
  title: string;
  label: string;
  badge: string;
  subtitle: string;
  shortDescription: string;
  fullDescription: string;
  image: string;
  gallery: string[];
  activities: OfferActivity[];
  features: string[];
  suitableFor: string[];
  duration: string;
  price: string;
  priceNote?: string;
  faq: OfferFAQ[];
}

export const OFFERS_DATA: OfferData[] = [
  {
    id: 'dekoracijas',
    title: 'Pasākumu dekorēšana',
    label: 'Pasākumu dekorēšana',
    badge: 'Dekorēšana',
    subtitle: 'Elegants, gaumīgs un tematisks svētku noformējums katrai ballītei',
    shortDescription: 'Pārvērtiet bērnu ballīti vai ģimenes svētkus pasakainā piedzīvojumā ar mūsu tematisko dekorāciju risinājumiem.',
    fullDescription: 'Mēs ticam, ka skaistas un harmoniskas dekorācijas rada īpašu svētku maģiju. Piedāvājam pilnu telpu un fotozonu noformējumu atbilstoši jubilāra iecienītajai tēmai, krāsu gammai un Jūsu ģimenes vēlmēm. No maigi pastelīgām balonu virtenēm līdz personalizētiem galda klājumiem un tematiskām fotosienām – mēs parūpējamies par katru niansi, lai Jums atliktu vien baudīt svētkus.',
    image: 'https://images.unsplash.com/photo-1530103862676-de8c9debad1d?auto=format&fit=crop&w=800&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1530103862676-de8c9debad1d?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1513151233558-d860c5398176?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1527529482837-4698179dc6ce?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1464349153735-7db50ed83c84?auto=format&fit=crop&w=800&q=80'
    ],
    features: [
      'Tematiskās foto sienas ar personalizētu vārdu vai ciparu',
      'Organisko balonu arkas, virtenes un hēlija pušķi',
      'Svētku galda tekstils, dizaina trauki un salvetes',
      'Personalizēti saldumu galda (Candy Bar) dekori',
      'Pilna uzstādīšana pirms pasākuma un novākšana pēc svētkiem'
    ],
    activities: [
      {
        title: 'Fotozonas un balonu arka',
        description: 'Izstrādājam unikālu fotozonu ar gaumīgām balonu kompozīcijām, kas kļūs par centrālo vietu neaizmirstamām fotogrāfijām.'
      },
      {
        title: 'Tematiskais galda klājums',
        description: 'Saskaņotas krāsas, personalizētas kartītes, tematiski trauki un salvetes, kas rada īpašu svētku maltītes sajūtu.'
      },
      {
        title: 'Candy Bar & saldumu stūrītis',
        description: 'Estētisks deserta galds ar statīviem, traukiem un fona dekoriem kūkas sagaidīšanai un saldumu baudīšanai.'
      },
      {
        title: 'Gaismas un vides elementi',
        description: 'Mājīgas LED virtenes, neona uzraksti un ziedu elementi, kas piešķir telpai siltu un mājīgu atmosfēru.'
      }
    ],
    suitableFor: [
      'Bērnu jubilejām (1 līdz 14 gadi)',
      'Kristībām un pirmajai dzimšanas dienai',
      'Bērnudārza un sākumskolas izlaidumiem',
      'Ģimenes un mammu svinībām'
    ],
    duration: 'Sagatavots pirms Jūsu ierašanās',
    price: 'No 50 €',
    priceNote: 'Cena atkarīga no izvēlētā dekoru apjoma un tematikas sarežģītības',
    faq: [
      {
        question: 'Vai varam pasūtīt dekorācijas ar savu individuālu tēmu?',
        answer: 'Jā, noteikti! Pirms pasākuma izrunājam Jūsu bērna mīļākos varoņus, krāsas un vēlmes, un sagatavojam personalizētu noformējumu.'
      },
      {
        question: 'Cik laicīgi pirms pasākuma tiek veikta dekorēšana?',
        answer: 'Viss tiek pilnībā sagatavots pirms Jūsu ierašanās, lai ierodoties Jūs sagaidītu gatava, skaista svētku pasaule.'
      }
    ]
  },
  {
    id: 'meistarklases',
    title: 'Radošās meistarklases',
    label: 'Meistarklases',
    badge: 'Meistarklases',
    subtitle: 'Aizraujošs radošais process, jaunas prasmes un pašu radīti suvenīri',
    shortDescription: 'Piedāvājam dažādas aizraujošas meistarklases bērniem un pusaudžiem pieredzējušu vadītāju pavadībā.',
    fullDescription: 'Meistarklase ir lielisks veids, kā apvienot jautrību ar radošu darbošanos. Mūsu pasākumu vadītāji soli pa solim palīdz katram bērnam izveidot savu unikālo darinājumu, ko pēc ballītes ar lepnumu var paņemt līdzi uz mājām. Visi materiāli ir droši, kvalitatīvi un iekļauti cenā.',
    image: 'https://images.unsplash.com/photo-1516979187457-637abb4f9353?auto=format&fit=crop&w=800&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1516979187457-637abb4f9353?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1502086223501-7ea6ecd79368?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1596464716127-f2a829822301?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&w=800&q=80'
    ],
    features: [
      'Visi nepieciešamie materiāli un instrumenti katram dalībniekam',
      'Pieredzējis, draudzīgs un iedvesmojošs meistarklases vadītājs',
      'Gatavais darbiņš skaistā iepakojumā līdzi ņemšanai',
      'Pielāgots saturs atbilstoši bērnu vecuma grupai',
      'Droša, tīra un sakopta vide pēc radošā procesa'
    ],
    activities: [
      {
        title: 'Slime (slaimu) laboratorija',
        description: 'Bērnu iecienītākā nodarbe — veidojam dažādu krāsu, tekstūru un spīdumu slaimus ar aromātiem un piekariņiem.'
      },
      {
        title: 'Aromātisko sveču un ziepju liešana',
        description: 'Dabīgu sojas vaska sveču vai smaržīgu ziepju darināšana ar kaltētiem ziediem un ēteriskajām eļļām.'
      },
      {
        title: 'Koka figūriņu un rotu apgleznošana',
        description: 'Radoša krāsošana ar akrila krāsām, veidojot skaistus dekorus, magnētiņus vai stilīgas aproces un kaklarotas.'
      },
      {
        title: 'Saldumu un cepumu dekorēšana',
        description: 'Gardi radošie eksperimenti — glazūru maisīšana, konditorejas maisiņu lietošana un saldumu šedevru rotāšana.'
      }
    ],
    suitableFor: [
      'Bērniem vecumā no 4 līdz 14 gadiem',
      'Radošām dzimšanas dienas ballītēm',
      'Klases un bērnudārza grupiņu saliedēšanās pasākumiem'
    ],
    duration: '1 – 1.5 stundas',
    price: 'No 12 € / dalībniekam',
    priceNote: 'Minimālais dalībnieku skaits: 6 bērni',
    faq: [
      {
        question: 'Vai meistarklases vadītājs nodrošina visus materiālus?',
        answer: 'Jā, pilnīgi visus materiālus, priekšautus, traukus un iepakojumus nodrošinām mēs.'
      },
      {
        question: 'Cik ilgi norit meistarklase ballītes laikā?',
        answer: 'Parasti meistarklase ilgst 60 līdz 90 minūtes, atstājot pietiekami daudz laika brīvām spēlēm, pankūciņām un kūkai.'
      }
    ]
  },
  {
    id: 'pankucinas',
    title: 'Gaisīgās mini pankūciņas',
    label: 'Mini pankūciņas',
    badge: 'Ēdināšana',
    subtitle: 'Karstas, pufīgas holandiešu mini pankūciņas ar gardām piedevām klātienē',
    shortDescription: 'Īsts bērnu un pieaugušo hīts — uz vietas ceptas mini pankūciņas ar ogām, šokolādi un mērcēm.',
    fullDescription: 'Nekas nerada tik saldu un mājīgu svētku aromātu kā svaigi ceptas mini pankūciņas! Mūsu meistars pasākuma laikā cep apaļas, pufīgas holandiešu stila pankūciņas, kuras viesi var papildināt ar savām iecienītākajām mērcēm, svaigām ogām un gardumiem.',
    image: 'https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?auto=format&fit=crop&w=800&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1528207776546-365bb710ee93?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1504754524776-8f4f37790ca0?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1554520735-0ad6b9b37ded?auto=format&fit=crop&w=800&q=80'
    ],
    features: [
      'Profesionāla cepšanas iekārta un meistars klātienē',
      'Svaiga, dabīga mīkla bez mākslīgām piedevām',
      'Plašs piedevu bārs: Nutella, karamele, ogu mērces, pūdercukurs',
      'Svaigas sezonas ogas (zemenes, mellenes, avenes)',
      'Videi draudzīgi šķīvīši un dakšiņas iekļautas'
    ],
    activities: [
      {
        title: 'Cepšanas šovs klātienē',
        description: 'Viesi var vērot, kā acu priekšā top desmitiem mazu, zeltainu pankūciņu uz īpašas čuguna virsmas.'
      },
      {
        title: 'Personalizēts piedevu bārs',
        description: 'Katrs viesis pats izvēlas savas iecienītākās kombinācijas: šokolādi, ogas, krēmus vai cukura pērlītes.'
      },
      {
        title: 'Karsts un svaigs deserts',
        description: 'Pankūciņas tiek pasniegtas tūlīt pēc izcepšanas — siltas, kraukšķīgas no ārpuses un pufīgas iekšpusē.'
      }
    ],
    suitableFor: [
      'Bērnu ballītēm kā galvenais saldais pārsteigums',
      'Ģimenes un pieaugušo jubilejām',
      'Uzņēmumu pasākumiem un korporatīvajām kafijas pauzēm'
    ],
    duration: '1 – 2 stundas pasākuma gaitā',
    price: 'No 65 € / pasūtījumam',
    priceNote: 'Ietver pankūciņu cepšanu, meistara darbu un bagātīgu piedevu klāstu',
    faq: [
      {
        question: 'Cik daudz pankūciņu tiek izcepts?',
        answer: 'Porciju skaits tiek precīzi pielāgots Jūsu viesu skaitam (parasti 15-20 mini pankūciņas vienai personai).'
      },
      {
        question: 'Vai iespējams pasūtīt bezglutēna vai bezpiena versiju?',
        answer: 'Jā, iepriekš vienojoties, varam sagatavot mīklu pēc īpašām uztura prasībām.'
      }
    ]
  },
  {
    id: 'partneri',
    title: 'Sadarbības partneri',
    label: 'Sadarbības partneri',
    badge: 'Sadarbība',
    subtitle: 'Pārbaudīti animatori, fotogrāfi, burvju mākslinieki un konditori',
    shortDescription: 'Mēs sadarbojamies tikai ar labākajiem nozares profesionāļiem, lai garantētu nevainojamu ballītes norisi.',
    fullDescription: 'Svētku organizēšana var prasīt daudz laika, tādēļ esam atlasījuši uzticamus un pārbaudītus partnerus. Jums nav jāmeklē animatori vai fotogrāfs atsevišķi — mēs palīdzēsim visu noorganizēt vienuviet un saskaņosim pasākuma programmu.',
    image: 'https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?auto=format&fit=crop&w=800&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1513151233558-d860c5398176?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1464349153735-7db50ed83c84?auto=format&fit=crop&w=800&q=80'
    ],
    features: [
      'Profesionāli pasākumu vadītāji un animatori ar košiem tērpiem',
      'Foto un video pakalpojumi augstākajā kvalitātē',
      'Ziepju burbuļu šovi, zinātnes eksperimenti un triki',
      'Sejiņu apgleznošana un spīdumu tetovējumi (Face Painting & Glitter)',
      'Gardas tematiskās kūkas un saldumu galdi no labākajām meistardarbnīcām'
    ],
    activities: [
      {
        title: 'Tematiskie animatori',
        description: 'Elza, Spaidermens, Pirāti, Vienradži vai citi varoņi, kas aizrauj bērnus ar spēlēm, stafetēm un dejām.'
      },
      {
        title: 'Zinātnes & Burbuļu šovs',
        description: 'Interaktīvs priekšnesums ar milzu ziepju burbuļiem, dūmu efektiem un drošiem ķīmijas brīnumiem.'
      },
      {
        title: 'Pasākuma fotogrāfs',
        description: 'Iemūžiniet katru smaidu, emociju un kūkas svecīšu pūšanas mirkli profesionālās, apstrādātās fotogrāfijās.'
      }
    ],
    suitableFor: [
      'Bērnu jubilejām no 2 līdz 12 gadiem',
      'Ģimenes svinībām un lielākām ballītēm',
      'Svētkiem ar īpašu tematisko scenāriju'
    ],
    duration: '1 – 2 stundas programmā',
    price: 'No 70 €',
    priceNote: 'Cena atkarīga no izvēlētā animatora vai šova programmas',
    faq: [
      {
        question: 'Vai varam aicināt arī savu animatoru vai fotogrāfu?',
        answer: 'Protams! Mūsu telpas ir atvērtas arī Jūsu izvēlētajiem vadītājiem un māksliniekiem.'
      }
    ]
  },
  {
    id: 'gleznosana',
    title: 'Gleznošana Art & Wine',
    label: 'Gleznošana Art & Wine',
    badge: 'Māksla & Vīns',
    subtitle: 'Radoša un eleganta atpūta pieaugušajiem mierīgā un mājīgā gaisotnē',
    shortDescription: 'Lieliska ideja dāmu vakariem, dzimšanas dienām vai nelieliem svētkiem pieaugušo lokā.',
    fullDescription: 'Ļaujieties iedvesmai un krāsu burvībai! "Art & Wine" gleznošanas meistarklase ir radīta, lai nesteidzīgā gaisotnē pie vīna glāzes un patīkamas mūzikas apgūtu gleznošanas pamatus profesionāla mākslinieka vadībā. Nav nepieciešama iepriekšēja pieredze — ikviens radīs savu unikālo mākslas darbu!',
    image: 'https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?auto=format&fit=crop&w=800&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1460661419201-fd4cecdf8a8b?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1578328819058-b69f3a3b0f6b?auto=format&fit=crop&w=800&q=80'
    ],
    features: [
      'Profesionāls audekls (40x50 cm) un molberts katram dalībniekam',
      'Kvalitatīvas akrila krāsas, tekstūras pastas, otas un paletes',
      'Mākslinieka-pedagoga individuāla pieeja un iedrošinājums',
      'Skaisti servētas vīna glāzes un uzkodu trauki',
      'Gatavais audekls paliek Jūsu īpašumā'
    ],
    activities: [
      {
        title: 'Kompozīcijas un krāsu izvēle',
        description: 'Iepazīšanās ar motīvu, krāsu harmoniju un triepienu tehnikām.'
      },
      {
        title: 'Pakāpenisks gleznošanas process',
        description: 'Soli pa solim no fona toņiem līdz smalkākajām detaļām un zelta folijas akcentiem.'
      },
      {
        title: 'Atpūta un saviesīgas sarunas',
        description: 'Baudiet vīnu, uzkodas un iedvesmojošas sarunas ar draudzenēm vai kolēģiem.'
      }
    ],
    suitableFor: [
      'Vecmeitu ballītēm un dāmu vakariem',
      'Pieaugušo dzimšanas dienām',
      'Uzņēmumu komandas saliedēšanās pasākumiem'
    ],
    duration: '2.5 – 3 stundas',
    price: 'No 30 € / personai',
    priceNote: 'Iekļauti visi mākslas materiāli un audekls',
    faq: [
      {
        question: 'Vai man jāprot gleznot?',
        answer: 'Nē! Nodarbība ir izveidota tieši tā, lai pat bez iepriekšējas pieredzes Jūs radītu skaistu, interjerā iederīgu gleznu.'
      }
    ]
  },
  {
    id: 'noma',
    title: 'Inventāra & dekorāciju noma',
    label: 'Noma',
    badge: 'Noma',
    subtitle: 'Kvalitatīvs svētku aprīkojums, trauki un dekori Jūsu pasākumam',
    shortDescription: 'Piedāvājam nomāt mūsu svētku inventāru, foto sienas konstrukcijas un stilīgus traukus Jūsu izbraukuma svētkiem.',
    fullDescription: 'Ja plānojat svinības mājās, dārzā vai citās telpās, piedāvājam nomāt "Putukrējuma" stilīgo un kvalitatīvo svētku aprīkojumu. Viss nepieciešamais no foto sienu karkasiem līdz Candy Bar stikla traukiem un bērnu mēbelēm.',
    image: 'https://images.unsplash.com/photo-1478812954026-9c750f0e89fc?auto=format&fit=crop&w=800&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1478812954026-9c750f0e89fc?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1520854221256-17451cc331bf?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1527529482837-4698179dc6ce?auto=format&fit=crop&w=800&q=80'
    ],
    features: [
      'Foto sienu apaļie un taisnstūra rāmji (konstrukcijas)',
      'Candy Bar kūku statīvi, stikla trauki un zelta paplātes',
      'Portatīvā akustiskā sistēma ar bezvadu mikrofonu',
      'Bērnu koka galdiņi un mīkstie pufi atpūtas zonai',
      'LED spuldzīšu virtenes un dekoratīvie gaismas objekti'
    ],
    activities: [
      {
        title: 'Konstrukciju & rāmju noma',
        description: 'Viegli saliekami metāla un koka rāmji balonu virtenēm vai auduma foniem.'
      },
      {
        title: 'Deserta un servēšanas trauki',
        description: 'Eleganti daudzlīmeņu kūku statīvi, limonādes trauki ar krānu un boles trauki.'
      },
      {
        title: 'Skaņas un gaismas tehnika',
        description: 'Viegli lietojama tumba ar Bluetooth pieslēgumu un kvalitatīvu bezvadu mikrofonu apsveikumiem.'
      }
    ],
    suitableFor: [
      'Mājas ballītēm un dārza svētkiem',
      'Izbraukuma fotosesijām',
      'Kāzām, kristībām un izlaidumiem'
    ],
    duration: 'Diennakts noma vai nedēļas nogale',
    price: 'No 15 € / dienā',
    priceNote: 'Pieejama arī piegāde un uzstādīšana Pierīgā',
    faq: [
      {
        question: 'Kā notiek inventāra saņemšana un atgriešana?',
        answer: 'Inventāru iespējams saņemt mūsu telpās Piņķos vai vienoties par piegādi uz Jūsu norādīto adresi.'
      }
    ]
  },
  {
    id: 'tavai-izaugsmei',
    title: 'Notikumi tavai izaugsmei',
    label: 'Tavai izaugsmei',
    badge: 'Izaugsme',
    subtitle: 'Semināri, lekcijas, vecāku klubiņi un harmoniskas nodarbības',
    shortDescription: 'Telpas lieliski kalpo arī izglītojošiem un iedvesmojošiem pasākumiem: lekcijām, jogai un semināriem.',
    fullDescription: '"Putukrējuma" gaišā, mājīgā un mierpilnā vide ir ideāla vieta semināriem, psiholoģijas lekcijām, vecāku atbalsta grupām, jogas nodarbībām un personīgās izaugsmes pasākumiem. Telpās ir dabīgais apgaismojums, ērts sēdvietu izkārtojums un mājīga kafijas zona.',
    image: 'https://images.unsplash.com/photo-1515187029135-18ee286d815b?auto=format&fit=crop&w=800&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1515187029135-18ee286d815b?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1517048676732-d65bc937f952?auto=format&fit=crop&w=800&q=80'
    ],
    features: [
      'Ietilpība līdz 30 personām (amfiteātra, apļa vai semināra formātā)',
      'Projektors un liels ekrāns prezentācijām',
      'Kafijas, tējas un ūdens stacija dalībniekiem',
      'Mājīgi paklāji, spilveni un ērti krēsli',
      'Iespēja rīkot pasākumus gan darba dienu vakaros, gan brīvdienās'
    ],
    activities: [
      {
        title: 'Vecāku lekcijas un semināri',
        description: 'Mājīga vide sarunām par bērnu attīstību, audzināšanu, uzturu un veselību.'
      },
      {
        title: 'Apzinātības un jogas prakses',
        description: 'Gaiša zāle ar siltu koka grīdu mierpilnām rīta vai vakara nodarbībām.'
      },
      {
        title: 'Tējas pauzes un tīklošanās',
        description: 'Brīva un neuzspiesta komunikācija pie tējas tases atpūtas stūrītī.'
      }
    ],
    suitableFor: [
      'Lektoriem, pedagogiem un psihologiem',
      'Jogas un apzinātības pasniedzējiem',
      'Vecāku un mammu domubiedru grupām'
    ],
    duration: 'No 2 stundām līdz pilnai dienai',
    price: 'No 35 € / stundā',
    priceNote: 'Īpaši izdevīgi nosacījumi regulāriem pasākumiem un cikliem',
    faq: [
      {
        question: 'Vai nodrošināt projektoru un tehnisko aprīkojumu?',
        answer: 'Jā, pieejams projektors ar HDMI pieslēgumu, ekrāns un bezvadu skaņas tumba.'
      }
    ]
  },
  {
    id: 'uznemumiem',
    title: 'Uzņēmumu pasākumi',
    label: 'Uzņēmumiem',
    badge: 'Korporatīvie',
    subtitle: 'Komandas saliedēšanās, ģimeņu dienas, bērnu eglītes un stratēģijas sesijas',
    shortDescription: 'Piedāvājam mājīgu un neformālu vidi nelieliem uzņēmumu pasākumiem, meistarklasēm vai ģimeņu dienām.',
    fullDescription: 'Meklējat mājīgu alternatīvu standarta biroja vai viesnīcu telpām? "Putukrējums" piedāvā pilnu 120m² telpu ekskluzīvu nomu Jūsu uzņēmuma komandai. Lieliski piemērots neformālām stratēģijas plānošanas dienām, komandas radošajām meistarklasēm vai darbinieku ģimeņu svētkiem ar bērniem.',
    image: 'https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&w=800&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1556761175-5973dc0f32e7?auto=format&fit=crop&w=800&q=80'
    ],
    features: [
      'Privātums un ekskluzīva pieeja visām telpām pasākuma laikā',
      'Prezentāciju tehnika un ātrs optiskais Wi-Fi',
      'Kafijas pauzes, mini pankūciņu stacija un uzkodu galdi',
      'Radošas komandas saliedēšanās aktivitātes (gleznošana, vīna degustācija)',
      'Bērnu zonas nodrošinājums, ja pasākumā piedalās darbinieku ģimenes'
    ],
    activities: [
      {
        title: 'Stratēģijas & komandas sesijas',
        description: 'Radoša vide ārpus biroja jaunām idejām, prezentācijām un diskusijām.'
      },
      {
        title: 'Uzņēmuma ģimeņu dienas & eglītes',
        description: 'Svētku pasākums ar animatoriem, gardām pankūciņām un dāvaniņu pasniegšanu bērniem.'
      },
      {
        title: 'Radošais teambuilding',
        description: 'Kopīga gleznošanas vai kulinārijas meistarklase kolēģu saliedēšanai.'
      }
    ],
    suitableFor: [
      'Uzņēmumiem līdz 40 dalībniekiem',
      'Nodaļu komandām un jaunuzņēmumiem',
      'Darbinieku bērnu svētkiem un ģimeņu pasākumiem'
    ],
    duration: 'No 3 stundām līdz pilnai dienai',
    price: 'No 150 €',
    priceNote: 'Sagatavojam individuālu tāmi un nodrošinām rēķinu uzņēmumam',
    faq: [
      {
        question: 'Vai iespējams apmaksāt ar pārskaitījumu pēc rēķina?',
        answer: 'Jā, sagatavojam oficiālu rēķinu ar rekvizītiem un nepieciešamajiem attaisnojuma dokumentiem.'
      }
    ]
  }
];

export function getOfferById(id: string): OfferData | undefined {
  return OFFERS_DATA.find((item) => item.id === id);
}
