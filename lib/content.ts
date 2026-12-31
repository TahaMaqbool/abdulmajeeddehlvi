import type { Locale } from "@/lib/i18n";

type NavigationCopy = {
  home: string;
  work: string;
  legacy: string;
  recognition: string;
  switchLanguage: string;
};

type Contribution = {
  label: string;
  title: string;
  description: string;
};

type Milestone = {
  year: string;
  title: string;
  description: string;
};

type GalleryCopy = {
  eyebrow: string;
  title: string;
  introduction: string;
  calligraphyHeading: string;
  calligraphyDescription: string;
  photographsHeading: string;
  photographsDescription: string;
  openImage: string;
  closeImage: string;
  previousImage: string;
  nextImage: string;
};

export type SiteCopy = {
  siteName: string;
  shortName: string;
  archiveName: string;
  role: string;
  navigation: NavigationCopy;
  hero: {
    eyebrow: string;
    title: string;
    description: string;
    primaryAction: string;
    secondaryAction: string;
    imageAlt: string;
    signature: string;
  };
  selectedWork: {
    eyebrow: string;
    title: string;
    description: string;
    action: string;
  };
  contributions: {
    eyebrow: string;
    title: string;
    introduction: string;
    items: readonly Contribution[];
  };
  legacy: {
    eyebrow: string;
    title: string;
    paragraphs: readonly string[];
    sourceLabel: string;
    quote: string;
    artworkAlt: string;
    portraitAlt: string;
  };
  recognition: {
    eyebrow: string;
    title: string;
    introduction: string;
    milestones: readonly Milestone[];
  };
  street: {
    eyebrow: string;
    title: string;
    description: string;
    imageAlt: string;
    caption: string;
  };
  gallery: GalleryCopy;
  footer: {
    copyright: string;
    statement: string;
    familyNote: string;
  };
  metadata: {
    homeTitle: string;
    homeDescription: string;
    workTitle: string;
    workDescription: string;
  };
};

