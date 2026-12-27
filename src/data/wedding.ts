export interface WeddingEvent {
  id: string;
  name: string;
  subTitle: string;
  date: string;
  dateISO: string;
  islamicDate: string;
  time: string;
  lunchDetail?: string;
  venue: string;
  address: string;
  city: string;
  state: string;
  country: string;
  mapsSearchUrl: string;
  badge: string;
}

export interface FamilySide {
  side: "bride" | "groom";
  title: string;
  candidateName: string;
  qualifications: string;
  relationshipTitle: string;
  fatherInfo: string | string[];
  brothers?: string[];
  additionalInfo: string;
  issuedBy?: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  caption: string;
  src: string;
  alt: string;
  tag: string;
}

export interface WeddingData {
  bismillahArabic: string;
  bismillahEnglish: string;
  bride: {
    fullName: string;
    qualifications: string;
    shortName: string;
  };
  groom: {
    fullName: string;
    qualifications: string;
    shortName: string;
  };
  monogram: string;
  dateSummary: string;
  islamicDateSummary: string;
  locationSummary: string;
  targetDateTimeISO: string; // Walima target in IST: 2027-01-31T19:00:00+05:30
  mainInvitationMessage: {
    heading: string;
    invitationBy: string;
    body: string;
    eventInvite: string;
  };
  urduInvitation: {
    bismillahUrdu: string;
    heading: string;
    invitationBy: string;
    body: string;
    groomLabel: string;
    groomName: string;
    connector: string;
    brideLabel: string;
    brideName: string;
    eventInvite: string;
    closing: string;
  };
  urduFamilies: {
    eyebrow: string;
    heading: string;
    subtitle: string;
    groom: {
      title: string;
      roleLabel: string;
      name: string;
      sonOfLabel: string;
      fatherName: string;
      unclesLabel: string;
      uncles: string[];
      brothersLabel: string;
      brothers: string[];
      issuedBy: string;
    };
    bride: {
      title: string;
      roleLabel: string;
      name: string;
      daughterOfLabel: string;
      fatherName: string;
      footer: string;
    };
  };
  events: WeddingEvent[];
  families: {
    bride: FamilySide;
    groom: FamilySide;
  };
  closing: {
    title: string;
    duaArabic: string;
    duaTranslation: string;
    message: string;
    compliments: string;
    sbtFamilyCompliments: string;
  };
  shareDetails: {
    title: string;
    messageText: string;
  };
  qrCode: {
    imageSrc: string;
    title: string;
    caption: string;
  };
}
const latitude = 19.440690607377405;
const longitude = 72.81555488675669;
export const weddingData: WeddingData = {
  bismillahArabic: "بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ",
  bismillahEnglish:
    "In the name of Allah, the Most Beneficent, the Most Merciful",
  bride: {
    fullName: "Aiyesha Siddiqua",
    qualifications: "",
    shortName: "Aiyesha",
  },
  groom: {
    fullName: "Shoeb Khan",
    qualifications: "",
    shortName: "Shoeb",
  },
  monogram: "S & A",
  dateSummary: "31 January 2027",
  islamicDateSummary: "23rd Sha'ban 1448 Hijri",
  locationSummary: "Jivdani Shaadi Ground",
  targetDateTimeISO: "2027-01-31T19:00:00+05:30",
  mainInvitationMessage: {
    heading: "Dawat-e-Walima Invitation",
    invitationBy: "Mr. Shamsheer Khan & Family",
    body: "cordially solicit your gracious presence and blessings on the auspicious occasion of the Dawat-e-Walima of their beloved son, Shoeb Khan with Aiyesha Siddiqua.",
    eventInvite:
      "With the blessings of Allah and our families, we invite you to join us for the Dawat-e-Walima.",
  },
  urduInvitation: {
    bismillahUrdu: "اللہ کے نام سے شروع جو نہایت مہربان، نہایت رحم والا ہے",
    heading: "دعوتِ ولیمہ",
    invitationBy: "جناب شمشیر خان و اہلِ خانہ",
    body: "نہایت مسرت اور احترام کے ساتھ آپ کو اپنے پیارے بیٹے، شعیب خان کی عائشہ صدیقہ کے ساتھ دعوتِ ولیمہ کے پرمسرت موقع پر شرکت اور دعاؤں کی پُرخلوص دعوت دیتے ہیں۔",
    groomLabel: "دولہا",
    groomName: "شعیب خان",
    connector: "ہمراہ",
    brideLabel: "دلہن",
    brideName: "عائشہ صدیقہ",
    eventInvite:
      "اللہ تعالیٰ کے فضل و کرم اور ہمارے خاندانوں کی دعاؤں کے ساتھ، آپ کو دعوتِ ولیمہ میں شرکت کی مودبانہ درخواست کی جاتی ہے۔",
    closing: "ان شاء اللہ",
  },
  urduFamilies: {
    eyebrow: "معزز خاندان",
    heading: "ہمارے معزز خاندان",
    subtitle:
      "بزرگوں کے ادب و احترام اور اللہ تعالیٰ کے شکر کے ساتھ، ہمارے خاندان اس بابرکت رشتے کی خوشیوں میں شریک ہیں۔",
    groom: {
      title: "دولہا کا خاندان",
      roleLabel: "دولہا",
      name: "شعیب خان",
      sonOfLabel: "فرزندِ",
      fatherName: "شمشیر خان",
      unclesLabel: "محترم چچا اور تایا جان",
      uncles: ["خورشید قاسمی", "تبریز خان", "توحید خان"],
      brothersLabel: "دولہا کے برادران",
      brothers: ["وسیم خان", "عمران خان", "عامر خان", "آصف خان"],
      issuedBy: "منجانب: شمشیر خان و اہلِ خانہ",
    },
    bride: {
      title: "دلہن کا خاندان",
      roleLabel: "دلہن",
      name: "عائشہ صدیقہ",
      daughterOfLabel: "دخترِ",
      fatherName: "حاجی شمس الحق چودھری",
      footer: "اس بابرکت رشتے کے لیے نیک تمناؤں اور دعاؤں کے ساتھ",
    },
  },

  events: [
    {
      id: "walima",
      name: "Dawat-e-Walima",
      subTitle: "The Joyful Reception",
      date: "Sunday, 31 January 2027",
      dateISO: "2027-01-31",
      islamicDate: "23rd Sha'ban 1448 Hijri",
      time: "7:00 PM onwards",
      venue: "Jivdani Shaadi Ground",
      address: "D-Mart, opposite SBS Global School, Ekvira Darshan, Virar East",
      city: "Vasai-Virar",
      state: "Maharashtra 401305",
      country: "India",
      mapsSearchUrl:
        "https://www.google.com/maps/place/Jivdani+Shaadi+Ground/@19.4405545,72.8129643,17z/data=!3m1!4b1!4m12!1m5!3m4!2zMTnCsDI2JzI2LjUiTiA3MsKwNDgnNTUuOSJF!8m2!3d19.4406805!4d72.8155281!3m5!1s0x3be7a953d40c5a87:0x8fc096c054eea3dd!8m2!3d19.4405545!4d72.8155392!16s%2Fg%2F11yzt87_0y?entry=ttu&g_ep=EgoyMDI2MTEyMi4wIKXMDSoASAFQAw%3D%3D",
      badge: "Walima Reception",
    },
  ],
  families: {
    bride: {
      side: "bride",
      title: "Bride's Family",
      candidateName: "Aiyesha Siddiqua",
      qualifications: "",
      relationshipTitle: "",
      fatherInfo: "Haji Shamsul haque Choudhary",
      additionalInfo: "",
    },
    groom: {
      side: "groom",
      title: "Groom's Family",
      candidateName: "Shoeb Khan",
      qualifications: "",
      relationshipTitle: "Son of Shamsheer Khan",
      fatherInfo: ["Khurshid Qasmi", "Tabraiz Khan", "Tauheed Khan"],
      brothers: ["Wasim Khan", "Imran Khan", "Aamir Khan", "Asif Khan"],
      additionalInfo: "",
      issuedBy: "Cordially Invited by Shamsheer Khan & Family",
    },
  },
  closing: {
    title: "With Heartfelt Gratitude & Duas",
    duaArabic:
      "بَارَكَ اللَّهُ لَكَ وَبَارَكَ عَلَيْكَ وَجَمَعَ بَيْنَكُمَا فِي خَيْرٍ",
    duaTranslation:
      "“May Allah bless you, shower His blessings upon you, and unite you both in goodness.”",
    message:
      "Thank you for being part of our celebration. Your presence and duas mean so much to our families. May Allah bless this union with love, mercy, peace, and barakah.",
    compliments: "With best compliments from Relatives & Friends",
    sbtFamilyCompliments: "With Best Compliments: Khan Family",
  },
  shareDetails: {
    title: "Dawat-e-Walima Invitation — Shoeb & Aiyesha",
    messageText:
      "Dawat-e-Walima Invitation — Shoeb & Aiyesha\n\nDawat-e-Walima: Sunday, 31 January 2027 (23rd Sha'ban 1448 Hijri) at 7:00 PM onwards, Jivdani Shaadi Ground, D-Mart, opposite SBS Global School, Ekvira Darshan, Virar East, Vasai-Virar, Maharashtra 401305.\n\nWe warmly invite you to join us and bless the couple.",
  },
  qrCode: {
    imageSrc: "/images/wedding-qr.png",
    title: "Digital Invitation QR Code",
    caption:
      "Supplied Walima invitation QR code. Scan with your camera or QR reader to view.",
  },
};

export const galleryItems: GalleryItem[] = [
  {
    id: "wedding-artwork",
    title: "Wedding Floral Artwork",
    caption:
      "Commemorative illustrated wedding artwork of Shoeb  & Aiyesha with pink floral wreath and royal crest.",
    src: "/images/wedding-artwork.jpg",
    alt: "Shoeb weds Aiyesha illustrated wedding artwork",
    tag: "Artwork",
  },
  {
    id: "printed-invitation",
    title: "Official Printed Invitation",
    caption:
      "The physical wedding invitation card featuring laser-cut Khan Family filigree cover and royal ivory insert.",
    src: "/images/wedding-qr.png",
    alt: "Photograph of physical printed wedding invitation card",
    tag: "Physical Card",
  },
];
