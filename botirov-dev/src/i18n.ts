export type Lang = 'uz' | 'en'
export const copy = {
  uz: {
    nav: ['BOSH SAHIFA', 'MEN HAQIMDA', 'LOYIHALAR', 'KO‘NIKMALAR', 'XIZMATLAR', 'ALOQA'],
    enter: 'TAJRIBAGA KIRISH', skip: 'KIRISHNI O‘TKAZISH', available: 'YANGI LOYIHALAR UCHUN OCHIQ',
    eyebrow: 'RAQAMLI TAJRIBALAR YARATUVCHISI',
    headline: 'KELAJAKNI YARATAMIZ,\\nHAR BIR RAQAMLI TAJRIBA BILAN.',
    intro: 'Men kreativlik, funksionallik va texnologiyani birlashtirgan zamonaviy veb-saytlar hamda interaktiv interfeyslar yarataman.',
    explore: 'OLAMIMNI KASHF ETING', connect: 'BOG‘LANISH',
    scroll: 'PASTGA HARAKATLANING', aboutTag: '01 / INSON OMILI',
    aboutTitle: 'KOD ORTIDAGI\\nINSON.', aboutBody: 'Men O‘zbekistondan bo‘lgan dasturchiman. G‘oyalarni foydali raqamli tajribalarga aylantirishni yoqtiraman. Veb-ishlab chiqish, interaktiv interfeyslar, avtomatlashtirish va texnologik mahsulotlar yaratishga qiziqaman. Doimiy o‘rganish va tajriba orqali mahoratimni oshirib boryapman.',
    location: 'JOYlashuv', focus: 'YO‘NALISH', languages: 'TILLAR', goal: 'HOZIRGI MAQSAD',
    locationV: 'O‘zbekiston', focusV: 'Veb-ishlab chiqish', languagesV: 'O‘zbek / Ingliz / Rus', goalV: 'Full-Stack dasturchi bo‘lish',
    projectsTag: '02 / RAQAMLI ARTEFAKTLAR', projectsTitle: 'G‘OYALARIMNING\\nRAQAMLI IZLARI.',
    projectOpen: 'LOYIHANI KO‘RISH', preview: 'LOYIHA PREVYUSI', projectNote: 'Haqiqiy loyiha tafsilotlari va texnologiyalar mavjud ma’lumotlar asosida ko‘rsatilgan.',
    skillsTag: '03 / TEXNOLOGIYALAR', skillsTitle: 'MENING\\nKONSTELLATSIYAM.', skillsHint: 'Tugunni tanlang — qisqa izohni ko‘ring.',
    servicesTag: '04 / IMKONIYATLAR', servicesTitle: 'G‘OYADAN RAQAMLI\\nHAQIQATGACHA.',
    services: [
      ['VEB-SAYT ISHLAB CHIQISH', 'Zamonaviy, moslashuvchan va turli qurilmalarda qulay ishlaydigan veb-saytlar.'],
      ['LANDING PAGE', 'Mahsulot yoki xizmatni aniq va ta’sirli taqdim etishga yo‘naltirilgan sahifalar.'],
      ['SAYTNI TAKOMILLASHTIRISH', 'Moslashuvchanlikni tuzatish, interfeysni yaxshilash va xatolarni bartaraf etish.'],
      ['TELEGRAM BOTLAR', 'Foydali Telegram botlari va kundalik jarayonlarni avtomatlashtirish.'],
      ['HUJJAT VA TAQDIMOTLAR', 'Tartibli Word, Excel hujjatlari va professional taqdimotlar.']
    ],
    contactTag: '05 / BOG‘LANISH', contactTitle: 'KELING, BIRGALIKDA\\nAJOYIB NARSA YARATAMIZ.',
    contactBody: 'G‘oyangiz yoki loyihangiz bormi? Uni qanday amalga oshirishni birgalikda muhokama qilamiz.',
    telegram: 'TELEGRAM ORQALI YOZING', socials: 'BOSHQA KANALLAR', footer: 'BARCHA HUQUQLAR HIMOYALANGAN.',
    details: 'Tafsilotlar', close: 'YOPISH', tech: 'TEXNOLOGIYALAR', status: 'HOLAT', concept: 'KONSEPT',
    soundOn: 'OVOZ YOQILDI', soundOff: 'OVOZ O‘CHIQ', top: 'YUQORIGA'
  },
  en: {
    nav: ['HOME', 'ABOUT', 'PROJECTS', 'SKILLS', 'SERVICES', 'CONTACT'],
    enter: 'ENTER EXPERIENCE', skip: 'SKIP INTRO', available: 'OPEN FOR NEW PROJECTS',
    eyebrow: 'BUILDER OF DIGITAL EXPERIENCES',
    headline: 'BUILDING THE FUTURE,\\nONE DIGITAL EXPERIENCE AT A TIME.',
    intro: 'I create modern websites and interactive interfaces that bring creativity, functionality, and technology together.',
    explore: 'EXPLORE MY WORLD', connect: 'LET’S CONNECT',
    scroll: 'SCROLL TO EXPLORE', aboutTag: '01 / THE HUMAN FACTOR',
    aboutTitle: 'THE MIND BEHIND\\nTHE MACHINE.', aboutBody: 'I am a developer from Uzbekistan who enjoys transforming ideas into useful digital experiences. My interests include web development, interactive interfaces, automation, and building technology products. I keep improving through continuous learning and experimentation.',
    location: 'LOCATION', focus: 'FOCUS', languages: 'LANGUAGES', goal: 'CURRENT GOAL',
    locationV: 'Uzbekistan', focusV: 'Web Development', languagesV: 'Uzbek / English / Russian', goalV: 'Becoming a Full-Stack Developer',
    projectsTag: '02 / DIGITAL ARTIFACTS', projectsTitle: 'DIGITAL TRACES\\nOF MY IDEAS.',
    projectOpen: 'EXPLORE PROJECT', preview: 'PROJECT PREVIEW', projectNote: 'Project details and technologies are shown only where information is available.',
    skillsTag: '03 / TECHNOLOGIES', skillsTitle: 'MY TECHNOLOGY\\nCONSTELLATION.', skillsHint: 'Select a node to reveal a short description.',
    servicesTag: '04 / WHAT I CAN BUILD', servicesTitle: 'FROM IDEAS TO\\nDIGITAL REALITY.',
    services: [
      ['WEBSITE DEVELOPMENT', 'Modern, responsive websites that work beautifully across devices.'],
      ['LANDING PAGE DEVELOPMENT', 'Focused pages that present a product or service with clarity.'],
      ['WEBSITE IMPROVEMENTS', 'Responsive fixes, interface improvements, and bug fixing.'],
      ['TELEGRAM BOT DEVELOPMENT', 'Useful Telegram bot experiences and workflow automation.'],
      ['DOCUMENTS & PRESENTATIONS', 'Well-structured Word and Excel documents and professional presentations.']
    ],
    contactTag: '05 / CONNECTION', contactTitle: 'LET’S CREATE\\nSOMETHING EXTRAORDINARY.',
    contactBody: 'Have an idea or a project in mind? Let’s discuss how we can bring it to life.',
    telegram: 'MESSAGE ON TELEGRAM', socials: 'OTHER CHANNELS', footer: 'ALL RIGHTS RESERVED.',
    details: 'Details', close: 'CLOSE', tech: 'TECHNOLOGIES', status: 'STATUS', concept: 'CONCEPT',
    soundOn: 'SOUND ON', soundOff: 'SOUND OFF', top: 'BACK TO TOP'
  }
} as const