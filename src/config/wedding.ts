export const wedding = {
  partnerOne: "Σοφία",
  partnerTwo: "Χρήστος",
  date: "2027-06-26",
  city: "Πολύπετρο, Κιλκίς",
  venue: "Αίθουσα Δεξίωσεων & Catering ΜΑΞΙΜ, Πολύκαστρο 5ο Χλμ. ΠΕΟ Πολυκάστρου-Ευζώνων, Παιονία 612 00, Κιλκίς",
  ceremony: {
    time: "19:30",
    venue: "Εκκλησία Άγιος Δημήτριος",
    address: "Πολύπετρο, Κιλκίς",
    latitude: 40.8772799,
    longitude: 22.5140166,
    googleMapsUrl: "https://www.google.com/maps/place/%CE%95%CE%BA%CE%BA%CE%BB%CE%B7%CF%83%CE%AF%CE%B1+%CE%86%CE%B3%CE%B9%CE%BF%CF%82+%CE%94%CE%B7%CE%BC%CE%AE%CF%84%CF%81%CE%B9%CE%BF%CF%82/@40.8767923,22.5135475,18.23z/data=!4m6!3m5!1s0x1357d33519bff9a1:0x6cfe4875f6315d30!8m2!3d40.8772799!4d22.5140166!16s%2Fg%2F11v5b96573?entry=ttu&g_ep=EgoyMDI2MTEyMy4wIKXMDSoASAFQAw%3D%3D",
  },
  celebration: {
    time: "21:00",
    venue: "Αίθουσα Δεξίωσεων & Catering ΜΑΞΙΜ",
    address: "Πολύκαστρο 5ο Χλμ. ΠΕΟ Πολυκάστρου-Ευζώνων, Παιονία 612 00, Κιλκίς",
    latitude: 41.043717,
    longitude: 22.5847907,
    googleMapsUrl: "https://www.google.com/maps/place/Catering+Maxim/@41.0408654,22.5821052,15.42z/data=!4m6!3m5!1s0x1356286f847cade9:0x6d74256b5d83e4c3!8m2!3d41.043717!4d22.5847907!16s%2Fg%2F11f53frpz1?entry=ttu&g_ep=EgoyMDI2MTEyMy4wIKXMDSoASAFQAw%3D%3D",
  },
  // Add one entry per highlighted place. Coordinates are latitude/longitude decimal degrees.
  mapLocations: [] as Array<{
    name: string;
    address: string;
    nameEn?: string;
    nameEl?: string;
    addressEn?: string;
    addressEl?: string;
    lat?: number;
    lng?: number;
    googleMapsUrl?: string;
  }>,
};