const copy = {
  en: {
    siteName: "Abdul Majeed Artist Khushnawees Dehlvi",
    shortName: "Abdul Majeed Dehlvi",
    archiveName: "Abdul Majeed Dehlvi Family Archive",
    role: "Pakistani Nastaliq calligrapher and artist",
    navigation: {
      home: "Home",
      work: "Work",
      legacy: "Life & legacy",
      recognition: "Recognition",
      switchLanguage: "View in Urdu",
    },
    hero: {
      eyebrow: "Pakistani calligrapher and artist",
      title: "Abdul Majeed Artist Khushnawees Dehlvi",
      description:
        "A Karachi-based master of Urdu Nastaliq (1925–1994) whose calligraphy appears in Daily Jang, at Mazar-e-Quaid and on Pakistani currency.",
      primaryAction: "Explore the artwork",
      secondaryAction: "Discover his legacy",
      imageAlt:
        "Portrait of Pakistani calligrapher Abdul Majeed Artist Khushnawees Dehlvi",
      signature: "Letters that became part of a nation",
    },
    selectedWork: {
      eyebrow: "Selected calligraphy",
      title: "A life shaped in line, balance and devotion.",
      description:
        "A selection from the family's surviving collection of original calligraphic works.",
      action: "View the complete collection",
    },
    contributions: {
      eyebrow: "National contributions",
      title: "Letters that live in the nation.",
      introduction:
        "His calligraphy moved beyond the studio and entered Pakistan's shared visual memory.",
      items: [
        {
          label: "01",
          title: "Daily Jang",
          description:
            "He created the enduring masthead of Daily Jang, one of the country's most recognised Urdu newspaper titles.",
        },
        {
          label: "02",
          title: "Mazar-e-Quaid",
          description:
            "His calligraphy appears at the mausoleum of Quaid-e-Azam Muhammad Ali Jinnah in Karachi.",
        },
        {
          label: "03",
          title: "Currency of Pakistan",
          description:
            "His lettering formed part of Pakistani and Middle Eastern currency and official documents.",
        },
      ],
    },
    legacy: {
      eyebrow: "Life and practice",
      title: "A disciplined hand behind public memory.",
      paragraphs: [
        "Abdul Majeed Dehlvi was born in Faizabad in 1925 and died in Karachi on 17 February 1994, according to Tareekh-e-Pakistan.",
        "Abdul Majeed Artist Khushnawees Dehlvi studied under the late calligraphist Yousuf Dehlvi and developed a Nastaliq calligraphy practice spanning fine art, publishing and official design.",
        "In 1954, he was elected life president of the Calligraphists' Union in Karachi. His work included titles for books and magazines, Urdu newspaper mastheads, government documents, monuments and currency.",
        "The collection preserved by his family brings together finished calligraphy with photographs from exhibitions, ceremonies and decades of public service to the art form.",
      ],
      sourceLabel: "Tareekh-e-Pakistan’s biography and 1987 award record",
      quote: "His work was not merely displayed; it became part of everyday national life.",
      artworkAlt: "Original calligraphy by Abdul Majeed Artist Khushnawees Dehlvi",
      portraitAlt: "Abdul Majeed Dehlvi photographed during his professional life",
    },
    recognition: {
      eyebrow: "Honours and milestones",
      title: "A nationally recognised contribution.",
      introduction:
        "Awards, appointments and public commissions chart a career devoted to the preservation and advancement of calligraphy.",
      milestones: [
        {
          year: "1954",
          title: "Life President",
          description:
            "Elected life president of the Calligraphists' Union in Karachi.",
        },
        {
          year: "1958 & 1962",
          title: "International and national recognition",
          description:
            "Received awards associated with King Zahir Shah of Afghanistan and President Muhammad Ayub Khan.",
        },
        {
          year: "1982",
          title: "National Exhibition First Prize",
          description:
            "Awarded first prize at the National Exhibition held in Islamabad during the presidency of General Muhammad Zia-ul-Haq.",
        },
        {
          year: "1983",
          title: "Hamdard Pride of Performance",
          description:
            "Honoured by the Hamdard Foundation of Pakistan, presented by Sindh Chief Minister Syed Ghous Ali Shah.",
        },
        {
          year: "1985",
          title: "Ibn-e-Muqla Award",
          description:
            "Presented in Lahore by Federal Ombudsman Sardar Muhammad Iqbal.",
        },
        {
          year: "1987",
          title: "Pride of Performance — Government of Pakistan",
          description:
            "The national Pride of Performance was announced on 14 August 1987.",
        },
      ],
    },
    street: {
      eyebrow: "A name held by the city",
      title: "Abdul Majeed Dehlvi Road",
      description:
        "Karachi's civic landscape now carries his name, preserving the memory of a calligrapher whose work helped shape the country's visual identity.",
      imageAlt:
        "Street sign in Karachi reading Khattat Abdul Majeed Dehlvi Road in Urdu",
      caption: "The street named in recognition of Abdul Majeed Dehlvi in Karachi.",
    },
    gallery: {
      eyebrow: "The collection",
      title: "The work",
      introduction:
        "Original calligraphy alongside photographs from a life of exhibitions, honours and public contribution.",
      calligraphyHeading: "Calligraphy",
      calligraphyDescription:
        "Surviving works from the family's collection, presented without cropping when opened.",
      photographsHeading: "Life and recognition",
      photographsDescription:
        "Photographs of Abdul Majeed Dehlvi at work, with fellow artists, and at ceremonies marking his contribution.",
      openImage: "Open full image",
      closeImage: "Close full image",
      previousImage: "Previous image",
      nextImage: "Next image",
    },
    footer: {
      copyright:
        "© 2026 Abdul Majeed Artist Khushnawees Dehlvi. All rights reserved.",
      statement: "Preserving the work and public legacy of Abdul Majeed Dehlvi.",
      familyNote: "Maintained by the family of Abdul Majeed Artist Khushnawees Dehlvi.",
    },
    metadata: {
      homeTitle: "Abdul Majeed Dehlvi | Pakistani Nastaliq Calligrapher",
      homeDescription:
        "The family archive of Abdul Majeed Dehlvi (1925–1994), Karachi’s Nastaliq calligrapher behind the Daily Jang masthead and calligraphy at Mazar-e-Quaid.",
      workTitle: "Urdu Calligraphy & Archival Photographs",
      workDescription:
        "Browse original Urdu calligraphy and archival photographs from the family collection of Pakistani Nastaliq calligrapher Abdul Majeed Dehlvi.",
    },
  },
  ur: {
    siteName: "عبدالمجید آرٹسٹ خوش نویس دہلوی",
    shortName: "عبدالمجید دہلوی",
    archiveName: "عبدالمجید دہلوی کا خاندانی ذخیرہ",
    role: "پاکستانی نستعلیق خطاط اور مصور",
    navigation: {
      home: "سرورق",
      work: "فن پارے",
      legacy: "حیات و خدمات",
      recognition: "اعزازات",
      switchLanguage: "View in English",
    },
    hero: {
      eyebrow: "پاکستانی خطاط اور مصور",
      title: "عبدالمجید آرٹسٹ خوش نویس دہلوی",
      description:
        "کراچی سے وابستہ اردو نستعلیق کے استاد (۱۹۲۵ء تا ۱۹۹۴ء) جن کی خطاطی روزنامہ جنگ، مزارِ قائد اور پاکستانی کرنسی پر دیکھی جا سکتی ہے۔",
      primaryAction: "فن پارے دیکھیے",
      secondaryAction: "حیات و خدمات جانیے",
      imageAlt: "پاکستانی خطاط عبدالمجید آرٹسٹ خوش نویس دہلوی کی تصویر",
      signature: "وہ حروف جو قوم کی شناخت کا حصہ بنے",
    },
    selectedWork: {
      eyebrow: "منتخب خطاطی",
      title: "حرف، توازن اور ریاضت سے آراستہ ایک زندگی۔",
      description:
        "خاندان کے پاس محفوظ اصل خطاطی کے فن پاروں میں سے ایک منتخب جھلک۔",
      action: "مکمل مجموعہ دیکھیے",
    },
    contributions: {
      eyebrow: "قومی خدمات",
      title: "وہ حروف جو قوم میں زندہ ہیں۔",
      introduction:
        "ان کی خطاطی فن گاہ تک محدود نہ رہی بلکہ پاکستان کی اجتماعی بصری یادداشت کا حصہ بن گئی۔",
      items: [
        {
          label: "۰۱",
          title: "روزنامہ جنگ",
          description:
            "انہوں نے روزنامہ جنگ کا مستقل عنوان تخلیق کیا، جو ملک کے معروف ترین اردو اخباری عنوانات میں شمار ہوتا ہے۔",
        },
        {
          label: "۰۲",
          title: "مزارِ قائد",
          description:
            "کراچی میں قائداعظم محمد علی جناح کے مزار پر ان کی خطاطی قومی یادگار کا حصہ ہے۔",
        },
        {
          label: "۰۳",
          title: "پاکستانی کرنسی",
          description:
            "پاکستان اور مشرقِ وسطیٰ کی کرنسی اور سرکاری دستاویزات میں ان کے لکھے ہوئے حروف شامل رہے۔",
        },
      ],
    },
    legacy: {
      eyebrow: "حیات اور فنی سفر",
      title: "قومی یادداشت کے پس منظر میں ایک صاحبِ ریاضت قلم۔",
      paragraphs: [
        "تاریخِ پاکستان کے مطابق عبدالمجید دہلوی ۱۹۲۵ء میں فیض آباد میں پیدا ہوئے اور ۱۷ فروری ۱۹۹۴ء کو کراچی میں وفات پائی۔",
        "عبدالمجید آرٹسٹ خوش نویس دہلوی نے خطاط یوسف دہلوی مرحوم سے فنِ خطاطی کی تربیت حاصل کی اور فنونِ لطیفہ، اشاعت اور سرکاری ڈیزائن تک پھیلی ہوئی فنی زندگی بسر کی۔",
        "سن ۱۹۵۴ء میں انہیں کراچی کی انجمنِ خطاطان کا تاحیات صدر منتخب کیا گیا۔ کتب و رسائل کے عنوانات، اردو اخبارات، سرکاری دستاویزات، قومی یادگاریں اور کرنسی ان کے وسیع کام میں شامل ہیں۔",
        "خاندان کے پاس محفوظ اس مجموعے میں اصل خطاطی کے ساتھ نمائشوں، تقاریب اور فنِ خطاطی کے لیے ان کی طویل خدمات کی تصاویر بھی شامل ہیں۔",
      ],
      sourceLabel: "تاریخِ پاکستان میں سوانح اور ۱۹۸۷ء کے صدارتی اعزاز کا اندراج",
      quote: "ان کا فن صرف نمائشوں میں نہیں رہا؛ وہ قومی زندگی کے روزمرہ منظرنامے کا حصہ بن گیا۔",
      artworkAlt: "عبدالمجید آرٹسٹ خوش نویس دہلوی کا اصل خطاطی کا فن پارہ",
      portraitAlt: "عبدالمجید دہلوی اپنی پیشہ ورانہ زندگی کے دوران",
    },
    recognition: {
      eyebrow: "اعزازات اور سنگِ میل",
      title: "قومی سطح پر تسلیم شدہ فنی خدمت۔",
      introduction:
        "اعزازات، ذمہ داریاں اور قومی منصوبے ایک ایسی فنی زندگی کی گواہی دیتے ہیں جو خطاطی کے تحفظ اور فروغ کے لیے وقف رہی۔",
      milestones: [
        {
          year: "۱۹۵۴",
          title: "تاحیات صدر",
          description: "کراچی کی انجمنِ خطاطان کے تاحیات صدر منتخب ہوئے۔",
        },
        {
          year: "۱۹۵۸ اور ۱۹۶۲",
          title: "ملکی و بین الاقوامی پذیرائی",
          description:
            "افغانستان کے شاہ ظاہر شاہ اور صدرِ پاکستان محمد ایوب خان سے منسوب اعزازات حاصل کیے۔",
        },
        {
          year: "۱۹۸۲",
          title: "قومی نمائش میں اوّل انعام",
          description:
            "جنرل محمد ضیاء الحق کے عہدِ صدارت میں اسلام آباد کی قومی نمائش میں اوّل انعام حاصل کیا۔",
        },
        {
          year: "۱۹۸۳",
          title: "ہمدرد حسنِ کارکردگی اعزاز",
          description:
            "ہمدرد فاؤنڈیشن پاکستان کی جانب سے اعزاز ملا، جسے وزیرِ اعلیٰ سندھ سید غوث علی شاہ نے پیش کیا۔",
        },
        {
          year: "۱۹۸۵",
          title: "ابنِ مقلہ ایوارڈ",
          description:
            "لاہور میں وفاقی محتسب سردار محمد اقبال نے ابنِ مقلہ ایوارڈ پیش کیا۔",
        },
        {
          year: "۱۹۸۷",
          title: "صدارتی تمغۂ حسنِ کارکردگی — حکومتِ پاکستان",
          description: "قومی اعزاز کا اعلان ۱۴ اگست ۱۹۸۷ء کو کیا گیا۔",
        },
      ],
    },
    street: {
      eyebrow: "شہر میں محفوظ ایک نام",
      title: "خطاط عبدالمجید دہلوی روڈ",
      description:
        "کراچی کی ایک سڑک اب ان کے نام سے منسوب ہے، جو اس خطاط کی یاد کو شہر میں زندہ رکھتی ہے جس کے فن نے ملک کی بصری شناخت پر اثر چھوڑا۔",
      imageAlt: "کراچی میں خطاط عبدالمجید دہلوی روڈ کا اردو سائن بورڈ",
      caption: "کراچی میں عبدالمجید دہلوی کے نام سے منسوب سڑک۔",
    },
    gallery: {
      eyebrow: "مجموعۂ فن",
      title: "فن پارے",
      introduction:
        "اصل خطاطی کے ساتھ نمائشوں، اعزازات اور قومی خدمات سے بھرپور زندگی کی تصاویر۔",
      calligraphyHeading: "خطاطی",
      calligraphyDescription:
        "خاندان کے پاس محفوظ فن پارے، جنہیں کھولنے پر مکمل اور بغیر تراشے دکھایا گیا ہے۔",
      photographsHeading: "حیات اور اعزازات",
      photographsDescription:
        "عبدالمجید دہلوی کی کام کرتے ہوئے، اہلِ فن کے ساتھ اور ان کی خدمات کے اعتراف میں منعقدہ تقاریب کی تصاویر۔",
      openImage: "مکمل تصویر کھولیے",
      closeImage: "مکمل تصویر بند کیجیے",
      previousImage: "پچھلی تصویر",
      nextImage: "اگلی تصویر",
    },
    footer: {
      copyright: "© ۲۰۲۶ عبدالمجید آرٹسٹ خوش نویس دہلوی۔ جملہ حقوق محفوظ ہیں۔",
      statement: "عبدالمجید دہلوی کے فن اور قومی خدمات کی یاد کو محفوظ کرتے ہوئے۔",
      familyNote: "عبدالمجید آرٹسٹ خوش نویس دہلوی کے خاندان کی جانب سے محفوظ کردہ۔",
    },
    metadata: {
      homeTitle: "عبدالمجید آرٹسٹ خوش نویس دہلوی | پاکستانی نستعلیق خطاط",
      homeDescription:
        "کراچی کے نستعلیق خطاط عبدالمجید دہلوی (۱۹۲۵ء تا ۱۹۹۴ء) کا خاندانی ذخیرہ۔ ان کی خطاطی روزنامہ جنگ کی لوح اور مزارِ قائد پر دیکھی جا سکتی ہے۔",
      workTitle: "خطاطی اور تصاویر",
      workDescription:
        "پاکستانی خطاط عبدالمجید دہلوی کی اصل خطاطی اور ان کی نمائشوں، اعزازات اور فنی زندگی کی تصاویر دیکھیے۔",
    },
  },
} satisfies Record<Locale, SiteCopy>;

