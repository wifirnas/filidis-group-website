const fs = require("fs");
const path = require("path");

const gallery = {
  el: {
    zoom: "Μεγέθυνση: {alt}",
    lightboxAria: "Προβολή εικόνας",
    close: "Κλείσιμο",
    previous: "Προηγούμενη",
    next: "Επόμενη",
    carouselAria: "Φωτογραφίες έργου",
    previousPhoto: "Προηγούμενη φωτογραφία",
    nextPhoto: "Επόμενη φωτογραφία",
  },
  en: {
    zoom: "Enlarge: {alt}",
    lightboxAria: "Image viewer",
    close: "Close",
    previous: "Previous",
    next: "Next",
    carouselAria: "Project photos",
    previousPhoto: "Previous photo",
    nextPhoto: "Next photo",
  },
  ru: {
    zoom: "Увеличить: {alt}",
    lightboxAria: "Просмотр изображения",
    close: "Закрыть",
    previous: "Предыдущее",
    next: "Следующее",
    carouselAria: "Фотографии проекта",
    previousPhoto: "Предыдущее фото",
    nextPhoto: "Следующее фото",
  },
};

const projectsUi = {
  el: {
    backToProjects: "Όλα τα έργα",
    descriptionTitle: "Περιγραφή έργου",
    description: "Περιγραφή",
    photosTitle: "Φωτογραφίες έργου",
    mapSectionTitle: "Τοποθεσία στον χάρτη",
    documentsTitle: "Έγγραφα έργου",
    plansTitle: "Κατόψεις & Όψεις",
    mapTitle: "Χάρτης",
    videoTitle: "Video Παρουσίαση Έργου",
    videoFallback:
      "Το πρόγραμμα περιήγησής σας δεν υποστηρίζει την αναπαραγωγή βίντεο.",
    specs: {
      area: "Περιοχή",
      project: "Έργο",
      size: "Εμβαδόν",
      propertyType: "Τύπος ακινήτου",
      housingType: "Τύπος κατοικίας",
      floor: "Όροφος",
      floors: "Όροφοι",
      yearBuilt: "Έτος κατασκευής",
    },
  },
  en: {
    backToProjects: "All projects",
    descriptionTitle: "Project description",
    description: "Description",
    photosTitle: "Project photos",
    mapSectionTitle: "Location on the map",
    documentsTitle: "Project documents",
    plansTitle: "Floor plans & elevations",
    mapTitle: "Map",
    videoTitle: "Project video presentation",
    videoFallback: "Your browser does not support video playback.",
    specs: {
      area: "Area",
      project: "Project",
      size: "Size",
      propertyType: "Property type",
      housingType: "Housing type",
      floor: "Floor",
      floors: "Floors",
      yearBuilt: "Year built",
    },
  },
  ru: {
    backToProjects: "Все проекты",
    descriptionTitle: "Описание проекта",
    description: "Описание",
    photosTitle: "Фотографии проекта",
    mapSectionTitle: "Местоположение на карте",
    documentsTitle: "Документы проекта",
    plansTitle: "Планы и фасады",
    mapTitle: "Карта",
    videoTitle: "Видеопрезентация проекта",
    videoFallback: "Ваш браузер не поддерживает воспроизведение видео.",
    specs: {
      area: "Район",
      project: "Проект",
      size: "Площадь",
      propertyType: "Тип объекта",
      housingType: "Тип жилья",
      floor: "Этаж",
      floors: "Этажи",
      yearBuilt: "Год постройки",
    },
  },
};

const clinicMedia = {
  el: {
    heading: "Video Tour",
    description:
      "Κατακόρυφα videos από το κινητό, σε ήπια cinematic παρουσίαση. Τα videos είναι πάντα σε σίγαση και η μουσική αναπαράγεται ξεχωριστά στο παρασκήνιο.",
    musicHint:
      "Κάντε κλικ σε οποιοδήποτε video για να ξεκινήσει η μουσική υποβάθρου.",
    musicPlaying: "Η μουσική παίζει.",
    playAria: "Αναπαραγωγή μουσικής και προβολή video {n}",
    viewProject: "Δείτε το έργο",
    videoLabel: "Video {n}: {title}",
    videos: [
      "Υποδοχή / περίπατος χώρου",
      "Λεπτομέρεια φωτισμού",
      "Ροή εσωτερικών χώρων",
      "Οπτική ταυτότητα κλινικής",
    ],
  },
  en: {
    heading: "Video Tour",
    description:
      "Vertical phone videos in a soft cinematic presentation. Videos stay muted; background music plays separately.",
    musicHint: "Click any video to start the background music.",
    musicPlaying: "Music is playing.",
    playAria: "Play music and show video {n}",
    viewProject: "View project",
    videoLabel: "Video {n}: {title}",
    videos: [
      "Reception / space walkthrough",
      "Lighting detail",
      "Interior flow",
      "Clinic visual identity",
    ],
  },
  ru: {
    heading: "Video Tour",
    description:
      "Вертикальные видео с телефона в мягкой кинематографичной подаче. Видео всегда без звука; фоновая музыка воспроизводится отдельно.",
    musicHint: "Нажмите на любое видео, чтобы включить фоновую музыку.",
    musicPlaying: "Музыка играет.",
    playAria: "Включить музыку и показать видео {n}",
    viewProject: "Смотреть проект",
    videoLabel: "Видео {n}: {title}",
    videos: [
      "Ресепшн / прогулка по пространству",
      "Детали освещения",
      "Поток внутренних помещений",
      "Визуальная идентичность клиники",
    ],
  },
};

for (const locale of ["el", "en", "ru"]) {
  const file = path.join("messages", `${locale}.json`);
  const data = JSON.parse(fs.readFileSync(file, "utf8"));
  data.gallery = gallery[locale];
  if (!data.projects) data.projects = {};
  data.projects.ui = projectsUi[locale];
  data.clinicMedia = clinicMedia[locale];
  fs.writeFileSync(file, JSON.stringify(data, null, 2) + "\n");
  console.log("updated", locale);
}
