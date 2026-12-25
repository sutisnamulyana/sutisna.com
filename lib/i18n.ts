export const SITE = 'https://sutisna.com'

// Languages the site shows. Add 'sv' or 'su' once they have posts.
export const SHOWN = ['id', 'en'] as const satisfies readonly Lang[]

export type Lang = 'id' | 'en' | 'sv' | 'su'
export type Topic = 'teknologi' | 'refleksi' | 'swedia' | 'jalan'

interface Texts {
  name: string
  locale: string
  nav: { home: string; blog: string; about: string }
  menu: string
  pickLanguage: string
  dark: string
  light: string
  toTop: string
  contents: string
  latest: string
  allPosts: string
  allLanguages: string
  allTopics: string
  topicsLabel: string
  topics: Record<Topic, string>
  otherPosts: string
  previous: string
  next: string
  share: string
  copyLink: string
  copied: string
  /** Question for an AI tool; the address of the post follows it. */
  askAi: string
  photo: string
  description: string
  about: string
}

export const TEXTS: Record<Lang, Texts> = {
  id: {
    name: 'Indonesia', locale: 'id-ID',
    nav: { home: 'Beranda', blog: 'Blog', about: 'Tentang' },
    menu: 'Menu utama', pickLanguage: 'Pilih bahasa', dark: 'Mode gelap', light: 'Mode terang',
    toTop: 'Kembali ke atas', contents: 'Daftar isi', latest: 'Tulisan terbaru', allPosts: 'Semua tulisan',
    allLanguages: 'Semua bahasa', allTopics: 'Semua', topicsLabel: 'Topik',
    topics: { teknologi: 'Teknologi', refleksi: 'Refleksi', swedia: 'Swedia', jalan: 'Jalan-jalan' },
    otherPosts: 'Tulisan lain', previous: 'Sebelumnya', next: 'Berikutnya', photo: 'Sutisna di tengah salju',
    share: 'Bagikan', copyLink: 'Salin tautan', copied: 'Tersalin', askAi: 'Baca dan ringkas tulisan ini:',
    description: 'Sharing kerja dan kehidupan di Swedia',
    about: 'Hej hej, perkenalkan nama saya Sutisna. Saat ini sedang kerja di Swedia sebagai backend developer di salah satu perusahaan streaming terbesar di Nordic. Saya dan keluarga pindah ke Swedia sejak November 2022. Melalui web/blog ini saya ingin berbagi cerita, tips serta informasi seputar kerja dan kehidupan di Swedia. Jangan lupa follow saya di sosial media ya. Tack så mycket🙏',
  },
  en: {
    name: 'English', locale: 'en-GB',
    nav: { home: 'Home', blog: 'Blog', about: 'About' },
    menu: 'Main menu', pickLanguage: 'Choose language', dark: 'Dark mode', light: 'Light mode',
    toTop: 'Back to top', contents: 'Contents', latest: 'Latest posts', allPosts: 'All posts',
    allLanguages: 'All languages', allTopics: 'All', topicsLabel: 'Topics',
    topics: { teknologi: 'Tech', refleksi: 'Reflections', swedia: 'Sweden', jalan: 'Travel' },
    otherPosts: 'Other posts', previous: 'Previous', next: 'Next', photo: 'Sutisna in the snow',
    share: 'Share', copyLink: 'Copy link', copied: 'Copied', askAi: 'Read and summarise this post:',
    description: 'Sharing work and life in Sweden',
    about: 'Hej hej, my name is Sutisna. I work in Sweden as a backend developer at one of the largest streaming companies in the Nordics. My family and I moved to Sweden in November 2022. On this blog I share stories, tips and information about working and living in Sweden. Don’t forget to follow me on social media. Tack så mycket🙏',
  },
  sv: {
    name: 'Svenska', locale: 'sv-SE',
    nav: { home: 'Hem', blog: 'Blogg', about: 'Om' },
    menu: 'Huvudmeny', pickLanguage: 'Välj språk', dark: 'Mörkt läge', light: 'Ljust läge',
    toTop: 'Till toppen', contents: 'Innehåll', latest: 'Senaste inläggen', allPosts: 'Alla inlägg',
    allLanguages: 'Alla språk', allTopics: 'Alla', topicsLabel: 'Ämnen',
    topics: { teknologi: 'Teknik', refleksi: 'Reflektioner', swedia: 'Sverige', jalan: 'Resor' },
    otherPosts: 'Andra inlägg', previous: 'Föregående', next: 'Nästa', photo: 'Sutisna i snön',
    share: 'Dela', copyLink: 'Kopiera länk', copied: 'Kopierad', askAi: 'Läs och sammanfatta det här inlägget:',
    description: 'Om att arbeta och leva i Sverige',
    about: 'Hej hej, jag heter Sutisna. Jag arbetar i Sverige som backendutvecklare på ett av Nordens största streamingbolag. Jag och min familj flyttade till Sverige i november 2022. På den här bloggen delar jag berättelser, tips och information om att arbeta och leva i Sverige. Glöm inte att följa mig i sociala medier. Tack så mycket🙏',
  },
  su: {
    name: 'Sunda', locale: 'su-ID',
    nav: { home: 'Tepas', blog: 'Blog', about: 'Ngeunaan' },
    menu: 'Menu utama', pickLanguage: 'Pilih basa', dark: 'Mode poék', light: 'Mode caang',
    toTop: 'Balik ka luhur', contents: 'Daptar eusi', latest: 'Tulisan panganyarna', allPosts: 'Sadaya tulisan',
    allLanguages: 'Sadaya basa', allTopics: 'Sadaya', topicsLabel: 'Topik',
    topics: { teknologi: 'Téknologi', refleksi: 'Refleksi', swedia: 'Swédia', jalan: 'Ulin' },
    otherPosts: 'Tulisan séjén', previous: 'Saméméhna', next: 'Saterusna', photo: 'Sutisna di tengah salju',
    share: 'Bagikeun', copyLink: 'Salin tutumbu', copied: 'Geus disalin', askAi: 'Baca sareng ringkeskeun tulisan ieu:',
    description: 'Carita padamelan sareng kahirupan di Swédia',
    about: 'Hej hej, wanoh, nami abdi Sutisna. Ayeuna abdi nuju damel di Swédia salaku backend developer di salah sahiji perusahaan streaming panggedéna di Nordik. Abdi sakulawarga pindah ka Swédia ti saprak Nopémber 2022. Ngalangkungan blog ieu abdi hoyong babagi carita, tips sareng informasi ngeunaan padamelan sareng kahirupan di Swédia. Tong hilap follow abdi di média sosial nya. Tack så mycket🙏',
  },
}

