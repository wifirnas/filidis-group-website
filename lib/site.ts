/** Canonical NAP — keep identical across site, schema, GBP, and directories */
export const SITE = {
  name: "Filidis Group",
  tagline: "Από την ιδέα... στο αποτέλεσμα",
  taglineEl: "Κατασκευές & ακίνητα στην Αθήνα",
  city: "Άγιος Δημήτριος",
  streetAddress: "Διγενή Γρίβα 2",
  postalCode: "17342",
  addressCountry: "GR",
  /** Κινητά — εμφάνιση & tel: (με κωδικό χώρας) */
  phones: ["+30 698 339 4713", "+30 694 719 3979"] as const,
  email: "info@filidisgroup.gr",
  /** Clean street NAP for footer / contact / schema */
  address: "Διγενή Γρίβα 2, Άγιος Δημήτριος 17342, Ελλάδα",
  /** HQ coordinates (Άγιος Δημήτριος) for LocalBusiness geo */
  geo: { latitude: 37.9339, longitude: 23.7304 },
  logoPath: "/icon-removebg-preview.png",
  ogImagePath: "/web-app-manifest-512x512.png",
  /** Σύνδεσμος Google Maps (ανοίγει σε νέα καρτέλα) */
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=" +
    encodeURIComponent("Διγενή Γρίβα 2, Άγιος Δημήτριος 17342, Ελλάδα"),
  /** Google Business / reviews — same locality as HQ (not Ηλιούπολη) */
  googleReviewsUrl:
    "https://www.google.com/maps/search/?api=1&query=" +
    encodeURIComponent("Filidis Group Άγιος Δημήτριος"),
} as const;

/** Canonical production host (apex). Keep in sync with DNS / www→apex 301. */
export const CANONICAL_SITE_URL = "https://filidisgroup.gr";

/**
 * Canonical origin for metadata, sitemap, and robots (no trailing slash).
 * Set `NEXT_PUBLIC_SITE_URL` in production to {@link CANONICAL_SITE_URL}.
 * Preview builds may use `VERCEL_URL`; do not submit those hosts to Search Console.
 */
export function getSiteUrl(): string {
  const fromEnv = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (fromEnv) return fromEnv.replace(/\/$/, "");
  if (process.env.VERCEL_URL)
    return `https://${process.env.VERCEL_URL}`.replace(/\/$/, "");
  return CANONICAL_SITE_URL;
}

/** Instagram & TikTok — κοινόχρηστο για TopBar, footer κ.λπ. */
export const SOCIAL_LINKS = [
  {
    id: "instagram" as const,
    href: "https://www.instagram.com/filidis_group_constructions/",
    label: "Instagram",
  },
  {
    id: "tiktok" as const,
    href: "https://www.tiktok.com/@filidis.group",
    label: "TikTok",
  },
] as const;

/** Curated stock imagery (drop files into /public/images and swap paths) */
export const IMAGES = {
  hero:
    "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=2400&q=85",
  cardSale:
    "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=85",
  cardReno:
    "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1200&q=85",
  cardWorks:
    "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=85",
  whyUs:
    "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1600&q=85",
  testimonialsBg:
    "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=2400&q=85",
  projectComingA:
    "https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1200&q=85",
  projectComingB:
    "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1200&q=85",
  projectFeatured:
    "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=85",
  projectExtraA:
    "https://images.unsplash.com/photo-1600566752355-35792bedcfea?auto=format&fit=crop&w=1200&q=85",
  projectExtraB:
    "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=85",
  ctaOwners:
    "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=1600&q=85",
  ctaBuyers:
    "https://images.unsplash.com/photo-1600607687644-c7171b42498f?auto=format&fit=crop&w=1600&q=85",
  /** Έργα /erga — αντικαταστήστε με δικές σας φωτογραφίες στο /public όταν είναι έτοιμες */
  /** 3000×4000 — Νίκαια Loft (κάρτα + /erga/project-nikaia-loft-55) */
  projectNikaiaLoft: "/yliko/Nikaia,Loft/main.png",
  projectGlyfadaClinic: "/yliko/dentinst-clinic-glyfada/main.png",
  projectPiraeusKamina: "/yliko/peiraeas-kamina-thiras/main.JPG",
  projectPiraeusAndroutsou72: "/yliko/peiraeas-androutsou-studio/main.jpg",
  projectKallitheaIrakleous: "/yliko/kallithea-irakleous/main.png",
  projectAkadimiaPlatonos: "/yliko/athens-akadimia-platonos-building/main.png",
  projectEuripidou: "/yliko/euripidou/main.webp",
  projectPeukiKolokotroni: "/yliko/kolokotroni,peuki/meta/25.webp",
  projectPromytheos: "/yliko/promytheos glifada clinic/After/main.webp",
  projectTsiller: "/yliko/Τσίλλερ, Αθήνα/After/main.webp",
  projectMavili: "/yliko/Mavili-Athens/main.jpg",
  projectMarousiMesologgiou: "/yliko/Μεσολογγίου, Μαρούσι/main.webp",
  projectAigaleoMpanio: "/yliko/aigaleo-mpanio/after1.jpg",
  projectGkiziLokridos: "/yliko/Gkizi,Lokridos/4.png",
  projectNikaiaFilonos: "/yliko/Filonos,Nikaia/8.png",
  /** /anakainiseis/spitiou — real residential interiors */
  spitiouHero: "/yliko/Τσίλλερ, Αθήνα/After/main.webp",
  spitiouFinalCta: "/yliko/kolokotroni,peuki/meta/25.webp",
  spitiouCaseStudyVideo:
    "/yliko/anakainisi-katoikias/a41ad793915f4c4ea67ee65345f9e43e.mp4",
  /** /anakainiseis/kouzinas */
  kouzinasHero: "/kouzina.png",
} as const;

