// update-anakainiseis-i18n.mjs
// Updates the anakainiseis section in all 3 locale JSON files with live-page-accurate translations.
import { readFileSync, writeFileSync } from "fs";
import { resolve } from "path";

const DIR = resolve(process.cwd(), "messages");

const EL = {
  spitiou: {
    metaTitle: "Ανακαίνιση Σπιτιού Αθήνα | Filidis Group",
    metaDescription:
      "Επαγγελματική ανακαίνιση σπιτιού στην Αθήνα. Η Filidis Group αναλαμβάνει πλήρη ανακαίνιση κατοικιών με εγγύηση ποιότητας.",
    heading: "Ανακαίνιση Σπιτιού",
    subtitle:
      "Από την ιδέα στην παράδοση — ολική αναβάθμιση χώρων & υποδομών",
    heroImageAlt: "Εσωτερικό κατοικίας μετά από ανακαίνιση",
    intro:
      "Αναλαμβάνουμε ολική ανακαίνιση διαμερισμάτων: σχεδιασμός ροής χώρων, αντικαταστάσεις δικτύων όπου χρειάζεται, φινιρίσματα και συντονισμός όλων των ειδικοτήτων ώστε να παραλάβετε ένα σπίτι έτοιμο να κατοικηθεί.",
    project: {
      title: "Ολική ανακαίνιση διαμερίσματος — Κάτω Γλυφάδα",
      subtitle: "Ενδεικτικό έργο 123 τ.μ. — δείτε βίντεο από την υλοποίηση.",
      specs: [
        { label: "Περιοχή", value: "Αθήνα, Κάτω Γλυφάδα" },
        { label: "Τύπος έργου", value: "Ανακαίνιση κατοικίας" },
        { label: "Εμβαδόν", value: "123 τ.μ." },
        { label: "Τύπος ακινήτου", value: "Διαμέρισμα" },
        { label: "Όροφος", value: "2ος" },
        { label: "Έτος κατασκευής", value: "2006" },
      ],
      paragraphs: [
        "Στην καρδιά της Γλυφάδας, πλήρως ανακαινισμένο με πολυτελή υλικά και σύγχρονη αισθητική. Το ακίνητο διαθέτει τρία ευρύχωρα υπνοδωμάτια, δύο καλαίσθητα μπάνια, καθώς και ένα εντυπωσιακό μεγάλο σαλόνι που προσφέρει άνεση και ιδανικό χώρο για φιλοξενία.",
        "Οι μεγάλες μπαλκονόπορτες χαρίζουν άπλετο φυσικό φως, ενώ τα ευρύχωρα μπαλκόνια αποτελούν ιδανικό σημείο για χαλάρωση. Η ανακαίνιση έχει πραγματοποιηθεί με προσοχή στη λεπτομέρεια, συνδυάζοντας λειτουργικότητα και υψηλή αισθητική.",
        "Ένα ακίνητο που συνδυάζει πολυτέλεια, άνεση και προνομιακή τοποθεσία, κοντά σε αγορά, θάλασσα και όλες τις σύγχρονες παροχές.",
      ],
    },
    video: {
      title: "Βίντεο από το έργο",
      subtitle: "Περιήγηση στο αποτέλεσμα της ανακαίνισης — Γλυφάδα, 123 τ.μ.",
      ariaLabel:
        "Βίντεο ολικής ανακαίνισης διαμερίσματος στην Κάτω Γλυφάδα",
    },
    cta: {
      eyebrow: "ΕΠΟΜΕΝΟ ΒΗΜΑ",
      text: "Συζητάμε το δικό σας διαμέρισμα και τις ανάγκες σας",
    },
  },
  kouzinas: {
    metaTitle: "Ανακαίνιση Κουζίνας Αθήνα | Filidis Group",
    metaDescription:
      "Σύγχρονη ανακαίνιση κουζίνας στην Αθήνα. Η Filidis Group σχεδιάζει και κατασκευάζει κουζίνες υψηλής αισθητικής και λειτουργικότητας.",
    heading: "Ανακαίνιση Κουζίνας",
    subtitle: "Η καρδιά του σπιτιού σας, ανανεωμένη",
    heroImageAlt: "Μοντέρνα κουζίνα — ενδεικτική εικόνα ανακαίνισης",
    introParagraphs: [
      "Η κουζίνα είναι ο χώρος όπου συγκεντρώνεται η καθημερινότητα του σπιτιού. Μια καλή ανακαίνιση συνδυάζει εργονομία, αντοχή υλικών και αισθητική που σας ταιριάζει.",
      "Σχεδιάζουμε και υλοποιούμε ολοκληρωμένες λύσεις — από την πρώτη ιδέα έως την παράδοση — με σαββατοκύριακο προγραμματισμό και καθαρή εικόνα για το αποτέλεσμα.",
    ],
    whyChoose: {
      title: "Γιατί να μας επιλέξετε",
      subtitle: "Σύντομα, με σαφή κριτήρια — χωρίς περιττές υποσχέσεις.",
      items: [
        {
          title: "Εμπειρία",
          text: "Πολυετής πρακτική σε ανακαινίσεις κατοικιών και κουζινών, με οργανωμένο χρονοδιάγραμμα.",
        },
        {
          title: "Συνέπεια",
          text: "Σταθερή επικοινωνία και συντονισμός τεχνιτών ώστε το έργο να προχωρά χωρίς περιττές καθυστερήσεις.",
        },
        {
          title: "Ποιότητα",
          text: "Επιλογή υλικών και λεπτομερής τοποθέτηση για αποτέλεσμα που αντέχει στη χρήση.",
        },
        {
          title: "Αξία",
          text: "Λύσεις προσαρμοσμένες στο budget σας, με σαφή προτεραιότητα στη λειτουργικότητα του χώρου.",
        },
      ],
    },
    videos: {
      title: "Έργα ανακαίνισης κουζίνας",
      subtitle:
        "Ενδεικτικές περιοχές από υλοποιημένες ανακαινίσεις. Πατήστε αναπαραγωγή για να δείτε τον χώρο σε κίνηση.",
      cardLabel: "Ανακαίνιση κουζίνας",
      ariaTemplate: "Βίντεο ανακαίνισης κουζίνας — {title}",
      items: [
        { title: "Μοσχάτο" },
        { title: "Νίκαια" },
        { title: "Πειραιάς I" },
        { title: "Πειραιάς II" },
      ],
    },
    cta: {
      eyebrow: "ΕΠΟΜΕΝΟ ΒΗΜΑ",
      text: "Θέλετε προσφορά ή ραντεβού στον χώρο σας;",
    },
  },
  mpaniou: {
    metaTitle: "Ανακαίνιση Μπάνιου Αθήνα | Filidis Group",
    metaDescription:
      "Ανακαίνιση μπάνιου στην Αθήνα από τη Filidis Group. Μετατρέπουμε το μπάνιο σας σε σύγχρονο χώρο χαλάρωσης.",
    heading: "Ανακαίνιση Μπάνιου",
    subtitle:
      "Λειτουργικό, καθαρό αισθητικά, έτοιμο για χρήση κάθε μέρα",
    heroImageAlt: "Μοντέρνο μπάνιο — ενδεικτική εικόνα ανακαίνισης",
    introTitle: "Μπάνιο που «δουλεύει» για εσάς",
    introParagraphs: [
      "Το μπάνιο είναι καθημερινός χώρος — πρέπει να είναι στεγνό, εύκολο στη συντήρηση και όμορφο. Αναλαμβάνουμε πλήρη ανακαίνιση μπάνιου σε διαμερίσματα, από την αποξήλωση έως την παράδοση.",
      "Συντονίζουμε υδραυλικά, στεγανώσεις, πλακάκια και τοποθέτηση ειδών ώστε το αποτέλεσμα να είναι λειτουργικό και να αντέχει στον χρόνο.",
    ],
    whyChoose: {
      title: "Γιατί να μας επιλέξετε",
      subtitle:
        "Εστιάζουμε στη σωστή εκτέλεση και στο ρεαλιστικό χρονοδιάγραμμα.",
      items: [
        {
          title: "Στεγάνωση & λεπτομέρεια",
          text: "Σωστές στρώσεις και στεγανώσεις πριν τα πλακάκια — βασική προϋπόθεση για μπάνιο χωρίς προβλήματα.",
        },
        {
          title: "Υλικά & διάταξη",
          text: "Επιλογή πλακιδίων, νιπτήρα, ντουζιέρας ή καμπίνας με γνώμονα τον χώρο και τη χρήση σας.",
        },
        {
          title: "Συντονισμός έργου",
          text: "Υδραυλικοί, πλακάς, ηλεκτρολόγοι σε κοινό χρονοδιάγραμμα — λιγότερη ταλαιπωρία για εσάς.",
        },
        {
          title: "Αποτέλεσμα που «δείχνεται»",
          text: "Παρακάτω θα βρείτε ενδεικτικά βίντεο από ολοκληρωμένα μπάνια σε διαμερίσματα που έχουμε αναλάβει.",
        },
      ],
    },
    videos: {
      title: "Αποτελέσματα από διαμερίσματα",
      subtitle:
        "Ενδεικτικά βίντεο από ανακαινίσεις μπάνιου σε διαμερίσματα — πατήστε αναπαραγωγή για να δείτε τον χώρο.",
      cardLabel: "Ανακαίνιση μπάνιου",
      note: "Διαμέρισμα",
      ariaTemplate: "Βίντεο ανακαίνισης μπάνιου — {title}",
      items: [
        { title: "Καμίνια" },
        { title: "Νίκαια" },
        { title: "Πειραιάς" },
        { title: "Πειραιάς II" },
      ],
    },
    cta: {
      eyebrow: "ΕΠΟΜΕΝΟ ΒΗΜΑ",
      text: "Ζητήστε επίσκεψη και εκτίμηση για το μπάνιό σας",
    },
  },
  airbnb: {
    metaTitle: "Ανακαίνιση Airbnb Αθήνα | Filidis Group",
    metaDescription:
      "Αυξήστε τα έσοδα του Airbnb σας με επαγγελματική ανακαίνιση. Η Filidis Group δημιουργεί χώρους υψηλής φιλοξενίας.",
    heading: "Ανακαίνιση Airbnb",
    subtitle:
      "Έτοιμο προς ενοικίαση — φωτογενές, ανθεκτικό, λειτουργικό",
    heroImageAlt: "Νίκαια Loft — σαλόνι και σκάλα",
    introTitle: "Ανακαίνιση για βραχυχρόνια μίσθωση",
    introParagraphs: [
      "Ένα διαμέρισμα για Airbnb πρέπει να εντυπωσιάζει στις φωτογραφίες και να αντέχει στη συχνή χρήση. Σχεδιάζουμε ανακαινίσεις με έμφαση στη λειτουργικότητα, την εύκολη συντήρηση και την ομοιόμορφη αισθητική σε όλους τους χώρους.",
      "Αναλαμβάνουμε ολική ή μερική αναβάθμιση — από την κουζίνα και το μπάνιο έως τα δάπεδα, τον φωτισμό και την επιπλοποίηση — με στόχο γρήγορη παράδοση και έτοιμο προς ενοικίαση αποτέλεσμα.",
    ],
    whyChoose: {
      title: "Γιατί να μας επιλέξετε",
      subtitle:
        "Εστιάζουμε στο αποτέλεσμα που φαίνεται online και αντέχει στην πράξη.",
      items: [
        {
          title: "Φωτογενής αισθητική",
          text: "Επιλογή χρωμάτων, φωτισμού και διακόσμησης που αναδεικνύουν τον χώρο στις φωτογραφίες και τις κριτικές.",
        },
        {
          title: "Ανθεκτικά υλικά",
          text: "Υλικά και φινιρίσματα που αντέχουν στη συχνή χρήση από επισκέπτες, χωρίς συνεχή συντήρηση.",
        },
        {
          title: "Γρήγορη παράδοση",
          text: "Οργανωμένο χρονοδιάγραμμα ώστε το ακίνητο να βγει στην αγορά το συντομότερο δυνατό.",
        },
        {
          title: "Ολοκληρωμένη λύση",
          text: "Συντονισμός όλων των ειδικοτήτων — ηλεκτρολογικά, υδραυλικά, πλακάκια, επιπλοποίηση — σε ένα ενιαίο έργο.",
        },
      ],
    },
    gallery: {
      title: "Ενδεικτικό έργο",
      subtitle: "Νίκαια, Loft 55τμ — ανακαίνιση έτοιμη για βραχυχρόνια μίσθωση",
      viewProject: "Δείτε το έργο",
      photos: [
        { alt: "Νίκαια Loft — σαλόνι και σκάλα" },
        { alt: "Νίκαια Loft — σκάλα με φωτισμό LED" },
        { alt: "Νίκαια Loft — χώρος σαλονιού" },
        { alt: "Νίκαια Loft — είσοδος και παράθυρο" },
        { alt: "Νίκαια Loft — μπάνιο" },
        { alt: "Νίκαια Loft — σκάλα και τηλεόραση" },
        { alt: "Νίκαια Loft — υπνοδωμάτιο μεζονέτας" },
        { alt: "Νίκαια Loft — κρεβάτι μεζονέτας" },
        { alt: "Νίκαια Loft — άποψη από τη μεζονέτα" },
      ],
    },
    cta: {
      eyebrow: "ΕΠΟΜΕΝΟ ΒΗΜΑ",
      text: "Συζητάμε το ακίνητό σας και τις απαιτήσεις της πλατφόρμας",
    },
  },
  xenodocheiou: {
    metaTitle: "Ανακαίνιση Ξενοδοχείου Αθήνα | Filidis Group",
    metaDescription:
      "Επαγγελματική ανακαίνιση ξενοδοχείου στην Αθήνα. Αναβαθμίστε το ξενοδοχείο σας με τη Filidis Group.",
    heading: "Ανακαίνιση Ξενοδοχείου",
    subtitle:
      "Αναβάθμιση τουριστικής μονάδας — άνεση, ποιότητα, συνέπεια",
    heroImageAlt: "Ξενοδοχειακός χώρος — ενδεικτική εικόνα ανακαίνισης",
    introTitle: "Ανακαίνιση τουριστικής μονάδας",
    introParagraphs: [
      "Η ανακαίνιση ξενοδοχείου απαιτεί συντονισμό μεγάλης κλίμακας, ενιαία αισθητική και υλικά που αντέχουν στη συνεχή χρήση. Αναλαμβάνουμε αναβάθμιση δωματίων, λόμπι, εστιατορίων και κοινόχρηστων χώρων με στόχο να διατηρηθεί η λειτουργία της μονάδας.",
      "Σχεδιάζουμε φάσεις εργασιών ώστε να ελαχιστοποιείται η διακοπή της φιλοξενίας, ενώ παράλληλα εξασφαλίζουμε σύγχρονες προδιαγραφές, άνεση επισκεπτών και εύκολη συντήρηση για το προσωπικό.",
    ],
    whyChoose: {
      title: "Γιατί να μας επιλέξετε",
      subtitle:
        "Εστιάζουμε στην ποιότητα εμπειρίας επισκεπτών και στη λειτουργικότητα της μονάδας.",
      items: [
        {
          title: "Μεγάλη κλίμακα",
          text: "Εμπειρία σε έργα πολλαπλών δωματίων και κοινόχρηστων χώρων με συντονισμένο χρονοδιάγραμμα.",
        },
        {
          title: "Ενιαία αισθητική",
          text: "Συνεπής σχεδιασμός σε όλους τους χώρους — από τα δωμάτια έως τις κοινόχρηστες περιοχές.",
        },
        {
          title: "Αντοχή & συντήρηση",
          text: "Επιλογή υλικών που αντέχουν στη συνεχή χρήση και διευκολύνουν την καθημερινή λειτουργία.",
        },
        {
          title: "Ελάχιστη διακοπή",
          text: "Οργάνωση εργασιών ανά φάση ώστε η μονάδα να παραμένει λειτουργική κατά τη διάρκεια της ανακαίνισης.",
        },
      ],
    },
    cta: {
      eyebrow: "ΕΠΟΜΕΝΟ ΒΗΜΑ",
      text: "Συζητάμε τις ανάγκες της μονάδας σας και το χρονοδιάγραμμα",
    },
  },
  epaggelmatikou: {
    metaTitle: "Ανακαίνιση Επαγγελματικού Χώρου Αθήνα | Filidis Group",
    metaDescription:
      "Ανακαίνιση γραφείων, καταστημάτων και επαγγελματικών χώρων στην Αθήνα. Filidis Group.",
    heading: "Ανακαίνιση Επαγγελματικού Χώρου",
    subtitle: "Κλινικές, γραφεία, καταστήματα — έτοιμα προς λειτουργία",
    heroImageAlt: "Επαγγελματικός χώρος — ενδεικτική εικόνα ανακαίνισης",
    introTitle: "Επαγγελματικοί χώροι που εντυπωσιάζουν",
    introParagraphs: [
      "Ο επαγγελματικός χώρος πρέπει να αντικατοπτρίζει την ταυτότητα της επιχείρησης και να λειτουργεί αποτελεσματικά για πελάτες και προσωπικό. Αναλαμβάνουμε ανακαίνιση κλινικών, γραφείων, καταστημάτων και άλλων επαγγελματικών χώρων.",
      "Σχεδιάζουμε με βάση τη ροή επισκεπτών, τις τεχνικές απαιτήσεις του κλάδου και τις προδιαγραφές ασφάλειας, συντονίζοντας όλες τις ειδικότητες για ένα αποτέλεσμα έτοιμο προς λειτουργία.",
    ],
    whyChoose: {
      title: "Γιατί να μας επιλέξετε",
      subtitle:
        "Εστιάζουμε στη λειτουργικότητα, τις προδιαγραφές και την ποιότητα εκτέλεσης.",
      items: [
        {
          title: "Εξειδίκευση χώρου",
          text: "Προσαρμογή σχεδιασμού στον τύπο επιχείρησης — κλινική, γραφείο, κατάστημα ή άλλος επαγγελματικός χώρος.",
        },
        {
          title: "Προδιαγραφές & κανονισμοί",
          text: "Συμμόρφωση με τεχνικές απαιτήσεις, προσβασιμότητα και κανονισμούς του αντίστοιχου κλάδου.",
        },
        {
          title: "Λειτουργική διαρρύθμιση",
          text: "Οργάνωση χώρων για αποτελεσματική ροή εργασίας, υποδοχή πελατών και καθημερινή λειτουργία.",
        },
        {
          title: "Ολοκληρωμένη εκτέλεση",
          text: "Από την αποξήλωση έως την παράδοση — ηλεκτρολογικά, υδραυλικά, δάπεδα, φωτισμός και φινιρίσματα.",
        },
      ],
    },
    clinicShowcase: {
      heading: "Ενδεικτικό έργο",
      description:
        "Κάτω Γλυφάδα · Οδοντιατρική κλινική 320 τ.μ. — ολική ανακαίνιση επαγγελματικού χώρου υγείας.",
    },
    cta: {
      eyebrow: "ΕΠΟΜΕΝΟ ΒΗΜΑ",
      text: "Συζητάμε τον επαγγελματικό χώρο σας και τις απαιτήσεις του",
    },
  },
};