export const TOPIC_IMAGES: Record<Topic, string> = {
  teknologi: '/img/tangkas-perubahan.jpg',
  refleksi: '/img/hattanomics.jpg',
  swedia: '/img/summer.jpg',
  jalan: '/img/jalur-bus-ruwet.jpg',
}
export const TOPICS = Object.keys(TOPIC_IMAGES) as Topic[]

export const SOCIAL = [
  ['Instagram', 'https://www.instagram.com/sutisnamulyana'],
  ['WhatsApp', 'https://wa.me/6281111191998'],
  ['Tiktok', 'https://www.tiktok.com/@sutisnamulyana'],
  ['Youtube', 'https://www.youtube.com/@sutisnamulyana'],
  ['Linkedin', 'https://www.linkedin.com/in/sutisna/'],
  ['Duniawi Podcast', 'https://open.spotify.com/show/49f9TJ6WA21cCKWNQO96NR'],
] as const

/** Address of a page: Indonesian at the root, other languages under their code. */
export function href(lang: Lang, page = ''): string {
  return '/' + [lang === 'id' ? '' : lang, page].filter(Boolean).join('/')
}

export function formatDate(lang: Lang, day: string, style: 'long' | 'short' | 'dayMonth'): string {
  return new Intl.DateTimeFormat(TEXTS[lang].locale, {
    timeZone: 'UTC', day: 'numeric', month: style === 'long' ? 'long' : 'short',
    ...(style !== 'dayMonth' && { year: 'numeric' }),
  }).format(new Date(day)).replace(',', '')
}