export type ProjectLifecycleStatus = "completed" | "in_progress" | "completing_soon";

export type ShowcaseProject = {
  /** Σταθερό id για anchor (#project-…) στη σελίδα /erga */
  id: string;
  title: string;
  href: string;
  image: string;
  status: ProjectLifecycleStatus;
};

/** Κατάλογος έργων (αρχική + /erga) — ολοκληρωμένα και σύντομα διαθέσιμα */
export const SHOWCASE_PROJECTS: ShowcaseProject[] = [
  {
    id: "athens-tsiller-28",
    title: "Αθήνα, Τσίλλερ 30τμ",
    href: "/erga/project-athens-tsiller",
    image: IMAGES.projectTsiller,
    status: "completed",
  },
  {
    id: "peuki-kolokotroni-90",
    title: "Πεύκη, Κολοκοτρώνη 90τμ",
    href: "/erga/project-peuki-kolokotroni",
    image: IMAGES.projectPeukiKolokotroni,
    status: "completed",
  },
  {
    id: "aigaleo-mpanio-4",
    title: "Αιγάλεω, Ανακαίνιση μπάνιου 4τμ",
    href: "/erga/project-aigaleo-mpanio",
    image: IMAGES.projectAigaleoMpanio,
    status: "completed",
  },
  {
    id: "nikaia-loft-55",
    title: "Νίκαια, Loft 55τμ",
    href: "/erga/project-nikaia-loft-55",
    image: IMAGES.projectNikaiaLoft,
    status: "completed",
  },
  {
    id: "glyfada-odontiatriki",
    title: "Οδοντιατρική κλινική, Γλυφάδα",
    href: "/erga/project-glyfada-odontiatriki-kliniki",
    image: IMAGES.projectGlyfadaClinic,
    status: "completed",
  },
  {
    id: "peiraeas-kamina-thiras-45",
    title: "Πειραιάς, Καμίνια, Θήρας 45τμ",
    href: "/erga/project-peiraeas-kamina-thiras-45",
    image: IMAGES.projectPiraeusKamina,
    status: "completed",
  },
  {
    id: "peiraeas-odysea-androutsou-72",
    title: "Πειραιάς, Οδυσσέα Ανδρούτσου 72τμ",
    href: "/erga/project-peiraeas-odysea-androutsou-72",
    image: IMAGES.projectPiraeusAndroutsou72,
    status: "completed",
  },
  {
    id: "kallithea-irakleous-81",
    title: "Καλλιθέα, Ηρακλέους 81τμ",
    href: "/erga/project-kalithea-irakleous",
    image: IMAGES.projectKallitheaIrakleous,
    status: "completed",
  },
  {
    id: "palaio-faliro-euripidou-85",
    title: "Παλαιό Φάληρο, Ευριπίδου 85τμ",
    href: "/erga/project-palaio-faliro-euripidou",
    image: IMAGES.projectEuripidou,
    status: "in_progress",
  },
  {
    id: "glyfada-promytheos-49",
    title: "Γλυφάδα, Προμηθέως ψυχολογική κλινική 49τμ",
    href: "/erga/project-glyfada-promytheos",
    image: IMAGES.projectPromytheos,
    status: "completed",
  },
  {
    id: "akadimia-platonos-1200",
    title: "Ακαδημία Πλάτωνος, Ολική ανακαίνιση 1.200 τ.μ.",
    href: "/erga/project-akadimia-platonos",
    image: IMAGES.projectAkadimiaPlatonos,
    status: "completing_soon",
  },
  {
    id: "athens-mavili-60",
    title: "Αθήνα, Μαβίλη 60τμ",
    href: "/erga/project-athens-mavili",
    image: IMAGES.projectMavili,
    status: "in_progress",
  },
  {
    id: "marousi-mesologgiou-112",
    title: "Μαρούσι, Μεσολογγίου 112τμ",
    href: "/erga/project-marousi-mesologgiou",
    image: IMAGES.projectMarousiMesologgiou,
    status: "in_progress",
  },
  {
    id: "athens-gkizi-lokridos-68",
    title: "Αθήνα, Γκύζη – Λοκρίδος 68τμ",
    href: "/erga/project-athens-gkizi-lokridos",
    image: IMAGES.projectGkiziLokridos,
    status: "in_progress",
  },
  {
    id: "nikaia-filonos-40",
    title: "Νίκαια, Φίλωνος 40τμ",
    href: "/erga/project-nikaia-filonos",
    image: IMAGES.projectNikaiaFilonos,
    status: "in_progress",
  },
];