const EN = {
  spitiou: {
    metaTitle: "Home Renovation Athens | Filidis Group",
    metaDescription:
      "Professional home renovation in Athens. Filidis Group undertakes full residential renovations with a quality guarantee.",
    heading: "Home Renovation",
    subtitle:
      "From concept to handover — complete upgrade of spaces & infrastructure",
    heroImageAlt: "Residential interior after renovation",
    intro:
      "We undertake complete apartment renovations: space flow planning, network replacements where required, finishes and coordination of all trades so you receive a home that is ready to live in.",
    project: {
      title: "Full apartment renovation — Káto Glyfáda",
      subtitle: "Representative project, 123 sq.m. — watch the build video.",
      specs: [
        { label: "Location", value: "Athens, Káto Glyfáda" },
        { label: "Project type", value: "Residential renovation" },
        { label: "Area", value: "123 sq.m." },
        { label: "Property type", value: "Apartment" },
        { label: "Floor", value: "2nd" },
        { label: "Year of construction", value: "2006" },
      ],
      paragraphs: [
        "In the heart of Glyfada, fully renovated with luxury materials and a contemporary aesthetic. The property features three spacious bedrooms, two beautifully appointed bathrooms, and a striking large living room offering comfort and an ideal space for entertaining.",
        "Large balcony doors flood the rooms with natural light, while the generous balconies provide the perfect spot for relaxation. The renovation was carried out with meticulous attention to detail, combining functionality and premium aesthetics.",
        "A property that combines luxury, comfort and a prime location, close to shops, the sea and all modern amenities.",
      ],
    },
    video: {
      title: "Project video",
      subtitle: "A walkthrough of the completed renovation — Glyfada, 123 sq.m.",
      ariaLabel: "Video of full apartment renovation in Káto Glyfáda",
    },
    cta: {
      eyebrow: "NEXT STEP",
      text: "Let's discuss your apartment and your needs",
    },
  },
  kouzinas: {
    metaTitle: "Kitchen Renovation Athens | Filidis Group",
    metaDescription:
      "Contemporary kitchen renovation in Athens. Filidis Group designs and builds kitchens combining high aesthetics and functionality.",
    heading: "Kitchen Renovation",
    subtitle: "The heart of your home, renewed",
    heroImageAlt: "Modern kitchen — representative renovation image",
    introParagraphs: [
      "The kitchen is where daily home life revolves. A good renovation combines ergonomics, durable materials and an aesthetic that suits you.",
      "We design and deliver end-to-end solutions — from first idea to handover — with a clear schedule and a transparent view of the outcome.",
    ],
    whyChoose: {
      title: "Why choose us",
      subtitle: "Concise, with clear criteria — without empty promises.",
      items: [
        {
          title: "Experience",
          text: "Years of hands-on practice in residential and kitchen renovations, with organised scheduling.",
        },
        {
          title: "Reliability",
          text: "Consistent communication and tradesmen coordination so the project moves forward without unnecessary delays.",
        },
        {
          title: "Quality",
          text: "Careful material selection and precise installation for a result that stands up to daily use.",
        },
        {
          title: "Value",
          text: "Solutions tailored to your budget, with a clear priority on the functionality of the space.",
        },
      ],
    },
    videos: {
      title: "Kitchen renovation projects",
      subtitle:
        "Representative areas from completed renovations. Press play to see the space in action.",
      cardLabel: "Kitchen renovation",
      ariaTemplate: "Kitchen renovation video — {title}",
      items: [
        { title: "Moschato" },
        { title: "Nikaia" },
        { title: "Piraeus I" },
        { title: "Piraeus II" },
      ],
    },
    cta: {
      eyebrow: "NEXT STEP",
      text: "Would you like a quote or an on-site appointment?",
    },
  },
  mpaniou: {
    metaTitle: "Bathroom Renovation Athens | Filidis Group",
    metaDescription:
      "Bathroom renovation in Athens by Filidis Group. We transform your bathroom into a contemporary space for relaxation.",
    heading: "Bathroom Renovation",
    subtitle: "Functional, clean aesthetics, ready for daily use",
    heroImageAlt: "Modern bathroom — representative renovation image",
    introTitle: "A bathroom that works for you",
    introParagraphs: [
      "The bathroom is an everyday space — it must be dry, easy to maintain and beautiful. We undertake complete bathroom renovations in apartments, from demolition to handover.",
      "We coordinate plumbing, waterproofing, tiling and fixture installation so the result is functional and built to last.",
    ],
    whyChoose: {
      title: "Why choose us",
      subtitle: "We focus on correct execution and a realistic timeline.",
      items: [
        {
          title: "Waterproofing & detail",
          text: "Proper membrane layers and waterproofing before tiling — the essential prerequisite for a trouble-free bathroom.",
        },
        {
          title: "Materials & layout",
          text: "Selection of tiles, basin, shower or enclosure guided by the space and how you use it.",
        },
        {
          title: "Project coordination",
          text: "Plumbers, tilers and electricians on a shared schedule — less hassle for you.",
        },
        {
          title: "Results worth showing",
          text: "Below you will find representative videos of completed bathrooms in apartments we have undertaken.",
        },
      ],
    },
    videos: {
      title: "Results from apartments",
      subtitle:
        "Representative videos of bathroom renovations in apartments — press play to see the space.",
      cardLabel: "Bathroom renovation",
      note: "Apartment",
      ariaTemplate: "Bathroom renovation video — {title}",
      items: [
        { title: "Kaminia" },
        { title: "Nikaia" },
        { title: "Piraeus" },
        { title: "Piraeus II" },
      ],
    },
    cta: {
      eyebrow: "NEXT STEP",
      text: "Request a visit and assessment for your bathroom",
    },
  },
  airbnb: {
    metaTitle: "Airbnb Renovation Athens | Filidis Group",
    metaDescription:
      "Increase your Airbnb revenue with a professional renovation. Filidis Group creates high-standard hospitality spaces.",
    heading: "Airbnb Renovation",
    subtitle: "Ready to rent — photogenic, durable, functional",
    heroImageAlt: "Nikaia Loft — living room and staircase",
    introTitle: "Renovation for short-term rental",
    introParagraphs: [
      "An Airbnb apartment must impress in photographs and withstand frequent use. We design renovations with an emphasis on functionality, easy maintenance and a consistent aesthetic throughout all spaces.",
      "We handle full or partial upgrades — from kitchen and bathroom to flooring, lighting and furnishings — aiming for fast delivery and a rental-ready result.",
    ],
    whyChoose: {
      title: "Why choose us",
      subtitle:
        "We focus on the result that looks great online and holds up in practice.",
      items: [
        {
          title: "Photogenic aesthetics",
          text: "Choice of colours, lighting and décor that showcase the space in photos and reviews.",
        },
        {
          title: "Durable materials",
          text: "Materials and finishes that withstand frequent use by guests, without constant maintenance.",
        },
        {
          title: "Fast delivery",
          text: "Organised schedule so the property reaches the market as quickly as possible.",
        },
        {
          title: "Turnkey solution",
          text: "Coordination of all trades — electrical, plumbing, tiling, furnishing — in one unified project.",
        },
      ],
    },
    gallery: {
      title: "Representative project",
      subtitle: "Nikaia, Loft 55 sq.m. — renovation ready for short-term rental",
      viewProject: "View the project",
      photos: [
        { alt: "Nikaia Loft — living room and staircase" },
        { alt: "Nikaia Loft — staircase with LED lighting" },
        { alt: "Nikaia Loft — living area" },
        { alt: "Nikaia Loft — entrance and window" },
        { alt: "Nikaia Loft — bathroom" },
        { alt: "Nikaia Loft — staircase and TV" },
        { alt: "Nikaia Loft — mezzanine bedroom" },
        { alt: "Nikaia Loft — mezzanine bed" },
        { alt: "Nikaia Loft — view from the mezzanine" },
      ],
    },
    cta: {
      eyebrow: "NEXT STEP",
      text: "Let's discuss your property and the platform requirements",
    },
  },
  xenodocheiou: {
    metaTitle: "Hotel Renovation Athens | Filidis Group",
    metaDescription:
      "Professional hotel renovation in Athens. Upgrade your hotel with Filidis Group.",
    heading: "Hotel Renovation",
    subtitle: "Tourist accommodation upgrade — comfort, quality, consistency",
    heroImageAlt: "Hotel space — representative renovation image",
    introTitle: "Tourist accommodation renovation",
    introParagraphs: [
      "Hotel renovation requires large-scale coordination, a unified aesthetic and materials that withstand continuous use. We undertake upgrades of guest rooms, lobbies, restaurants and common areas with the aim of maintaining the property's operation.",
      "We plan work phases to minimise interruption to guest services, while ensuring modern standards, guest comfort and easy maintenance for staff.",
    ],
    whyChoose: {
      title: "Why choose us",
      subtitle:
        "We focus on the quality of the guest experience and the operational efficiency of the property.",
      items: [
        {
          title: "Large scale",
          text: "Experience in multi-room and common-area projects with coordinated scheduling.",
        },
        {
          title: "Unified aesthetic",
          text: "Consistent design throughout all spaces — from guest rooms to common areas.",
        },
        {
          title: "Durability & maintenance",
          text: "Material selection that withstands continuous use and supports smooth daily operations.",
        },
        {
          title: "Minimal disruption",
          text: "Phase-by-phase work organisation so the property remains operational during renovation.",
        },
      ],
    },
    cta: {
      eyebrow: "NEXT STEP",
      text: "Let's discuss your property's needs and timeline",
    },
  },
  epaggelmatikou: {
    metaTitle: "Commercial Space Renovation Athens | Filidis Group",
    metaDescription:
      "Renovation of offices, retail units and commercial spaces in Athens. Filidis Group.",
    heading: "Commercial Space Renovation",
    subtitle: "Clinics, offices, retail — ready to operate",
    heroImageAlt: "Commercial space — representative renovation image",
    introTitle: "Commercial spaces that impress",
    introParagraphs: [
      "A commercial space must reflect the identity of the business and function effectively for both clients and staff. We undertake renovations of clinics, offices, retail units and other commercial premises.",
      "We design around visitor flow, the sector's technical requirements and safety specifications, coordinating all trades for a result that is ready to operate.",
    ],
    whyChoose: {
      title: "Why choose us",
      subtitle: "We focus on functionality, compliance and execution quality.",
      items: [
        {
          title: "Space specialisation",
          text: "Design tailored to the business type — clinic, office, retail unit or any other commercial space.",
        },
        {
          title: "Specifications & regulations",
          text: "Compliance with technical requirements, accessibility standards and sector-specific regulations.",
        },
        {
          title: "Functional layout",
          text: "Space organisation for efficient workflow, client reception and day-to-day operations.",
        },
        {
          title: "Complete execution",
          text: "From strip-out to handover — electrical, plumbing, flooring, lighting and finishes.",
        },
      ],
    },
    clinicShowcase: {
      heading: "Representative project",
      description:
        "Káto Glyfáda · Dental clinic 320 sq.m. — complete renovation of a healthcare commercial space.",
    },
    cta: {
      eyebrow: "NEXT STEP",
      text: "Let's discuss your commercial space and its requirements",
    },
  },
};