export function getCopy(locale: Locale): SiteCopy {
  return copy[locale];
}

const calligraphyImageIds = [
  1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18,
] as const;

const photographImageIds = [
  19, 20, 21, 22, 23, 24, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36,
  37, 38, 39, 40, 41, 42, 43, 44, 45, 46, 47, 48, 49, 50, 51, 52, 53, 54,
  55, 56, 57, 58, 60, 61, 62, 64, 65, 66, 67, 68, 69, 71, 72, 73, 74, 75,
  76, 77, 78, 79, 80, 81, 82, 84,
] as const;

export type MediaKind = "calligraphy" | "photograph";

function createMediaItem(kind: MediaKind, imageId: number) {
  return {
    imageId,
    kind,
    src: `/images/artworks/${imageId}.jpg`,
  };
}

export type MediaItem = ReturnType<typeof createMediaItem>;

export const calligraphyItems = calligraphyImageIds.map((imageId) =>
  createMediaItem("calligraphy", imageId),
);

export const photographItems = photographImageIds.map((imageId) =>
  createMediaItem("photograph", imageId),
);

export const mediaItems = [...calligraphyItems, ...photographItems];

export const selectedItems = calligraphyItems.slice(0, 6);

export function getMediaAlt(
  locale: Locale,
  item: MediaItem,
  position: number,
): string {
  if (locale === "ur") {
    return item.kind === "calligraphy"
      ? `عبدالمجید دہلوی کی خطاطی، فن پارہ نمبر ${position}`
      : `عبدالمجید دہلوی کی حیات اور اعزازات سے متعلق تصویر نمبر ${position}`;
  }

  return item.kind === "calligraphy"
    ? `Calligraphy by Abdul Majeed Artist Khushnawees Dehlvi, work ${position}`
    : `Photograph from the life and recognition of Abdul Majeed Dehlvi, image ${position}`;
}