export function getCompletedShowcaseProjects(): ShowcaseProject[] {
  return SHOWCASE_PROJECTS.filter((p) => p.status === "completed");
}

export function getUpcomingShowcaseProjects(): ShowcaseProject[] {
  return SHOWCASE_PROJECTS.filter(
    (p) => p.status === "in_progress" || p.status === "completing_soon",
  );
}

/** Curated residential renovation showcase for /anakainiseis/spitiou */
export const RESIDENTIAL_RENOVATION_PROJECT_IDS = [
  "athens-tsiller-28",
  "peuki-kolokotroni-90",
  "palaio-faliro-euripidou-85",
] as const;

export function getShowcaseProjectsByIds(ids: readonly string[]): ShowcaseProject[] {
  const byId = new Map(SHOWCASE_PROJECTS.map((p) => [p.id, p]));
  return ids
    .map((id) => byId.get(id))
    .filter((p): p is ShowcaseProject => p != null);
}

/** Εισαγωγικό κείμενο στη σελίδα /erga (δομή παρόμοια με [archondevs.com/el/erga/](https://archondevs.com/el/erga/)) */
export const ERGA_PAGE_INTRO: string[] = [
  `Την παρούσα χρονική περίοδο δραστηριοποιούμαστε κυρίως στην ευρύτερη περιοχή της Αττικής. Η Αθήνα παραμένει κόμβος οικονομικής και πολιτιστικής δραστηριότητας, με σταθερή ζήτηση για κατοικίες υψηλών προδιαγραφών, ανακαινίσεις και επενδυτικά ακίνητα.`,
  `Οι παραθαλάσσιοι δήμοι και τα νότια προάστια συνεχίζουν να προσελκύουν ενδιαφέρον από Έλληνες και διεθνείς αγοραστές, ενώ η πρόσβαση σε υποδομές, μεταφορές και υπηρεσίες ενισχύει τη μακροπρόθεσμη αξία των τοποθεσιών.`,
  `Ο οικιστικός τομέας στην Αττική αναπτύσσεται με έμφαση στην ποιότητα κατασκευής και στην ενεργειακή αναβάθμιση. Παρακολουθούμε στενά την αγορά ώστε κάθε έργο μας να ανταποκρίνεται στις ανάγκες των πελατών και στις τρέχουσες τάσεις.`,
];