const RU = {
  spitiou: {
    metaTitle: "Ремонт квартиры в Афинах | Filidis Group",
    metaDescription:
      "Профессиональный ремонт квартиры в Афинах. Filidis Group выполняет полный ремонт жилых объектов с гарантией качества.",
    heading: "Ремонт квартиры",
    subtitle: "От идеи до сдачи — полное обновление помещений и коммуникаций",
    heroImageAlt: "Интерьер квартиры после ремонта",
    intro:
      "Мы берёмся за комплексный ремонт квартир: планировка потоков пространства, замена коммуникаций при необходимости, отделка и координация всех специалистов, чтобы вы получили дом, готовый к заселению.",
    project: {
      title: "Полный ремонт квартиры — Като-Глифада",
      subtitle: "Показательный проект 123 м² — смотрите видео о ходе работ.",
      specs: [
        { label: "Район", value: "Афины, Като-Глифада" },
        { label: "Тип проекта", value: "Ремонт жилья" },
        { label: "Площадь", value: "123 м²" },
        { label: "Тип объекта", value: "Квартира" },
        { label: "Этаж", value: "2-й" },
        { label: "Год постройки", value: "2006" },
      ],
      paragraphs: [
        "В самом сердце Глифады — полностью отремонтированная квартира с роскошными материалами и современной эстетикой. В ней три просторные спальни, две стильные ванные комнаты и впечатляющая большая гостиная, создающая уют и идеальное пространство для гостей.",
        "Большие балконные двери наполняют помещение обильным естественным светом, а просторные балконы — идеальное место для отдыха. Ремонт выполнен с вниманием к каждой детали, сочетая функциональность и высокую эстетику.",
        "Объект, сочетающий роскошь, комфорт и привилегированное расположение — рядом с магазинами, морем и всей современной инфраструктурой.",
      ],
    },
    video: {
      title: "Видео об объекте",
      subtitle: "Обзор результата ремонта — Глифада, 123 м².",
      ariaLabel: "Видео полного ремонта квартиры в Като-Глифада",
    },
    cta: {
      eyebrow: "СЛЕДУЮЩИЙ ШАГ",
      text: "Обсудим вашу квартиру и ваши потребности",
    },
  },
  kouzinas: {
    metaTitle: "Ремонт кухни в Афинах | Filidis Group",
    metaDescription:
      "Современный ремонт кухни в Афинах. Filidis Group проектирует и строит кухни с высокой эстетикой и функциональностью.",
    heading: "Ремонт кухни",
    subtitle: "Сердце вашего дома — обновлённое",
    heroImageAlt: "Современная кухня — показательное фото ремонта",
    introParagraphs: [
      "Кухня — место, вокруг которого вращается повседневная жизнь дома. Хороший ремонт сочетает эргономику, долговечные материалы и эстетику, которая подходит именно вам.",
      "Мы разрабатываем и реализуем комплексные решения — от первой идеи до сдачи — с чётким графиком и ясным представлением о результате.",
    ],
    whyChoose: {
      title: "Почему выбирают нас",
      subtitle: "Кратко, с чёткими критериями — без пустых обещаний.",
      items: [
        {
          title: "Опыт",
          text: "Многолетняя практика в ремонте жилья и кухонь с организованным графиком работ.",
        },
        {
          title: "Надёжность",
          text: "Постоянная коммуникация и координация мастеров, чтобы проект продвигался без лишних задержек.",
        },
        {
          title: "Качество",
          text: "Тщательный выбор материалов и точный монтаж для результата, который выдерживает ежедневное использование.",
        },
        {
          title: "Ценность",
          text: "Решения, адаптированные под ваш бюджет, с чётким приоритетом на функциональность пространства.",
        },
      ],
    },
    videos: {
      title: "Проекты ремонта кухонь",
      subtitle:
        "Показательные районы из реализованных ремонтов. Нажмите воспроизведение, чтобы увидеть пространство в действии.",
      cardLabel: "Ремонт кухни",
      ariaTemplate: "Видео ремонта кухни — {title}",
      items: [
        { title: "Москато" },
        { title: "Никея" },
        { title: "Пирей I" },
        { title: "Пирей II" },
      ],
    },
    cta: {
      eyebrow: "СЛЕДУЮЩИЙ ШАГ",
      text: "Хотите получить предложение или встречу на объекте?",
    },
  },
  mpaniou: {
    metaTitle: "Ремонт ванной в Афинах | Filidis Group",
    metaDescription:
      "Ремонт ванной комнаты в Афинах от Filidis Group. Превращаем вашу ванную в современное пространство для отдыха.",
    heading: "Ремонт ванной",
    subtitle: "Функциональная, эстетически чистая, готова к ежедневному использованию",
    heroImageAlt: "Современная ванная — показательное фото ремонта",
    introTitle: "Ванная, которая работает на вас",
    introParagraphs: [
      "Ванная — ежедневное пространство: оно должно быть сухим, простым в уходе и красивым. Мы выполняем полный ремонт ванных комнат в квартирах, от демонтажа до сдачи.",
      "Мы координируем сантехнику, гидроизоляцию, укладку плитки и установку оборудования, чтобы результат был функциональным и долговечным.",
    ],
    whyChoose: {
      title: "Почему выбирают нас",
      subtitle: "Мы сосредоточены на правильном исполнении и реалистичных сроках.",
      items: [
        {
          title: "Гидроизоляция и детали",
          text: "Правильные слои и гидроизоляция до укладки плитки — обязательное условие для ванной без проблем.",
        },
        {
          title: "Материалы и планировка",
          text: "Выбор плитки, раковины, душа или кабины с учётом вашего пространства и способа использования.",
        },
        {
          title: "Координация проекта",
          text: "Сантехники, плиточники, электрики — по единому графику. Меньше хлопот для вас.",
        },
        {
          title: "Результат, достойный показа",
          text: "Ниже вы найдёте показательные видео готовых ванных комнат в квартирах, которые мы отремонтировали.",
        },
      ],
    },
    videos: {
      title: "Результаты в квартирах",
      subtitle:
        "Показательные видео ремонта ванных в квартирах — нажмите воспроизведение, чтобы увидеть пространство.",
      cardLabel: "Ремонт ванной",
      note: "Квартира",
      ariaTemplate: "Видео ремонта ванной — {title}",
      items: [
        { title: "Каминья" },
        { title: "Никея" },
        { title: "Пирей" },
        { title: "Пирей II" },
      ],
    },
    cta: {
      eyebrow: "СЛЕДУЮЩИЙ ШАГ",
      text: "Запросите визит и оценку для вашей ванной",
    },
  },
  airbnb: {
    metaTitle: "Ремонт под Airbnb в Афинах | Filidis Group",
    metaDescription:
      "Увеличьте доход от Airbnb с помощью профессионального ремонта. Filidis Group создаёт пространства высокого уровня гостеприимства.",
    heading: "Ремонт под Airbnb",
    subtitle: "Готово к сдаче — фотогеничное, долговечное, функциональное",
    heroImageAlt: "Лофт в Никее — гостиная и лестница",
    introTitle: "Ремонт для краткосрочной аренды",
    introParagraphs: [
      "Квартира для Airbnb должна впечатлять на фотографиях и выдерживать частое использование. Мы проектируем ремонты с акцентом на функциональность, простоту обслуживания и единую эстетику во всех помещениях.",
      "Мы берёмся за полное или частичное обновление — от кухни и ванной до полов, освещения и меблировки — с целью быстрой сдачи и результата, готового к аренде.",
    ],
    whyChoose: {
      title: "Почему выбирают нас",
      subtitle:
        "Мы сосредоточены на результате, который выглядит отлично онлайн и держится на практике.",
      items: [
        {
          title: "Фотогеничная эстетика",
          text: "Выбор цветов, освещения и декора, которые выгодно представляют пространство на фото и в отзывах.",
        },
        {
          title: "Долговечные материалы",
          text: "Материалы и отделка, выдерживающие частое использование гостями без постоянного обслуживания.",
        },
        {
          title: "Быстрая сдача",
          text: "Организованный график, чтобы объект вышел на рынок как можно скорее.",
        },
        {
          title: "Комплексное решение",
          text: "Координация всех специалистов — электрика, сантехника, плитка, меблировка — в одном едином проекте.",
        },
      ],
    },
    gallery: {
      title: "Показательный проект",
      subtitle: "Никея, Лофт 55 м² — ремонт, готовый для краткосрочной аренды",
      viewProject: "Смотреть проект",
      photos: [
        { alt: "Лофт в Никее — гостиная и лестница" },
        { alt: "Лофт в Никее — лестница с LED-подсветкой" },
        { alt: "Лофт в Никее — зона гостиной" },
        { alt: "Лофт в Никее — вход и окно" },
        { alt: "Лофт в Никее — ванная комната" },
        { alt: "Лофт в Никее — лестница и телевизор" },
        { alt: "Лофт в Никее — спальня на антресоли" },
        { alt: "Лофт в Никее — кровать на антресоли" },
        { alt: "Лофт в Никее — вид с антресоли" },
      ],
    },
    cta: {
      eyebrow: "СЛЕДУЮЩИЙ ШАГ",
      text: "Обсудим ваш объект и требования платформы",
    },
  },
  xenodocheiou: {
    metaTitle: "Ремонт отеля в Афинах | Filidis Group",
    metaDescription:
      "Профессиональный ремонт отеля в Афинах. Модернизируйте ваш отель с Filidis Group.",
    heading: "Ремонт отеля",
    subtitle:
      "Модернизация туристического объекта — комфорт, качество, последовательность",
    heroImageAlt: "Пространство отеля — показательное фото ремонта",
    introTitle: "Ремонт туристического объекта",
    introParagraphs: [
      "Ремонт отеля требует крупномасштабной координации, единой эстетики и материалов, выдерживающих постоянное использование. Мы берёмся за модернизацию номеров, лобби, ресторанов и общественных зон с целью сохранения работы объекта.",
      "Мы планируем этапы работ, чтобы минимизировать перебои в обслуживании гостей, одновременно обеспечивая современные стандарты, комфорт гостей и удобство обслуживания для персонала.",
    ],
    whyChoose: {
      title: "Почему выбирают нас",
      subtitle:
        "Мы сосредоточены на качестве гостевого опыта и операционной эффективности объекта.",
      items: [
        {
          title: "Крупный масштаб",
          text: "Опыт в проектах с несколькими номерами и общественными зонами с координированным графиком.",
        },
        {
          title: "Единая эстетика",
          text: "Последовательный дизайн во всех помещениях — от номеров до общественных зон.",
        },
        {
          title: "Долговечность и обслуживание",
          text: "Выбор материалов, выдерживающих постоянное использование и облегчающих повседневную эксплуатацию.",
        },
        {
          title: "Минимальные перебои",
          text: "Поэтапная организация работ, чтобы объект оставался работоспособным во время ремонта.",
        },
      ],
    },
    cta: {
      eyebrow: "СЛЕДУЮЩИЙ ШАГ",
      text: "Обсудим потребности вашего объекта и график работ",
    },
  },
  epaggelmatikou: {
    metaTitle: "Ремонт коммерческого помещения в Афинах | Filidis Group",
    metaDescription:
      "Ремонт офисов, магазинов и коммерческих помещений в Афинах. Filidis Group.",
    heading: "Ремонт коммерческого помещения",
    subtitle: "Клиники, офисы, магазины — готовы к работе",
    heroImageAlt: "Коммерческое помещение — показательное фото ремонта",
    introTitle: "Коммерческие пространства, которые впечатляют",
    introParagraphs: [
      "Коммерческое помещение должно отражать идентичность бизнеса и эффективно функционировать для клиентов и персонала. Мы выполняем ремонт клиник, офисов, магазинов и других коммерческих объектов.",
      "Мы проектируем с учётом потоков посетителей, технических требований отрасли и норм безопасности, координируя все специальности для получения результата, готового к эксплуатации.",
    ],
    whyChoose: {
      title: "Почему выбирают нас",
      subtitle:
        "Мы сосредоточены на функциональности, соответствии нормам и качестве исполнения.",
      items: [
        {
          title: "Специализация по типу",
          text: "Дизайн, адаптированный под тип бизнеса — клиника, офис, магазин или другое коммерческое пространство.",
        },
        {
          title: "Нормы и регламенты",
          text: "Соответствие техническим требованиям, стандартам доступности и отраслевым нормам.",
        },
        {
          title: "Функциональная планировка",
          text: "Организация пространства для эффективного рабочего процесса, приёма клиентов и ежедневной работы.",
        },
        {
          title: "Комплексное исполнение",
          text: "От демонтажа до сдачи — электрика, сантехника, полы, освещение и отделка.",
        },
      ],
    },
    clinicShowcase: {
      heading: "Показательный проект",
      description:
        "Като-Глифада · Стоматологическая клиника 320 м² — полный ремонт медицинского коммерческого помещения.",
    },
    cta: {
      eyebrow: "СЛЕДУЮЩИЙ ШАГ",
      text: "Обсудим ваше коммерческое помещение и его требования",
    },
  },
};

function updateFile(locale, newSection) {
  const path = resolve(DIR, `${locale}.json`);
  const data = JSON.parse(readFileSync(path, "utf8"));
  data.anakainiseis = newSection;
  writeFileSync(path, JSON.stringify(data, null, 2) + "\n", "utf8");
  console.log(`✓ Updated ${locale}.json`);
}

updateFile("el", EL);
updateFile("en", EN);
updateFile("ru", RU);
console.log("All done.");
