/**
 * Batch-3 i18n merge: adds full narrative/gallery/spec keys to projects.* in el/en/ru
 * Run: node scripts/merge-projects-i18n.mjs
 */
import { readFileSync, writeFileSync } from "fs";
import { resolve } from "path";

const ROOT = resolve(import.meta.dirname, "..");

function load(locale) {
  return JSON.parse(readFileSync(resolve(ROOT, `messages/${locale}.json`), "utf8"));
}
function save(locale, data) {
  writeFileSync(
    resolve(ROOT, `messages/${locale}.json`),
    JSON.stringify(data, null, 2) + "\n",
    "utf8"
  );
}

// ─────────────────────────────────────────────────────────────
// NEW KEYS – keyed by [locale][projectKey]
// ─────────────────────────────────────────────────────────────
const NEW = {
  el: {
    kamina: {
      metaTitle: "Ολική ανακαίνιση διαμερίσματος — Πειραιάς, Καμίνια (50 τ.μ.) | Filidis Group",
      metaDescription:
        "Ολική ανακαίνιση διαμερίσματος 50 τ.μ. στα Καμίνια Πειραιά: κουζίνα ενιαίας διάταξης με σαλόνι, πολυτελή διακόσμηση, υπνοδωμάτιο και μπάνιο. Φωτογραφικό υλικό έργου.",
      title: "Πειραιάς Καμίνια – Θήρας 50τ.μ.",
      area: "50 τ.μ.",
      heading: "Ολική ανακαίνιση διαμερίσματος — 50 τ.μ.",
      subtitle: "Πειραιάς, Καμίνια, Θήρας · Ανακαίνιση κατοικίας",
      heroImageAlt: "Πειραιάς, Καμίνια, Θήρας — διαμέρισμα 50 τ.μ., κεντρική άποψη κουζίνας",
      specAreaValue: "Πειραιάς, Καμίνια",
      specProjectValue: "Ανακαίνιση κατοικίας",
      specSizeValue: "50 m²",
      specPropertyTypeValue: "Διαμέρισμα",
      specFloorValue: "2ος",
      specYearBuiltValue: "1975",
      paragraphs: [
        "Στην περιοχή των Καμινίων, ένα εξαιρετικό διαμέρισμα 50 τ.μ. στον 2ο όροφο, το οποίο έχει υποστεί ολική ανακαίνιση με έμφαση στην πολυτέλεια, την αισθητική και τη λειτουργικότητα. Το ακίνητο, κατασκευής 1975, συνδυάζει σύγχρονο design με υψηλής ποιότητας υλικά, δημιουργώντας έναν ιδιαίτερα κομψό χώρο διαβίωσης.",
        "Η καρδιά του σπιτιού είναι η εντυπωσιακή κουζίνα ενιαίας διάταξης με το σαλόνι, η οποία διαθέτει καλαίσθητη νησίδα που λειτουργεί τόσο ως χώρος προετοιμασίας όσο και ως σημείο συγκέντρωσης για γεύματα και φιλοξενία. Τα πολυτελή έπιπλα, σε συνδυασμό με τις προσεγμένες λεπτομέρειες και τον ατμοσφαιρικό φωτισμό, προσδίδουν μια αίσθηση υψηλής αισθητικής και άνεσης.",
        "Το διαμέρισμα περιλαμβάνει ένα άνετο υπνοδωμάτιο, ιδανικό για ξεκούραση, καθώς και ένα πανέμορφο μπάνιο με σύγχρονο σχεδιασμό και ποιοτικά υλικά που αποπνέουν κομψότητα και πολυτέλεια.",
        "Η συνολική ανακαίνιση έχει πραγματοποιηθεί με ιδιαίτερη φροντίδα, καθιστώντας το ακίνητο έτοιμο προς κατοίκηση χωρίς καμία επιπλέον ανάγκη. Αποτελεί ιδανική επιλογή για ιδιοκατοίκηση, αλλά και για επενδυτική εκμετάλλευση, χάρη στην προνομιακή του τοποθεσία κοντά σε αγορά, συγκοινωνίες και όλες τις απαραίτητες παροχές.",
        "Ένα μοναδικό ακίνητο που συνδυάζει σύγχρονη αισθητική, λειτουργικότητα και πολυτέλεια σε μια από τις πιο ζωντανές περιοχές του Πειραιά.",
      ],
      galleryAlts: [
        "Πειραιάς, Καμίνια, Θήρας — διαμέρισμα 50 τ.μ., κεντρική φωτογραφία έργου",
        "Πειραιάς, Καμίνια, Θήρας — διαμέρισμα 50 τ.μ., φωτογραφία 1",
        "Πειραιάς, Καμίνια, Θήρας — διαμέρισμα 50 τ.μ., φωτογραφία 2",
        "Πειραιάς, Καμίνια, Θήρας — διαμέρισμα 50 τ.μ., φωτογραφία 3",
        "Πειραιάς, Καμίνια, Θήρας — διαμέρισμα 50 τ.μ., φωτογραφία 4",
        "Πειραιάς, Καμίνια, Θήρας — διαμέρισμα 50 τ.μ., φωτογραφία 5",
        "Πειραιάς, Καμίνια, Θήρας — διαμέρισμα 50 τ.μ., φωτογραφία 6",
        "Πειραιάς, Καμίνια, Θήρας — διαμέρισμα 50 τ.μ., φωτογραφία 7",
        "Πειραιάς, Καμίνια, Θήρας — διαμέρισμα 50 τ.μ., φωτογραφία 8",
        "Πειραιάς, Καμίνια, Θήρας — διαμέρισμα 50 τ.μ., φωτογραφία 9",
        "Πειραιάς, Καμίνια, Θήρας — διαμέρισμα 50 τ.μ., φωτογραφία 10",
      ],
      mapIframeTitle: "Πειραιάς, Καμίνια, Θήρας - περιοχή έργου",
    },

    androutsou: {
      heading: "Ολική ανακαίνιση διαμερίσματος — 72 τ.μ.",
      subtitle: "Πειραιάς, Πασαλιμάνι, Οδυσσέα Ανδρούτσου · Μετατροπή καταστήματος σε κατοικία",
      heroImageAlt:
        "Πειραιάς, Πασαλιμάνι, Οδυσσέα Ανδρούτσου — διαμέρισμα 72 τ.μ., κεντρική άποψη έργου",
      specAreaValue: "Πειραιάς, Πασαλιμάνι",
      specProjectValue: "Μετατροπή καταστήματος σε κατοικία",
      specSizeValue: "72 m²",
      specHousingTypeValue: "Διαμέρισμα",
      specFloorValue: "Ισόγειο",
      specYearBuiltValue: "1975",
      paragraphs: [
        "Στην ιδιαίτερα προνομιακή περιοχή του Πειραιά στο Πασαλιμάνι, διατίθεται ισόγειο διαμέρισμα 72 τ.μ., αποτέλεσμα ολικής ανακαίνισης και επιτυχημένης μετατροπής πρώην καταστήματος σε σύγχρονη κατοικία.",
        "Το ακίνητο, κατασκευής 1975, έχει αναδιαμορφωθεί πλήρως με έμφαση στη λειτουργικότητα και τη μοντέρνα αισθητική. Διαθέτει μία εντυπωσιακά μεγάλη σαλονοκουζίνα ενιαίας διάταξης, ιδανική για καθημερινή ζωή και φιλοξενία, ένα εξαιρετικά ευρύχωρο υπνοδωμάτιο που προσφέρει άνεση και ηρεμία, καθώς και έναν ξεχωριστό μεγάλο χώρο γραφείου, ιδανικό για εργασία από το σπίτι ή πολλαπλές χρήσεις.",
        "Η ανακαίνιση αναδεικνύει τον χώρο με σύγχρονες γραμμές και ποιοτικά υλικά, δημιουργώντας μία κατοικία που συνδυάζει άνεση και στυλ σε ένα από τα πιο ζωντανά σημεία του Πειραιά, σε κοντινή απόσταση από τη θάλασσα, την αγορά και τις συγκοινωνίες.",
      ],
      galleryAlts: [
        "Πειραιάς, Πασαλιμάνι, Οδυσσέα Ανδρούτσου — διαμέρισμα 72 τ.μ., κεντρική φωτογραφία έργου",
        "Πειραιάς, Πασαλιμάνι — διαμέρισμα 72 τ.μ., φωτογραφία 1",
        "Πειραιάς, Πασαλιμάνι — διαμέρισμα 72 τ.μ., φωτογραφία 2",
        "Πειραιάς, Πασαλιμάνι — διαμέρισμα 72 τ.μ., φωτογραφία 3",
        "Πειραιάς, Πασαλιμάνι — διαμέρισμα 72 τ.μ., φωτογραφία 4",
        "Πειραιάς, Πασαλιμάνι — διαμέρισμα 72 τ.μ., φωτογραφία 5",
        "Πειραιάς, Πασαλιμάνι — διαμέρισμα 72 τ.μ., φωτογραφία 6",
        "Πειραιάς, Πασαλιμάνι — διαμέρισμα 72 τ.μ., φωτογραφία 7",
        "Πειραιάς, Πασαλιμάνι — διαμέρισμα 72 τ.μ., φωτογραφία 8",
        "Πειραιάς, Πασαλιμάνι — διαμέρισμα 72 τ.μ., φωτογραφία 9",
        "Πειραιάς, Πασαλιμάνι — διαμέρισμα 72 τ.μ., φωτογραφία 10",
        "Πειραιάς, Πασαλιμάνι — διαμέρισμα 72 τ.μ., φωτογραφία 11",
        "Πειραιάς, Πασαλιμάνι — διαμέρισμα 72 τ.μ., φωτογραφία 12",
        "Πειραιάς, Πασαλιμάνι — διαμέρισμα 72 τ.μ., φωτογραφία 13",
        "Πειραιάς, Πασαλιμάνι — διαμέρισμα 72 τ.μ., φωτογραφία 14",
        "Πειραιάς, Πασαλιμάνι — διαμέρισμα 72 τ.μ., φωτογραφία 15",
        "Πειραιάς, Πασαλιμάνι — διαμέρισμα 72 τ.μ., φωτογραφία 16",
      ],
      mapIframeTitle: "Πειραιάς, Πασαλιμάνι - περιοχή έργου",
    },

    akadimia: {
      heading: "Ολική ανακαίνιση κτιρίου — 1.200 τ.μ.",
      subtitle: "Αθήνα, Ακαδημία Πλάτωνος · Μετατροπή βιοτεχνικού χώρου σε διαμερίσματα",
      heroImageAlt: "Ολική ανακαίνιση κτιρίου στην Ακαδημία Πλάτωνος - κεντρική άποψη έργου",
      specAreaValue: "Αθήνα, Ακαδημία Πλάτωνος",
      specProjectValue: "Μετατροπή βιοτεχνικού χώρου σε διαμερίσματα",
      specSizeValue: "1.200 m²",
      specHousingTypeValue: "Διαμερίσματα",
      specFloorsValue: "Υπόγειο πάρκινγκ, Ισόγειο, 1ος, 2ος, 3ος, 4ος, 5ος",
      specYearBuiltValue: "1990",
      paragraphs: [
        "Στην ανερχόμενη περιοχή της Ακαδημίας Πλάτωνος, παρουσιάζεται ένα φιλόδοξο έργο ολικής ανακαίνισης κτιρίου συνολικής επιφάνειας 1.200 τ.μ., το οποίο βρίσκεται σε φάση πλήρους ανακατασκευής.",
        "Πρόκειται για μετατροπή πρώην βιοτεχνικού χώρου (κατασκευής 1990) σε ένα σύγχρονο συγκρότημα κατοικιών, που θα αποτελείται από συνολικά 9 αυτόνομα διαμερίσματα, κατανεμημένα από το ισόγειο έως τον 5ο όροφο, με επιπλέον υπόγειο χώρο στάθμευσης.",
        "Το έργο έχει σχεδιαστεί με γνώμονα τη σύγχρονη αρχιτεκτονική και τη λειτουργικότητα. Κάθε διαμέρισμα θα διαθέτει τη δική του θέση στάθμευσης (συνολικά 9 θέσεις), στοιχείο ιδιαίτερα σημαντικό για την περιοχή. Η πλήρης ανακαίνιση περιλαμβάνει εκσυγχρονισμό όλων των υποδομών και δημιουργία κατοικιών υψηλών προδιαγραφών, καθιστώντας το project ιδανική επιλογή για επενδυτές αλλά και για ιδιοκατοίκηση.",
      ],
      galleryAlts: [
        "Ακαδημία Πλάτωνος, ολική ανακαίνιση κτιρίου 1.200 τ.μ. — κεντρική φωτογραφία",
        "Ακαδημία Πλάτωνος — φωτογραφία έργου 1",
        "Ακαδημία Πλάτωνος — φωτογραφία έργου 2",
        "Ακαδημία Πλάτωνος — φωτογραφία έργου 3",
        "Ακαδημία Πλάτωνος — φωτογραφία έργου 4",
        "Ακαδημία Πλάτωνος — φωτογραφία έργου 5",
        "Ακαδημία Πλάτωνος — φωτογραφία έργου 6",
        "Ακαδημία Πλάτωνος — φωτογραφία έργου 7",
        "Ακαδημία Πλάτωνος — φωτογραφία έργου 8",
        "Ακαδημία Πλάτωνος — φωτογραφία έργου 9",
        "Ακαδημία Πλάτωνος — φωτογραφία έργου 10",
        "Ακαδημία Πλάτωνος — φωτογραφία έργου 11",
      ],
      mapIframeTitle: "Ακαδημία Πλάτωνος - περιοχή έργου",
    },

    glyfada: {
      metaTitle:
        "Ολική ανακαίνιση οδοντιατρικής κλινικής — Κάτω Γλυφάδα (320 τ.μ.) | Filidis Group",
      metaDescription:
        "Ολική ανακαίνιση οδοντιατρικής κλινικής 320 τ.μ. στην Κάτω Γλυφάδα: σύγχρονες προδιαγραφές υγείας, LED φωτισμός, λειτουργική διαρρύθμιση. Video παρουσίαση έργου από τη Filidis Group.",
      area: "320 τ.μ.",
      heading: "Ολική ανακαίνιση οδοντιατρικής κλινικής — 320 τ.μ.",
      subtitle: "Κάτω Γλυφάδα · Ανακαίνιση επαγγελματικού χώρου",
      heroImageAlt: "Οδοντιατρική κλινική στην Κάτω Γλυφάδα — κεντρική εικόνα έργου",
      specAreaValue: "Κάτω Γλυφάδα",
      specProjectValue: "Ανακαίνιση επαγγελματικού χώρου",
      specSizeValue: "320 m²",
      specPropertyTypeValue: "Οδοντιατρική κλινική",
      specFloorValue: "2ος",
      specYearBuiltValue: "2006",
      paragraphs: [
        "Στην προνομιακή περιοχή της Κάτω Γλυφάδας παρουσιάζεται μια υπερσύγχρονη οδοντιατρική κλινική συνολικής επιφάνειας 320 τ.μ., η οποία αποτελεί αποτέλεσμα ολικής ανακαίνισης με έμφαση στην τεχνολογία, τη λειτουργικότητα και την υψηλή αισθητική.",
        "Η κλινική βρίσκεται στον 2ο όροφο κτιρίου κατασκευής 2006 και έχει σχεδιαστεί σύμφωνα με τις πιο σύγχρονες προδιαγραφές επαγγελματικών χώρων υγείας. Ο εντυπωσιακός LED φωτισμός τελευταίας τεχνολογίας δημιουργεί ένα φωτεινό και φιλόξενο περιβάλλον, ενισχύοντας τόσο την εμπειρία των ασθενών όσο και την αποδοτικότητα του ιατρικού προσωπικού.",
        "Ο χώρος είναι εξοπλισμένος με τελευταίας γενιάς οδοντιατρικές καρέκλες, που προσφέρουν μέγιστη εργονομία και άνεση, ενώ τα υψηλής ποιότητας και άριστα σχεδιασμένα ντουλάπια εξασφαλίζουν άφθονους αποθηκευτικούς χώρους και άψογη οργάνωση. Η διαρρύθμιση της κλινικής υποστηρίζει την ομαλή ροή εργασιών, καθιστώντας την ιδανική για τη λειτουργία ενός σύγχρονου και πλήρως εξοπλισμένου οδοντιατρικού κέντρου.",
        "Πρόκειται για έναν επαγγελματικό χώρο που συνδυάζει καινοτομία, κομψότητα και λειτουργικότητα σε μία από τις πιο αναπτυσσόμενες περιοχές των νοτίων προαστίων, αποτελώντας εξαιρετική επιλογή για επαγγελματίες του κλάδου της υγείας.",
      ],
      mapIframeTitle: "Κάτω Γλυφάδα, Αττική - περιοχή έργου",
    },

    kalithea: {
      heading: "Ολική Ανακαίνιση Διαμερίσματος — 81 τ.μ.",
      subtitle: "Αθήνα, Καλλιθέα · Μετατροπή καταστήματος σε κατοικία",
      heroImageAlt: "Ανακαινισμένο διαμέρισμα στην Καλλιθέα — κεντρική εικόνα έργου",
      specAreaValue: "Αθήνα, Καλλιθέα",
      specProjectValue: "Μετατροπή καταστήματος σε κατοικία",
      specSizeValue: "81 m²",
      specPropertyTypeValue: "Διαμέρισμα",
      specFloorValue: "Ισόγειο",
      specYearBuiltValue: "1981",
      paragraphs: [
        "Σε ήσυχο σημείο της Καλλιθέας, διαμέρισμα 81 τ.μ., το οποίο έχει μετατραπεί με ιδιαίτερο χαρακτήρα από πρώην επαγγελματικό χώρο σε μία σύγχρονη και λειτουργική κατοικία.",
        "Το ακίνητο διαθέτει δύο άνετα υπνοδωμάτια, ένα εντυπωσιακό μπάνιο με μοντέρνα αισθητική και υψηλής ποιότητας υλικά, καθώς και μία ευρύχωρη σαλονοκουζίνα που αποτελεί την «καρδιά» του σπιτιού, ιδανική για καθημερινή διαβίωση αλλά και φιλοξενία.",
        "Η ιδιαίτερη αρχιτεκτονική του χώρου, σε συνδυασμό με τη σύγχρονη διαμόρφωση, δημιουργούν ένα μοναδικό αποτέλεσμα που ξεχωρίζει.",
      ],
      mapIframeTitle: "Καλλιθέα, Αττική - περιοχή έργου",
    },

    nikaia: {
      metaTitle: "Νίκαια, Loft 55τμ | Filidis Group",
      metaDescription:
        "Loft 55τμ στη Νίκαια — ολοκληρωμένη ανακαίνιση και διαμόρφωση με υψηλότατες προδιαγραφές. Φωτογραφίες, τοποθεσία και λεπτομέρειες έργου από τη Filidis Group.",
      heading: "Νίκαια, Loft 55τμ",
      subtitle: "Νίκαια, Αττική",
      heroImageAlt: "Εσωτερικό loft στη Νίκαια με σκάλα, μεζονέτα και μαρμάρινο δάπεδο",
      specProjectValue: "Ανακαίνιση κατοικίας",
      specSizeValue: "55 m²",
      specPropertyTypeValue: "Loft",
      specAreaValue: "Νίκαια",
      paragraphs: [
        "Παρουσιάζουμε ένα ολοκληρωμένο έργο διαμόρφωσης loft 55τμ στη Νίκαια, με ανοιχτή κάτοψη, διπλό ύψος στο κεντρικό χώρο και μεζονέτα. Ο σχεδιασμός ακολουθεί μια καθαρή, σύγχρονη γραμμή: λευκοί τοίχοι, έντονες μαύρες λεπτομέρειες μετάλλου στη σκάλα και τις κάγκελα, και δάπεδο μεγάλων πλακιδίων με μαρμάρινη υφή.",
        "Φωτισμός LED σε γραμμές και χωνευτά σποτ ενισχύουν την αίσθηση ύψους, ενώ η ξύλινη επένδυση στα σκαλοπάτια προσθέτει ζεστασιά. Ο χώρος ενώνει καθημερινή λειτουργικότητα και αισθητική υψηλών προδιαγραφών, κατάλληλο για αστική διαβίωση κοντά στον Πειραιά και το κέντρο της Αθήνας.",
      ],
      bulletPoints: [
        "Επιφάνεια ~55 τ.μ., ανοιχτή διάταξη με χώρο υπνοδωματίου στη μεζονέτα",
        "Σκάλα με μέταλλο και ξύλο, ενσωματωμένος φωτισμός",
        "Μεγάλα πλακίδια δαπέδου, λευκή κουζίνα και λευκές επιφάνειες",
      ],
      galleryAlts: [
        "Νίκαια Loft 55τμ — κεντρική φωτογραφία",
        "Νίκαια Loft 55τμ — φωτογραφία 1",
        "Νίκαια Loft 55τμ — φωτογραφία 2",
        "Νίκαια Loft 55τμ — φωτογραφία 3",
        "Νίκαια Loft 55τμ — φωτογραφία 4",
        "Νίκαια Loft 55τμ — φωτογραφία 5",
        "Νίκαια Loft 55τμ — φωτογραφία 6",
        "Νίκαια Loft 55τμ — φωτογραφία 7",
        "Νίκαια Loft 55τμ — φωτογραφία 8",
        "Νίκαια Loft 55τμ — φωτογραφία 9",
        "Νίκαια Loft 55τμ — φωτογραφία 10",
        "Νίκαια Loft 55τμ — φωτογραφία 11",
        "Νίκαια Loft 55τμ — φωτογραφία 12",
        "Νίκαια Loft 55τμ — φωτογραφία 13",
        "Νίκαια Loft 55τμ — φωτογραφία 14",
        "Νίκαια Loft 55τμ — φωτογραφία 15",
        "Νίκαια Loft 55τμ — φωτογραφία 16",
        "Νίκαια Loft 55τμ — φωτογραφία 17",
        "Νίκαια Loft 55τμ — φωτογραφία 18",
        "Νίκαια Loft 55τμ — φωτογραφία 19",
        "Νίκαια Loft 55τμ — φωτογραφία 20",
        "Νίκαια Loft 55τμ — φωτογραφία 21",
        "Νίκαια Loft 55τμ — φωτογραφία 22",
        "Νίκαια Loft 55τμ — φωτογραφία 23",
      ],
      mapIframeTitle: "Νίκαια, Αττική — περιοχή έργου",
    },
  },

  en: {
    kamina: {
      metaTitle: "Full apartment renovation — Piraeus, Kaminia (50 sq.m.) | Filidis Group",
      metaDescription:
        "Full renovation of a 50 sq.m. apartment in Kaminia, Piraeus: open-plan kitchen and living area, premium finishes, bedroom and bathroom. Project photography.",
      title: "Piraeus Kaminia – Thiras 50 sq.m.",
      area: "50 sq.m.",
      description:
        "Complete renovation of a 50 sq.m. second-floor apartment in Kaminia, Piraeus, on Thiras Street. New internal layout, window replacement, contemporary kitchen, full bathroom refurbishment and new flooring throughout.",
      heading: "Full apartment renovation — 50 sq.m.",
      subtitle: "Piraeus, Kaminia, Thiras · Residential renovation",
      heroImageAlt: "Piraeus, Kaminia, Thiras — 50 sq.m. apartment, main kitchen view",
      specAreaValue: "Piraeus, Kaminia",
      specProjectValue: "Residential renovation",
      specSizeValue: "50 sq.m.",
      specPropertyTypeValue: "Apartment",
      specFloorValue: "2nd floor",
      specYearBuiltValue: "1975",
      paragraphs: [
        "In the Kaminia neighbourhood of Piraeus, a superb 50 sq.m. second-floor apartment has undergone a full renovation with emphasis on luxury, aesthetics and functionality. The property, built in 1975, combines contemporary design with high-quality materials, creating an exceptionally elegant living space.",
        "The heart of the home is the impressive open-plan kitchen and living area, featuring a stylish island that serves both as a preparation space and a gathering point for meals and entertaining. The premium furnishings, combined with meticulous details and atmospheric lighting, convey a sense of refined taste and comfort.",
        "The apartment includes a comfortable bedroom ideal for rest, as well as a beautifully appointed bathroom with a contemporary design and quality materials that exude elegance and luxury.",
        "The entire renovation has been carried out with exceptional care, making the property immediately ready for occupancy. It is an ideal choice for owner-occupation or investment, thanks to its prime location close to shops, transport links and all essential amenities.",
        "A unique property combining contemporary aesthetics, functionality and luxury in one of the most vibrant neighbourhoods of Piraeus.",
      ],
      galleryAlts: [
        "Piraeus, Kaminia, Thiras — 50 sq.m. apartment, main project photo",
        "Piraeus, Kaminia, Thiras — 50 sq.m. apartment, photo 1",
        "Piraeus, Kaminia, Thiras — 50 sq.m. apartment, photo 2",
        "Piraeus, Kaminia, Thiras — 50 sq.m. apartment, photo 3",
        "Piraeus, Kaminia, Thiras — 50 sq.m. apartment, photo 4",
        "Piraeus, Kaminia, Thiras — 50 sq.m. apartment, photo 5",
        "Piraeus, Kaminia, Thiras — 50 sq.m. apartment, photo 6",
        "Piraeus, Kaminia, Thiras — 50 sq.m. apartment, photo 7",
        "Piraeus, Kaminia, Thiras — 50 sq.m. apartment, photo 8",
        "Piraeus, Kaminia, Thiras — 50 sq.m. apartment, photo 9",
        "Piraeus, Kaminia, Thiras — 50 sq.m. apartment, photo 10",
      ],
      mapIframeTitle: "Piraeus, Kaminia, Thiras – project area",
    },

    androutsou: {
      heading: "Full apartment renovation — 72 sq.m.",
      subtitle:
        "Piraeus, Pasalimani, Odyssea Androutsou · Shop-to-home conversion",
      heroImageAlt:
        "Piraeus, Pasalimani, Odyssea Androutsou — 72 sq.m. apartment, main project view",
      specAreaValue: "Piraeus, Pasalimani",
      specProjectValue: "Shop-to-home conversion",
      specSizeValue: "72 sq.m.",
      specHousingTypeValue: "Apartment",
      specFloorValue: "Ground floor",
      specYearBuiltValue: "1975",
      paragraphs: [
        "In the highly sought-after Pasalimani district of Piraeus, a ground-floor apartment of 72 sq.m. is available — the result of a full renovation and successful conversion of a former shop into a modern home.",
        "The property, built in 1975, has been completely redesigned with emphasis on functionality and contemporary aesthetics. It features an impressively large open-plan living and kitchen area ideal for everyday life and entertaining, a generously proportioned bedroom offering comfort and tranquillity, and a separate large study — perfect for working from home or multiple uses.",
        "The renovation showcases the space with clean, modern lines and quality materials, creating a home that combines comfort and style in one of the liveliest spots in Piraeus, within easy reach of the sea, shops and transport links.",
      ],
      galleryAlts: [
        "Piraeus, Pasalimani, Odyssea Androutsou — 72 sq.m. apartment, main project photo",
        "Piraeus, Pasalimani — 72 sq.m. apartment, photo 1",
        "Piraeus, Pasalimani — 72 sq.m. apartment, photo 2",
        "Piraeus, Pasalimani — 72 sq.m. apartment, photo 3",
        "Piraeus, Pasalimani — 72 sq.m. apartment, photo 4",
        "Piraeus, Pasalimani — 72 sq.m. apartment, photo 5",
        "Piraeus, Pasalimani — 72 sq.m. apartment, photo 6",
        "Piraeus, Pasalimani — 72 sq.m. apartment, photo 7",
        "Piraeus, Pasalimani — 72 sq.m. apartment, photo 8",
        "Piraeus, Pasalimani — 72 sq.m. apartment, photo 9",
        "Piraeus, Pasalimani — 72 sq.m. apartment, photo 10",
        "Piraeus, Pasalimani — 72 sq.m. apartment, photo 11",
        "Piraeus, Pasalimani — 72 sq.m. apartment, photo 12",
        "Piraeus, Pasalimani — 72 sq.m. apartment, photo 13",
        "Piraeus, Pasalimani — 72 sq.m. apartment, photo 14",
        "Piraeus, Pasalimani — 72 sq.m. apartment, photo 15",
        "Piraeus, Pasalimani — 72 sq.m. apartment, photo 16",
      ],
      mapIframeTitle: "Piraeus, Pasalimani – project area",
    },

    akadimia: {
      heading: "Full building renovation — 1,200 sq.m.",
      subtitle:
        "Athens, Akadimia Platonos · Conversion of industrial space into apartments",
      heroImageAlt:
        "Full building renovation in Akadimia Platonos – main project view",
      specAreaValue: "Athens, Akadimia Platonos",
      specProjectValue: "Conversion of industrial space into apartments",
      specSizeValue: "1,200 sq.m.",
      specHousingTypeValue: "Apartments",
      specFloorsValue: "Underground parking, Ground, 1st, 2nd, 3rd, 4th, 5th",
      specYearBuiltValue: "1990",
      paragraphs: [
        "In the up-and-coming neighbourhood of Akadimia Platonos, an ambitious full renovation project covering 1,200 sq.m. is under way, with the building currently undergoing complete reconstruction.",
        "The project involves the conversion of a former industrial space (built in 1990) into a modern residential complex comprising a total of 9 self-contained apartments distributed from the ground floor to the 5th floor, with additional underground parking.",
        "The project has been designed with contemporary architecture and functionality in mind. Each apartment will include its own parking space (9 spaces in total), a particularly valuable feature in this area. The full renovation encompasses the modernisation of all infrastructure and the creation of high-specification residences, making this an ideal choice for investors and owner-occupiers alike.",
      ],
      galleryAlts: [
        "Akadimia Platonos, full building renovation 1,200 sq.m. — main photo",
        "Akadimia Platonos — project photo 1",
        "Akadimia Platonos — project photo 2",
        "Akadimia Platonos — project photo 3",
        "Akadimia Platonos — project photo 4",
        "Akadimia Platonos — project photo 5",
        "Akadimia Platonos — project photo 6",
        "Akadimia Platonos — project photo 7",
        "Akadimia Platonos — project photo 8",
        "Akadimia Platonos — project photo 9",
        "Akadimia Platonos — project photo 10",
        "Akadimia Platonos — project photo 11",
      ],
      mapIframeTitle: "Akadimia Platonos – project area",
    },

    glyfada: {
      metaTitle:
        "Full dental clinic renovation — Kato Glyfada (320 sq.m.) | Filidis Group",
      metaDescription:
        "Full renovation of a 320 sq.m. dental clinic in Kato Glyfada: modern healthcare standards, LED lighting, functional layout. Project video by Filidis Group.",
      area: "320 sq.m.",
      description:
        "Full renovation of a 320 sq.m. dental clinic on the 2nd floor in Kato Glyfada. The project included full architectural design, latest-generation dental equipment, specialist LED clinical lighting, high-quality bespoke cabinetry and a complete MEP installation.",
      heading: "Full dental clinic renovation — 320 sq.m.",
      subtitle: "Kato Glyfada · Commercial space renovation",
      heroImageAlt: "Dental clinic in Kato Glyfada — main project image",
      specAreaValue: "Kato Glyfada",
      specProjectValue: "Commercial space renovation",
      specSizeValue: "320 sq.m.",
      specPropertyTypeValue: "Dental clinic",
      specFloorValue: "2nd floor",
      specYearBuiltValue: "2006",
      paragraphs: [
        "In the prestigious Kato Glyfada area, a state-of-the-art dental clinic of 320 sq.m. is presented — the result of a full renovation with emphasis on technology, functionality and high-end aesthetics.",
        "The clinic occupies the 2nd floor of a building constructed in 2006 and has been designed to the most advanced standards for professional healthcare premises. The impressive latest-generation LED lighting system creates a bright and welcoming environment, enhancing both the patient experience and the efficiency of the medical team.",
        "The space is equipped with the latest-generation dental chairs offering maximum ergonomics and comfort, while the high-quality, beautifully designed cabinetry ensures abundant storage and impeccable organisation. The clinic's layout supports a smooth workflow, making it the ideal setting for a modern, fully equipped dental centre.",
        "This is a professional space that combines innovation, elegance and functionality in one of the most rapidly developing areas of the southern suburbs — an outstanding choice for healthcare professionals.",
      ],
      mapIframeTitle: "Kato Glyfada, Attica – project area",
    },

    kalithea: {
      heading: "Full Apartment Renovation — 81 sq.m.",
      subtitle: "Athens, Kallithea · Shop-to-home conversion",
      heroImageAlt: "Renovated apartment in Kallithea — main project image",
      specAreaValue: "Athens, Kallithea",
      specProjectValue: "Shop-to-home conversion",
      specSizeValue: "81 sq.m.",
      specPropertyTypeValue: "Apartment",
      specFloorValue: "Ground floor",
      specYearBuiltValue: "1981",
      paragraphs: [
        "In a quiet corner of Kallithea, an 81 sq.m. apartment has been transformed with distinctive character from a former commercial space into a modern and functional home.",
        "The property features two comfortable bedrooms, a stunning bathroom with contemporary aesthetics and high-quality materials, and a spacious open-plan living and kitchen area — the heart of the home — ideal for everyday living and entertaining.",
        "The distinctive architecture of the space, combined with a contemporary layout, creates a unique result that stands out.",
      ],
      mapIframeTitle: "Kallithea, Attica – project area",
    },

    nikaia: {
      metaTitle: "Nikaia, Loft 55 sq.m. | Filidis Group",
      metaDescription:
        "Loft 55 sq.m. in Nikaia — complete renovation to the highest standards. Photos, location and project details from Filidis Group.",
      heading: "Nikaia, Loft 55 sq.m.",
      subtitle: "Nikaia, Attica",
      heroImageAlt: "Loft interior in Nikaia with staircase, mezzanine and marble-effect floor",
      specProjectValue: "Residential renovation",
      specSizeValue: "55 sq.m.",
      specPropertyTypeValue: "Loft",
      specAreaValue: "Nikaia",
      paragraphs: [
        "We present a complete loft conversion project of 55 sq.m. in Nikaia, featuring an open-plan layout, double-height central living space and a mezzanine level. The design follows a clean, contemporary direction: white walls, strong black metal details on the staircase and railings, and large-format tiles with a marble texture.",
        "LED strip lighting and recessed spotlights enhance the sense of height, while wooden cladding on the stair treads adds warmth. The space unites everyday functionality with high-specification aesthetics, perfectly suited to urban living close to Piraeus and central Athens.",
      ],
      bulletPoints: [
        "Approx. 55 sq.m., open-plan layout with sleeping area on the mezzanine",
        "Staircase with metal and wood, integrated lighting",
        "Large-format floor tiles, white kitchen and white surfaces",
      ],
      galleryAlts: [
        "Nikaia Loft 55 sq.m. — main photo",
        "Nikaia Loft 55 sq.m. — photo 1",
        "Nikaia Loft 55 sq.m. — photo 2",
        "Nikaia Loft 55 sq.m. — photo 3",
        "Nikaia Loft 55 sq.m. — photo 4",
        "Nikaia Loft 55 sq.m. — photo 5",
        "Nikaia Loft 55 sq.m. — photo 6",
        "Nikaia Loft 55 sq.m. — photo 7",
        "Nikaia Loft 55 sq.m. — photo 8",
        "Nikaia Loft 55 sq.m. — photo 9",
        "Nikaia Loft 55 sq.m. — photo 10",
        "Nikaia Loft 55 sq.m. — photo 11",
        "Nikaia Loft 55 sq.m. — photo 12",
        "Nikaia Loft 55 sq.m. — photo 13",
        "Nikaia Loft 55 sq.m. — photo 14",
        "Nikaia Loft 55 sq.m. — photo 15",
        "Nikaia Loft 55 sq.m. — photo 16",
        "Nikaia Loft 55 sq.m. — photo 17",
        "Nikaia Loft 55 sq.m. — photo 18",
        "Nikaia Loft 55 sq.m. — photo 19",
        "Nikaia Loft 55 sq.m. — photo 20",
        "Nikaia Loft 55 sq.m. — photo 21",
        "Nikaia Loft 55 sq.m. — photo 22",
        "Nikaia Loft 55 sq.m. — photo 23",
      ],
      mapIframeTitle: "Nikaia, Attica — project area",
    },
  },

  ru: {
    kamina: {
      metaTitle: "Полный ремонт квартиры — Пирей, Каминья (50 м²) | Filidis Group",
      metaDescription:
        "Полный ремонт квартиры 50 м² в Каминья, Пирей: кухня-гостиная открытой планировки, премиальная отделка, спальня и ванная. Фотографии проекта.",
      title: "Пирей Каминья — Тирас 50 м²",
      area: "50 м²",
      description:
        "Полный ремонт квартиры площадью 50 м² на 2-м этаже в районе Каминья, Пирей, улица Тирас. Новая внутренняя планировка, замена окон, современная кухня, полное обновление ванной комнаты и новые полы во всех помещениях.",
      heading: "Полный ремонт квартиры — 50 м²",
      subtitle: "Пирей, Каминья, Тирас · Жилой ремонт",
      heroImageAlt: "Пирей, Каминья, Тирас — квартира 50 м², главный вид кухни",
      specAreaValue: "Пирей, Каминья",
      specProjectValue: "Жилой ремонт",
      specSizeValue: "50 м²",
      specPropertyTypeValue: "Квартира",
      specFloorValue: "2-й этаж",
      specYearBuiltValue: "1975",
      paragraphs: [
        "В районе Каминья Пирея представлена превосходная квартира площадью 50 м² на 2-м этаже, прошедшая полный ремонт с акцентом на роскошь, эстетику и функциональность. Объект, построенный в 1975 году, сочетает современный дизайн с высококачественными материалами, создавая исключительно элегантное жилое пространство.",
        "Сердцем дома является впечатляющая кухня открытой планировки, совмещённая с гостиной, оснащённая стильным островом, который служит одновременно рабочей зоной и местом сбора за едой и в компании. Первоклассная мебель в сочетании с тщательно продуманными деталями и атмосферным освещением создают ощущение изысканного вкуса и уюта.",
        "Квартира включает удобную спальню, идеальную для отдыха, а также великолепную ванную комнату с современным дизайном и качественными материалами, излучающими элегантность и роскошь.",
        "Весь ремонт выполнен с исключительной тщательностью — объект готов к немедленному заселению без каких-либо дополнительных работ. Это идеальный выбор для собственного проживания или инвестиций благодаря выгодному расположению вблизи магазинов, транспортных узлов и всей необходимой инфраструктуры.",
        "Уникальный объект, сочетающий современную эстетику, функциональность и роскошь в одном из самых оживлённых районов Пирея.",
      ],
      galleryAlts: [
        "Пирей, Каминья, Тирас — квартира 50 м², главная фотография проекта",
        "Пирей, Каминья, Тирас — квартира 50 м², фото 1",
        "Пирей, Каминья, Тирас — квартира 50 м², фото 2",
        "Пирей, Каминья, Тирас — квартира 50 м², фото 3",
        "Пирей, Каминья, Тирас — квартира 50 м², фото 4",
        "Пирей, Каминья, Тирас — квартира 50 м², фото 5",
        "Пирей, Каминья, Тирас — квартира 50 м², фото 6",
        "Пирей, Каминья, Тирас — квартира 50 м², фото 7",
        "Пирей, Каминья, Тирас — квартира 50 м², фото 8",
        "Пирей, Каминья, Тирас — квартира 50 м², фото 9",
        "Пирей, Каминья, Тирас — квартира 50 м², фото 10",
      ],
      mapIframeTitle: "Пирей, Каминья, Тирас — район проекта",
    },

    androutsou: {
      heading: "Полный ремонт квартиры — 72 м²",
      subtitle: "Пирей, Пасалимани, Одиссеа Андруцу · Переоборудование магазина в жильё",
      heroImageAlt:
        "Пирей, Пасалимани, Одиссеа Андруцу — квартира 72 м², главный вид проекта",
      specAreaValue: "Пирей, Пасалимани",
      specProjectValue: "Переоборудование магазина в жильё",
      specSizeValue: "72 м²",
      specHousingTypeValue: "Квартира",
      specFloorValue: "1-й этаж (цоколь)",
      specYearBuiltValue: "1975",
      paragraphs: [
        "В престижном районе Пасалимани в Пирее представлена квартира площадью 72 м² на первом этаже — результат полного ремонта и успешного переоборудования бывшего магазина в современное жильё.",
        "Объект, построенный в 1975 году, был полностью перепланирован с акцентом на функциональность и современную эстетику. В квартире есть просторная кухня-гостиная открытой планировки, идеальная для повседневной жизни и приёма гостей, великолепная просторная спальня, обеспечивающая комфорт и покой, а также отдельный большой кабинет — идеально подходящий для работы из дома или многофункционального использования.",
        "Ремонт подчёркивает достоинства пространства благодаря современным линиям и качественным материалам, создавая жильё, сочетающее уют и стиль в одном из самых живых уголков Пирея — в шаговой доступности от моря, магазинов и транспортных узлов.",
      ],
      galleryAlts: [
        "Пирей, Пасалимани, Одиссеа Андруцу — квартира 72 м², главная фотография проекта",
        "Пирей, Пасалимани — квартира 72 м², фото 1",
        "Пирей, Пасалимани — квартира 72 м², фото 2",
        "Пирей, Пасалимани — квартира 72 м², фото 3",
        "Пирей, Пасалимани — квартира 72 м², фото 4",
        "Пирей, Пасалимани — квартира 72 м², фото 5",
        "Пирей, Пасалимани — квартира 72 м², фото 6",
        "Пирей, Пасалимани — квартира 72 м², фото 7",
        "Пирей, Пасалимани — квартира 72 м², фото 8",
        "Пирей, Пасалимани — квартира 72 м², фото 9",
        "Пирей, Пасалимани — квартира 72 м², фото 10",
        "Пирей, Пасалимани — квартира 72 м², фото 11",
        "Пирей, Пасалимани — квартира 72 м², фото 12",
        "Пирей, Пасалимани — квартира 72 м², фото 13",
        "Пирей, Пасалимани — квартира 72 м², фото 14",
        "Пирей, Пасалимани — квартира 72 м², фото 15",
        "Пирей, Пасалимани — квартира 72 м², фото 16",
      ],
      mapIframeTitle: "Пирей, Пасалимани — район проекта",
    },

    akadimia: {
      heading: "Полный ремонт здания — 1 200 м²",
      subtitle: "Афины, Академия Платона · Переоборудование промышленного помещения в квартиры",
      heroImageAlt:
        "Полный ремонт здания в Академии Платона — главный вид проекта",
      specAreaValue: "Афины, Академия Платона",
      specProjectValue: "Переоборудование промышленного помещения в квартиры",
      specSizeValue: "1 200 м²",
      specHousingTypeValue: "Квартиры",
      specFloorsValue: "Подземная парковка, 1-й, 2-й, 3-й, 4-й, 5-й, 6-й этажи",
      specYearBuiltValue: "1990",
      paragraphs: [
        "В перспективном районе Академия Платона реализуется масштабный проект полного ремонта здания общей площадью 1 200 м², находящегося в стадии полной реконструкции.",
        "Проект предусматривает переоборудование бывшего промышленного помещения (построенного в 1990 году) в современный жилой комплекс из 9 самостоятельных квартир, расположенных с первого по 5-й этаж, а также подземного паркинга.",
        "Проект разработан с учётом современной архитектуры и функциональности. Каждая квартира будет оснащена отдельным парковочным местом (всего 9 мест) — особенно важное преимущество для данного района. Полный ремонт включает модернизацию всей инфраструктуры и создание высококлассного жилья, что делает этот объект идеальным выбором как для инвесторов, так и для собственного проживания.",
      ],
      galleryAlts: [
        "Академия Платона, полный ремонт здания 1 200 м² — главная фотография",
        "Академия Платона — фотография проекта 1",
        "Академия Платона — фотография проекта 2",
        "Академия Платона — фотография проекта 3",
        "Академия Платона — фотография проекта 4",
        "Академия Платона — фотография проекта 5",
        "Академия Платона — фотография проекта 6",
        "Академия Платона — фотография проекта 7",
        "Академия Платона — фотография проекта 8",
        "Академия Платона — фотография проекта 9",
        "Академия Платона — фотография проекта 10",
        "Академия Платона — фотография проекта 11",
      ],
      mapIframeTitle: "Академия Платона — район проекта",
    },

    glyfada: {
      metaTitle:
        "Полный ремонт стоматологической клиники — Като Глифада (320 м²) | Filidis Group",
      metaDescription:
        "Полный ремонт стоматологической клиники 320 м² в Като Глифаде: современные стандарты здравоохранения, LED-освещение, функциональная планировка. Видео проекта Filidis Group.",
      area: "320 м²",
      description:
        "Полный ремонт стоматологической клиники площадью 320 м² на 2-м этаже в Като Глифаде. Проект включал полный архитектурный проект, стоматологическое оборудование последнего поколения, специализированное светодиодное клиническое освещение, высококачественные шкафы на заказ и полную инженерную инсталляцию.",
      heading: "Полный ремонт стоматологической клиники — 320 м²",
      subtitle: "Като Глифада · Ремонт коммерческого помещения",
      heroImageAlt: "Стоматологическая клиника в Като Глифаде — главное изображение проекта",
      specAreaValue: "Като Глифада",
      specProjectValue: "Ремонт коммерческого помещения",
      specSizeValue: "320 м²",
      specPropertyTypeValue: "Стоматологическая клиника",
      specFloorValue: "2-й этаж",
      specYearBuiltValue: "2006",
      paragraphs: [
        "В престижном районе Като Глифада представлена современная стоматологическая клиника общей площадью 320 м² — результат полного ремонта с акцентом на технологии, функциональность и высокую эстетику.",
        "Клиника расположена на 2-м этаже здания, построенного в 2006 году, и спроектирована по самым современным стандартам профессиональных медицинских помещений. Впечатляющая светодиодная система освещения последнего поколения создаёт яркую и приветливую атмосферу, улучшая как опыт пациентов, так и эффективность медицинского персонала.",
        "Пространство оснащено стоматологическими креслами последнего поколения, обеспечивающими максимальную эргономику и комфорт, а высококачественные шкафы с продуманным дизайном гарантируют обилие мест для хранения и безупречную организацию. Планировка клиники обеспечивает бесперебойную рабочую деятельность, делая её идеальной для современного полностью оснащённого стоматологического центра.",
        "Это профессиональное пространство, сочетающее инновации, элегантность и функциональность в одном из наиболее динамично развивающихся районов южных пригородов, — отличный выбор для специалистов в области здравоохранения.",
      ],
      mapIframeTitle: "Като Глифада, Аттика — район проекта",
    },

    kalithea: {
      heading: "Полный ремонт квартиры — 81 м²",
      subtitle: "Афины, Каллифея · Переоборудование магазина в жильё",
      heroImageAlt: "Отремонтированная квартира в Каллифее — главное изображение проекта",
      specAreaValue: "Афины, Каллифея",
      specProjectValue: "Переоборудование магазина в жильё",
      specSizeValue: "81 м²",
      specPropertyTypeValue: "Квартира",
      specFloorValue: "1-й этаж (цоколь)",
      specYearBuiltValue: "1981",
      paragraphs: [
        "В тихом уголке Каллифеи расположена квартира площадью 81 м², с особым характером преобразованная из бывшего коммерческого помещения в современное и функциональное жильё.",
        "Объект включает две просторные спальни, великолепную ванную комнату с современной эстетикой и высококачественными материалами, а также просторную кухню-гостиную — «сердце» дома, идеально подходящую для повседневной жизни и приёма гостей.",
        "Особая архитектура пространства в сочетании с современной планировкой создают уникальный результат, выделяющийся на общем фоне.",
      ],
      mapIframeTitle: "Каллифея, Аттика — район проекта",
    },

    nikaia: {
      metaTitle: "Никея, лофт 55 м² | Filidis Group",
      metaDescription:
        "Лофт 55 м² в Никее — полный ремонт по высочайшим стандартам. Фотографии, расположение и детали проекта от Filidis Group.",
      heading: "Никея, лофт 55 м²",
      subtitle: "Никея, Аттика",
      heroImageAlt: "Интерьер лофта в Никее: лестница, мезонин и мраморный пол",
      specProjectValue: "Жилой ремонт",
      specSizeValue: "55 м²",
      specPropertyTypeValue: "Лофт",
      specAreaValue: "Никея",
      paragraphs: [
        "Представляем завершённый проект обустройства лофта площадью 55 м² в Никее: открытая планировка, двойная высота в центральном помещении и мезонин. Дизайн выдержан в чистом, современном стиле: белые стены, выразительные чёрные металлические детали на лестнице и перилах, крупноформатная плитка с мраморной текстурой.",
        "Светодиодные линии и встроенные точечные светильники подчёркивают ощущение высоты, а деревянная облицовка ступеней добавляет теплоты. Пространство объединяет повседневную функциональность и высококлассную эстетику — идеально для городской жизни рядом с Пиреем и центром Афин.",
      ],
      bulletPoints: [
        "Площадь ~55 м², открытая планировка со спальной зоной на мезонине",
        "Лестница из металла и дерева, встроенное освещение",
        "Крупноформатная плитка, белая кухня и белые поверхности",
      ],
      galleryAlts: [
        "Никея лофт 55 м² — главная фотография",
        "Никея лофт 55 м² — фото 1",
        "Никея лофт 55 м² — фото 2",
        "Никея лофт 55 м² — фото 3",
        "Никея лофт 55 м² — фото 4",
        "Никея лофт 55 м² — фото 5",
        "Никея лофт 55 м² — фото 6",
        "Никея лофт 55 м² — фото 7",
        "Никея лофт 55 м² — фото 8",
        "Никея лофт 55 м² — фото 9",
        "Никея лофт 55 м² — фото 10",
        "Никея лофт 55 м² — фото 11",
        "Никея лофт 55 м² — фото 12",
        "Никея лофт 55 м² — фото 13",
        "Никея лофт 55 м² — фото 14",
        "Никея лофт 55 м² — фото 15",
        "Никея лофт 55 м² — фото 16",
        "Никея лофт 55 м² — фото 17",
        "Никея лофт 55 м² — фото 18",
        "Никея лофт 55 м² — фото 19",
        "Никея лофт 55 м² — фото 20",
        "Никея лофт 55 м² — фото 21",
        "Никея лофт 55 м² — фото 22",
        "Никея лофт 55 м² — фото 23",
      ],
      mapIframeTitle: "Никея, Аттика — район проекта",
    },
  },
};

// ─────────────────────────────────────────────────────────────
// Deep-merge helper (NEW keys win over existing)
// ─────────────────────────────────────────────────────────────
function merge(target, source) {
  for (const [k, v] of Object.entries(source)) {
    if (v !== null && typeof v === "object" && !Array.isArray(v) && typeof target[k] === "object" && !Array.isArray(target[k])) {
      merge(target[k], v);
    } else {
      target[k] = v;
    }
  }
  return target;
}

for (const locale of ["el", "en", "ru"]) {
  const data = load(locale);
  for (const [key, additions] of Object.entries(NEW[locale])) {
    if (!data.projects[key]) data.projects[key] = {};
    merge(data.projects[key], additions);
  }
  save(locale, data);
  console.log(`✓ ${locale}.json updated`);
}

console.log("Done.");