/** Κείμενα σελίδας /etaireia (δομή εμπνευσμένη από [archondevs.com/el/etaireia/](https://archondevs.com/el/etaireia/)) */
export const ETAIREIA_PAGE = {
  aboutImage: IMAGES.whyUs,
  philosophyImage: IMAGES.ctaOwners,
  about: {
    title: "Σχετικά με εμάς",
    paragraphs: [
      `Καλώς ήρθατε στη ${SITE.name}, όπου η καινοτομία συναντά την αριστεία στις κατασκευές, τις ανακαινίσεις και τη διαχείριση ακινήτων στην Αττική. Ξεκινήσαμε με κοινό πάθος για τη μετατροπή οραμάτων σε χώρους διαβίωσης και επενδυτικές ευκαιρίες, συνδυάζοντας τεχνογνωσία, δημιουργικότητα και συνέπεια σε κάθε συνεργασία.`,
      `Καταλαβαίνουμε ότι το σπίτι ή το ακίνητό σας είναι κάτι περισσότερο από μια απλή κατασκευή: είναι αντανάκλαση φιλοδοξιών, τρόπου ζωής και στόχων. Γι’ αυτό κάθε έργο το αντιμετωπίζουμε με προσοχή στη λεπτομέρεια, με στόχο χώρους όπου οι οικογένειες και οι επενδυτές μπορούν να ευημερήσουν.`,
      `Η πορεία μας χαρακτηρίζεται από την αδιάκοπη επιδίωξη ποιότητας και τη δέσμευση να ξεπερνάμε τις προσδοκίες. Από τη μελέτη και τον σχεδιασμό έως την παράδοση, αξιοποιούμε την εμπειρία μας ώστε κάθε φάση να ολοκληρώνεται με σαφήνεια και επαγγελματισμό.`,
      `Για επίσημα στοιχεία εταιρείας (ΓΕΜΗ, ΑΦΜ) μπορείτε να επικοινωνήσετε με τη διοίκηση ή το τμήμα γραμματείας.`,
    ],
  },
  philosophy: {
    title: "Η φιλοσοφία μας",
    paragraphs: [
      `Πέρα από το σκυρόδεμα, τα τούβλα και το κονίαμα, η φιλοσοφία μας βασίζεται στην ακεραιότητα και τη διαφάνεια. Πιστεύουμε στην ανάπτυξη ουσιαστικών σχέσεων με πελάτες, συνεργάτες και κοινότητες, πάνω σε εμπιστοσύνη, επικοινωνία και αμοιβαίο σεβασμό. Αυτό μας ωθεί να εξελισσόμαστε και να προσαρμοζόμαστε, παραμένοντας σε επαφή με τις τάσεις του κλάδου.`,
      `Σας προσκαλούμε να εξερευνήσετε τα έργα μας, να γνωρίσετε τις αξίες μας και να δείτε τις δυνατότητες που σας ταιριάζουν. Είτε αναζητάτε την ιδανική κατοικία είτε συνεργασία σε ένα απαιτητικό έργο, είμαστε εδώ για να μετατρέψουμε τους στόχους σας σε πραγματικότητα.`,
      `Καλώς ήρθατε στη ${SITE.name}, όπου κάθε χώρος αφηγείται μια ιστορία — και η δική σας περιμένει να γραφτεί.`,
    ],
  },
} as const;

/**
 * Τρία επενδυτικά προγράμματα — κοινή πηγή για `/ependytika-programmata` και φόρμα επικοινωνίας.
 */
export const INVESTOR_PROGRAMS = [
  {
    step: "1",
    title: "Golden Visa Investment",
    description:
      "Αγορά και ανακαίνιση ακινήτων που πληρούν τις προϋποθέσεις για Golden Visa.",
    benefits: [
      "Απόκτηση άδειας διαμονής",
      "Έτοιμο ακίνητο προς εκμετάλλευση",
      "Πλήρης υποστήριξη διαδικασίας",
    ],
  },
  {
    step: "2",
    title: "Buy – Renovate – Rent",
    description:
      "Αγοράζουμε, ανακαινίζουμε και ενοικιάζουμε για σταθερό εισόδημα.",
    benefits: ["Σταθερή απόδοση", "Διαχείριση από εμάς", "Μηδενική εμπλοκή επενδυτή"],
  },
  {
    step: "3",
    title: "Flip (Αγορά – Ανακαίνιση – Πώληση)",
    description: "Στόχος: γρήγορη υπεραξία",
    benefits: [
      "Επιλογή ακινήτων με προοπτική",
      "Ανακαίνιση υψηλής ποιότητας",
      "Μεταπώληση με κέρδος",
    ],
  },
] as const;

/** Τιμή φόρμας «Ενδιαφέρομαι» — επενδυτικά προγράμματα (συνδέεται με `INVESTOR_PROGRAMS`). */
export const CONTACT_INTEREST_INVESTOR_PROGRAMS =
  "Ενδιαφέρομαι για επενδυτικό πρόγραμμα" as const;

/** Επιλογές ανακαίνισης στη φόρμα επικοινωνίας (`?interest=` slug → label). */
export const CONTACT_RENOVATION_INTERESTS = [
  { slug: "prosfora", label: "Θέλω προσφορά για ανακαίνιση" },
  { slug: "spitiou", label: "Ενδιαφέρομαι για ανακαίνιση κατοικίας" },
  { slug: "mpaniou", label: "Ενδιαφέρομαι για ανακαίνιση μπάνιου" },
  { slug: "kouzinas", label: "Ενδιαφέρομαι για ανακαίνιση κουζίνας" },
] as const;

/** Returns interest KEY for the contact form (`prosfora` | `spitiou` | … | `ependytika`). */
export function contactInterestKeyFromSlug(slug: string | undefined): string {
  if (!slug) return "";
  if (slug === "ependytika") return "ependytika";
  const match = CONTACT_RENOVATION_INTERESTS.find((item) => item.slug === slug);
  return match?.slug ?? "";
}

/** @deprecated Use contactInterestKeyFromSlug */
export function contactInterestFromSlug(slug: string | undefined): string {
  return contactInterestKeyFromSlug(slug);
}
