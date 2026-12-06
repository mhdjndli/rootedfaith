import { guidePosts } from "./blog-posts-guides";

export interface BlogFAQ {
  q: string;
  a: string;
}

export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  metaDescription: string;
  image: string;
  date: string;
  /** Last substantial content update, shown as "Updated …" and used for dateModified. */
  updated?: string;
  category: string;
  relatedSlugs: string[];
  faqs: BlogFAQ[];
  /** Shorter <title> for search results (~50 chars); falls back to title. */
  seoTitle?: string;
  /** Content language; defaults to English. */
  lang?: "en" | "fr";
  /** True for designed 1600×900 covers with a headline baked in (shown un-cropped, no overlay). */
  imageHasText?: boolean;
  imageAlt?: string;
  keywords?: string[];
}

const corePosts: BlogPost[] = [
  {
    slug: "islamic-schools-near-me-ottawa",
    seoTitle: "Islamic Schools Near Me in Ottawa, by Neighbourhood",
    title: "Islamic Schools Near Me: Ottawa Neighbourhood-by-Neighbourhood Guide (2026/27)",
    excerpt:
      "Nepean, Barrhaven, Kanata, Stittsville, South Keys, Orléans: every full-time Islamic school, Muslim preschool, and weekend program in Ottawa, grouped by area so you can see what is actually close to home.",
    metaDescription:
      "Find Islamic schools near you in Ottawa: full-time schools, Muslim preschools, and weekend Quran programs in Nepean, Barrhaven, Kanata, Stittsville, and Orléans.",
    image: "/gallery/IMG_1816.jpg",
    date: "October 26, 2026",
    category: "Choosing a School",
    relatedSlugs: ["islamic-schools-in-ottawa-guide", "muslim-daycare-ottawa-guide", "junior-kindergarten-ottawa-guide"],
    faqs: [
      {
        q: "Is there an Islamic school near me in Ottawa?",
        a: "Most likely. Ottawa has full-time Islamic schools in Nepean (Ottawa Islamic School, Ummaty School, Abraar Elementary, Rooted Faith Islamic Academy), the west end and Bells Corners (Abraar Secondary, Al-Furqan, Tarbiyah Learning Academy), Stittsville (Marifah School, Fitra School), Barrhaven (SNMC Albushra School), Hunt Club (Ahlul Bayt Islamic School), St. Laurent Blvd (Islamic Montessori Academy), and Orléans (Jamia Islamia), plus weekend programs across the city.",
      },
      {
        q: "Is there an Islamic school in Kanata?",
        a: "We could not find a full-time Islamic school in Kanata itself as of October 2026. Kanata families typically choose full-time schools in Stittsville, Bells Corners, or the west end, and the Kanata Muslim Association runs Hikmah Saturday School and an evening Quran school at 351 Sandhill Rd.",
      },
      {
        q: "Is there an Islamic school in Barrhaven?",
        a: "Yes. SNMC Albushra School at 3020 Woodroffe Ave offers JK to Grade 6 with Quran, Arabic, and French. Barrhaven families are also close to several Nepean schools, including Rooted Faith Islamic Academy's Islamic preschool, JK and SK at 900 Dynes Rd, just off Prince of Wales Dr.",
      },
      {
        q: "Is there an Islamic school in Orléans?",
        a: "Yes. Jamia Islamia at 3555 St Joseph Blvd offers JK to Grade 8. Masjid Bilal also runs a weekday-evening and weekend Quran program in the east end, and free Saturday Arabic classes run at Fallingbrook Community Elementary and St. Matthew High School.",
      },
    ],
  },
  {
    slug: "junior-kindergarten-ottawa-guide",
    seoTitle: "Junior Kindergarten in Ottawa: 2027 Parent Guide",
    title: "Junior Kindergarten in Ottawa: Age Cutoffs, Registration & Choosing a School",
    excerpt:
      "Your child turns four next year and suddenly everyone is asking where they will go for JK. Here is how kindergarten works in Ontario, when Ottawa boards open registration, what private options exist, and how to choose with confidence.",
    metaDescription:
      "Starting JK in Ottawa in 2027? Ontario age cutoffs, when Ottawa boards open registration, public vs. private options, and what to ask on every tour.",
    image: "/gallery/IMG_1812.jpg",
    date: "October 12, 2026",
    category: "Choosing a School",
    relatedSlugs: ["islamic-schools-in-ottawa-guide", "ottawa-islamic-school-fees-explained", "preparing-your-child-for-grade-1", "a-day-at-rooted-faith"],
    faqs: [
      {
        q: "What age does a child start Junior Kindergarten in Ottawa?",
        a: "In Ontario, a child starts Junior Kindergarten (JK) in September of the year they turn four, as long as they turn four by December 31 of that year. Senior Kindergarten (SK) follows the next year, the year they turn five. A child born anytime in 2023 starts JK in September 2027.",
      },
      {
        q: "Is kindergarten mandatory in Ontario?",
        a: "No. Compulsory school attendance in Ontario begins at age six, so JK and SK are optional. In practice, the vast majority of Ottawa families enrol their children in kindergarten, either at a public or Catholic board school or at a private school.",
      },
      {
        q: "When does kindergarten registration open in Ottawa?",
        a: "Ottawa's public and Catholic school boards usually open kindergarten registration in the winter for the following September, and you register at the school designated for your home address. Check each board's website for the exact dates each year. Private schools set their own timelines; Rooted Faith accepts applications year-round, and applying early gives you the best chance of a spot.",
      },
      {
        q: "Can my child do JK at a private school and then move to a public school?",
        a: "Yes, and many families do. Because Rooted Faith's program is aligned with Ontario's Kindergarten Program, children can move to a public, Catholic, private, or Islamic school for SK or Grade 1 without falling behind.",
      },
    ],
  },
  {
    slug: "ecole-islamique-ottawa",
    seoTitle: "École islamique à Ottawa : maternelle et arabe",
    lang: "fr",
    title: "École islamique à Ottawa : maternelle et jardin d’enfants avec arabe et Coran",
    excerpt:
      "Vous cherchez une école islamique à Ottawa pour votre enfant de 4 ou 5 ans? Voici comment fonctionne Rooted Faith Islamic Academy : immersion quotidienne en arabe, Coran, approche inspirée de Montessori et programme aligné sur celui de l’Ontario.",
    metaDescription:
      "École islamique à Ottawa pour les 4 et 5 ans : maternelle et jardin d’enfants avec arabe quotidien, Coran et approche inspirée de Montessori.",
    image: "/gallery/IMG_1813.jpg",
    date: "October 12, 2026",
    category: "En français",
    relatedSlugs: ["islamic-schools-in-ottawa-guide", "why-early-arabic-immersion-matters", "ottawa-islamic-school-fees-explained", "junior-kindergarten-ottawa-guide"],
    faqs: [
      {
        q: "Y a-t-il une école islamique pour les enfants de 4 et 5 ans à Ottawa?",
        a: "Oui. Rooted Faith Islamic Academy offre la maternelle (JK, 4 ans) et le jardin d’enfants (SK, 5 ans) au 900, chemin Dynes, à Ottawa, ainsi qu’un préscolaire islamique pour les 2,5 à 4 ans. Le programme combine l’immersion quotidienne en arabe, le Coran, les études islamiques et une approche inspirée de Montessori, en accord avec le programme de maternelle et de jardin d’enfants de l’Ontario.",
      },
      {
        q: "Dans quelle langue l’enseignement est-il donné?",
        a: "En arabe et en anglais. L’arabe est utilisé chaque jour pour le cercle du matin, les routines, les chansons et les histoires; l’anglais sert à la littératie et à la numératie. L’enseignement n’est pas offert en français. Une famille francophone peut choisir Rooted Faith pour que son enfant apprenne l’arabe tout en gardant le français à la maison.",
      },
      {
        q: "Combien coûte Rooted Faith Islamic Academy?",
        a: "Les droits de scolarité sont de 690 $ par mois, facturés sur 10 mois (de septembre à juin), plus des frais annuels de ressources et de fournitures de 190 $ pour la maternelle et le jardin d’enfants. Une réduction est offerte aux familles qui inscrivent plus d’un enfant.",
      },
      {
        q: "Mon enfant doit-il déjà parler arabe?",
        a: "Non. Il n’est pas nécessaire de parler arabe à la maison. Les jeunes enfants apprennent la langue naturellement grâce à l’immersion quotidienne, aux chansons et aux activités pratiques. Vous n’avez pas besoin d’enseigner l’arabe vous-même.",
      },
    ],
  },
  {
    slug: "why-choose-rooted-faith-islamic-academy",
    seoTitle: "Why Choose Rooted Faith Islamic Academy in Ottawa?",
    title: "Why Choose Rooted Faith Islamic Academy? An Honest Look at Our Preschool, JK and SK",
    excerpt:
      "Choosing a school is one of the biggest decisions a Muslim family makes. Here is an honest, detailed look at what Rooted Faith Islamic Academy offers: faith, Arabic, Montessori-inspired learning, and Ontario curriculum alignment, all under one roof.",
    metaDescription:
      "Why choose Rooted Faith Islamic Academy in Ottawa? Our Islamic preschool, JK and SK: daily Arabic, Quran, Montessori-inspired learning, Ontario curriculum, tuition, and daily schedule.",
    image: "/gallery/IMG_3075.jpg",
    date: "August 31, 2026",
    category: "Choosing a School",
    relatedSlugs: ["islamic-schools-in-ottawa-guide", "ottawa-islamic-school-fees-explained", "junior-kindergarten-ottawa-guide"],
    faqs: [
      {
        q: "What ages does Rooted Faith Islamic Academy accept?",
        a: "Rooted Faith offers a full-day Islamic preschool for ages 2.5 to 4, and Junior Kindergarten (JK) and Senior Kindergarten (SK) for ages 4 and 5. Children should turn 4 by December 31 of the school year for JK.",
      },
      {
        q: "How much does Rooted Faith Islamic Academy cost?",
        a: "Tuition is $690 per month for preschool, JK and SK, billed September through June (10 months), which works out to $6,900 in tuition per school year. Kindergarten also has a $190 annual resource and supplies fee, and there is a sibling discount.",
      },
      {
        q: "Do children need to speak Arabic to enrol at Rooted Faith?",
        a: "No. Our daily Arabic immersion approach is designed so children who do not hear Arabic at home can pick up the language through songs, routines, stories, and play. No prior Arabic is needed.",
      },
      {
        q: "Will my child be ready for Grade 1 after Rooted Faith?",
        a: "That is what the program is built for. Our JK/SK program is aligned with Ontario's Kindergarten Program and teaches to the same expectations, so children are prepared to move into Grade 1 at any Ontario school: public, Catholic, private, or Islamic.",
      },
    ],
  },
  {
    slug: "why-early-arabic-immersion-matters",
    title: "Why Early Arabic Immersion Matters for Your Child",
    excerpt:
      "Children between ages 3 and 6 are in a critical window for language acquisition. At Rooted Faith, we build on this natural ability by immersing children in Arabic every single day.",
    metaDescription:
      "Why early Arabic immersion matters: stronger cognitive skills, deeper identity, and a lifelong connection to the Quran. How Rooted Faith, an Ottawa Islamic kindergarten, does it.",
    image: "/gallery/IMG_1809.jpg",
    date: "March 15, 2026",
    category: "Arabic Language",
    relatedSlugs: ["montessori-meets-islamic-values", "a-day-at-rooted-faith", "arabic-immersion-kindergarten", "bilingual-arabic-english-kindergarten"],
    faqs: [
      {
        q: "Does my child need to speak Arabic at home to succeed at Rooted Faith?",
        a: "Not at all. Our immersion environment is designed to teach Arabic naturally through daily routines, songs, and hands-on activities. Children absorb the language just by being in the classroom every day.",
      },
      {
        q: "How quickly will my child start speaking Arabic?",
        a: "Young children often start using simple Arabic greetings, numbers, and classroom vocabulary within the first few weeks. By the end of the first term, our aim is for children to be counting in Arabic, using common phrases, and singing Arabic songs at home.",
      },
      {
        q: "Will learning Arabic slow down my child's English development?",
        a: "Research consistently shows that bilingual children do not fall behind in their primary language. In fact, learning a second language strengthens cognitive flexibility, problem-solving, and literacy skills in both languages. Our program is fully aligned with Ontario's Kindergarten Program for English literacy.",
      },
      {
        q: "What Arabic skills will my child have by the end of Senior Kindergarten?",
        a: "Our goal is that by the end of SK, children can recognize Arabic letters in all three positions (initial, medial, final), hold a simple conversation with a teacher or peer, understand classroom instructions in Arabic, and recite short surahs from Juz Amma with confidence.",
      },
    ],
  },
  {
    slug: "montessori-meets-islamic-values",
    title: "How Montessori-Inspired Learning Aligns with Islamic Tarbiyah",
    excerpt:
      "The Montessori method and Islamic tarbiyah share a beautiful common ground: both place deep respect for the child at the center of education.",
    metaDescription:
      "How Rooted Faith Islamic Academy combines Montessori-inspired methods with Islamic tarbiyah to nurture the whole child. Our approach in Ottawa, explained.",
    image: "/gallery/IMG_1805.jpg",
    date: "February 28, 2026",
    category: "Our Approach",
    relatedSlugs: ["islamic-montessori-school-ottawa", "building-islamic-identity-in-early-years", "a-day-at-rooted-faith"],
    faqs: [
      {
        q: "Is Rooted Faith a certified Montessori school?",
        a: "Rooted Faith is Montessori-inspired, not a certified Montessori school. We adopt the elements of the Montessori method that best serve our students, including the prepared environment, hands-on materials, long work cycles, and respect for the child's pace. We combine these with Ontario's Kindergarten Program and our Islamic curriculum.",
      },
      {
        q: "What does a 'prepared environment' look like at Rooted Faith?",
        a: "Our classroom features child-sized furniture, open shelves with materials organized by subject area, defined zones for quiet work, circle time, art, and movement, and natural light. Every material is placed at the child's level so they can choose their work independently.",
      },
      {
        q: "How does tarbiyah differ from conventional education?",
        a: "Tarbiyah is the Islamic concept of holistic nurturing: developing the body, mind, heart, and soul together. Unlike conventional education that focuses primarily on academics, tarbiyah emphasizes character (adab), spiritual awareness, and the child's relationship with Allah alongside intellectual growth.",
      },
      {
        q: "Can my child transition from Rooted Faith to a public school for Grade 1?",
        a: "Yes. Our JK/SK curriculum is aligned with Ontario's Kindergarten Program and works toward the same provincial expectations, so children can move into Grade 1 at a public, Catholic, private, or Islamic school.",
      },
    ],
  },
  {
    slug: "a-day-at-rooted-faith",
    seoTitle: "A Day at Rooted Faith Islamic Academy, Ottawa",
    title: "A Day at Rooted Faith: From Drop-Off to Pick-Up",
    excerpt:
      "Parents often ask what their child will actually do all day. Here is a walk-through of a typical day at Rooted Faith so you can picture what your child's experience will be.",
    metaDescription:
      "A detailed look at a typical day at Rooted Faith Islamic Academy's preschool and kindergarten in Ottawa. From morning duas to outdoor play, see how your child spends their day.",
    image: "/gallery/IMG_1800.jpg",
    date: "February 10, 2026",
    category: "Daily Life",
    relatedSlugs: ["preparing-your-child-for-grade-1", "why-early-arabic-immersion-matters", "first-week-of-jk-tips", "classdojo-parent-guide"],
    faqs: [
      {
        q: "What time does drop-off and pick-up happen?",
        a: "Drop-off is between 8:45 and 9:00 AM. The school day runs from 9:00 AM to 4:00 PM. Pick-up is from 4:00 to 4:15 PM. We ask all families to be punctual so we can begin our morning circle together.",
      },
      {
        q: "Does my child need to bring lunch?",
        a: "Yes, families send a packed lunch and two healthy snacks each day. Rooted Faith is a nut-free facility. All food must be halal. We practice bismillah before eating and adab at the table as part of our daily routine.",
      },
      {
        q: "How do I know what my child did during the day?",
        a: "We use ClassDojo as our parent communication platform. Every parent receives their own ClassDojo account where you will see daily photos, videos, and updates from the classroom. You can also message your child's teacher directly at any time.",
      },
      {
        q: "What happens if my child is not used to a full-day program?",
        a: "Our daily rhythm includes a balance of active and quiet periods, including a rest time after lunch for children who need it. The Montessori-inspired structure gives children the predictability they need to feel safe, while allowing enough flexibility to follow their curiosity.",
      },
    ],
  },
  {
    slug: "preparing-your-child-for-grade-1",
    title: "How Rooted Faith Prepares Your Child for a Confident Start in Grade 1",
    excerpt:
      "One of the most common questions parents ask is: will my child be ready for Grade 1? Here is exactly how our JK/SK program works toward that.",
    metaDescription:
      "How Rooted Faith's Ontario-aligned curriculum, Montessori-inspired methods, and Arabic immersion prepare children for a confident transition to Grade 1 in any Ottawa school.",
    image: "/gallery/IMG_1798.jpg",
    date: "January 22, 2026",
    category: "Academics",
    relatedSlugs: ["a-day-at-rooted-faith", "montessori-meets-islamic-values", "ontario-kindergarten-program-explained", "kindergarten-report-card-ontario"],
    faqs: [
      {
        q: "Is Rooted Faith's curriculum aligned with Ontario standards?",
        a: "Yes. Our JK/SK curriculum is aligned with Ontario's Kindergarten Program. We teach to all four frames of learning: Belonging and Contributing, Self-Regulation and Well-Being, Demonstrating Literacy and Mathematics Behaviours, and Problem Solving and Innovating.",
      },
      {
        q: "What academic skills will my child have by the end of SK?",
        a: "Our goals for the end of Senior Kindergarten are that children can read simple English sentences, write their name and short words, count and work with numbers to 50, recognize Arabic letters in all three positions, recite 7 to 10 short surahs, and hold a simple conversation in Arabic. Every child moves at their own pace.",
      },
      {
        q: "Will my child be behind in English because of the Arabic focus?",
        a: "No. Research shows that bilingual education strengthens, not weakens, literacy in the primary language. Our English literacy and numeracy instruction follows Ontario's curriculum expectations, so your child will be fully prepared for Grade 1 English standards.",
      },
      {
        q: "Where can children go for Grade 1 after Rooted Faith?",
        a: "Rooted Faith runs preschool, JK and SK, so families choose a Grade 1 school for after SK. Because the program follows Ontario's Kindergarten Program expectations, children can move into public, Catholic, private, or Islamic schools across Ottawa. We are happy to talk through options with you during SK.",
      },
    ],
  },
  {
    slug: "building-islamic-identity-in-early-years",
    title: "Building a Strong Islamic Identity in the Early Years",
    excerpt:
      "The years between 4 and 6 are when children begin to form their sense of self. At Rooted Faith, we believe this is the right time to plant the seeds of a joyful, confident Islamic identity.",
    metaDescription:
      "How Rooted Faith Islamic Academy nurtures a joyful Islamic identity in young children through daily duas, Quran, stories of the Prophets, and adab.",
    image: "/gallery/IMG_1804.jpg",
    date: "January 5, 2026",
    category: "Islamic Education",
    relatedSlugs: ["montessori-meets-islamic-values", "a-day-at-rooted-faith", "why-early-arabic-immersion-matters", "islamic-school-vs-public-school-ontario"],
    faqs: [
      {
        q: "Is Rooted Faith affiliated with a specific mosque or school of thought?",
        a: "Rooted Faith is independent and welcomes Muslim families from all backgrounds. Our Islamic Studies curriculum focuses on the shared fundamentals: the pillars of Islam and iman, stories of the Prophets, the beautiful names of Allah, adab, and Quran recitation, all taught in a way that honors the diversity of our ummah.",
      },
      {
        q: "How much Quran will my child memorize?",
        a: "By the end of Senior Kindergarten, children typically memorize between 7 and 10 short surahs from Juz Amma, along with core daily duas (waking, eating, leaving the home, entering the washroom). We prioritize understanding and love for the Quran over speed.",
      },
      {
        q: "What is your approach to teaching Islam to young children?",
        a: "Our approach is rooted in love, not fear. We tell the stories of the Prophets with warmth and wonder, teach the beautiful names of Allah as a way of understanding the world, and practice adab as a way of being. Children learn through immersion, not lectures.",
      },
      {
        q: "How do you handle discipline from an Islamic perspective?",
        a: "We use positive, relationship-based guidance rooted in Islamic adab and Montessori principles. We do not use shaming, exclusion, or physical discipline. Children learn to name feelings, resolve conflict, make du'a, and repair relationships. Our classroom agreements are set with the children, not imposed on them.",
      },
    ],
  },
  {
    slug: "islamic-schools-in-ottawa-guide",
    seoTitle: "Islamic Schools in Ottawa: 2026/27 List & Comparison",
    title: "Islamic Schools in Ottawa (2026/27): The Full List, Compared",
    excerpt:
      "Ottawa has more Islamic education options than most parents realize \u2014 full-time elementary schools, specialized kindergartens, weekend programs, and Quran academies. Here is an honest map of the landscape and how to choose well.",
    metaDescription:
      "12 Islamic schools in Ottawa for 2026/27, compared: grades, location, and programs for Ottawa Islamic School, Abraar, Tarbiyah, Albushra, and more.",
    image: "/gallery/IMG_1795.jpg",
    date: "September 2, 2026",
    updated: "October 26, 2026",
    category: "Choosing a School",
    relatedSlugs: ["islamic-schools-near-me-ottawa", "ottawa-islamic-school-fees-explained", "junior-kindergarten-ottawa-guide"],
    faqs: [
      {
        q: "How many Islamic schools are there in Ottawa?",
        a: "As of October 2026, Ottawa has about a dozen full-time Islamic schools: Ottawa Islamic School, Abraar School, Ahlul Bayt Islamic School, Tarbiyah Learning Academy, SNMC Albushra School, Ummaty School, Marifah School, Fitra School, Al-Furqan School, Jamia Islamia, Islamic Montessori Academy, and Rooted Faith Islamic Academy, plus many weekend and evening Quran and Arabic programs run through local masajid. Offerings change from year to year, so always confirm details directly with each school.",
      },
      {
        q: "What is the best Islamic school in Ottawa?",
        a: "There is no single answer \u2014 the best school is the one that fits your child\u2019s age, learning style, and your family\u2019s priorities. Compare the depth of the Arabic and Quran program, class sizes, teaching approach, Ontario curriculum alignment, location, and fees. Then visit in person: fifteen minutes inside a classroom tells you more than any website.",
      },
      {
        q: "Is there an Islamic high school in Ottawa?",
        a: "Yes. Ottawa Islamic School offers JK to Grade 12 with Ontario Secondary School Diploma credits, Abraar School's secondary campus serves Grades 7 to 12, and Ahlul Bayt Islamic School runs to Grade 10. Marifah School also offers a supported online high-school credit program in an Islamic setting.",
      },
      {
        q: "What ages does Rooted Faith Islamic Academy serve?",
        a: "Rooted Faith specializes in the early years: an Islamic preschool for ages 2.5 to 4, and Junior Kindergarten (JK) and Senior Kindergarten (SK) for children ages 4 and 5. Because we focus only on these ages, the classroom, materials, daily rhythm, and teaching approach are built for young children. For older children, our partner QAF Islamic Academy runs afterschool and weekend programs in the same building.",
      },
      {
        q: "Do Islamic schools in Ottawa follow the Ontario curriculum?",
        a: "Most established Islamic schools in Ottawa align their academic program with Ontario curriculum expectations, adding Islamic Studies, Quran, and Arabic on top. Rooted Faith\u2019s JK/SK program is aligned with Ontario\u2019s Kindergarten Program, so children can move into Grade 1 at any school in the province.",
      },
    ],
  },
  {
    slug: "ottawa-islamic-school-fees-explained",
    seoTitle: "Ottawa Islamic School Fees 2026/27: Real Costs",
    title: "Ottawa Islamic School Fees 2026/27: What Tuition Really Costs",
    excerpt:
      "Islamic school fees in Ottawa can feel opaque \u2014 tuition, registration fees, resource fees, and extras that only appear after you apply. Here is a transparent breakdown of how fees work, including exactly what Rooted Faith charges.",
    metaDescription:
      "What do Islamic school fees in Ottawa really cost? See how tuition structures work and Rooted Faith\u2019s pricing: $690/month, plus a $190 annual resource fee for JK/SK.",
    image: "/gallery/IMG_1803.jpg",
    date: "September 3, 2026",
    category: "Admissions",
    relatedSlugs: ["islamic-schools-in-ottawa-guide", "junior-kindergarten-ottawa-guide", "why-choose-rooted-faith-islamic-academy"],
    faqs: [
      {
        q: "How much does Islamic school cost in Ottawa?",
        a: "Fees vary significantly by school, grade level, and what is included. Beyond monthly or annual tuition, most schools charge a registration or application fee plus annual resource, activity, or supply fees. Always ask for the total yearly cost in writing \u2014 including every mandatory fee \u2014 before comparing schools.",
      },
      {
        q: "How much does Rooted Faith Islamic Academy cost per year?",
        a: "Rooted Faith tuition is $690 per month for preschool, JK and SK, billed September through June (10 months), which totals $6,900 per school year. For JK and SK, the only other mandatory charge is a $190 annual resource and supplies fee, bringing the full kindergarten cost to $7,090 per year. There is a sibling discount and there are no hidden fees.",
      },
      {
        q: "What does Rooted Faith tuition include?",
        a: "Tuition covers the full school day (9:00 AM to 4:00 PM), all instruction \u2014 Ontario-aligned academics, daily Arabic immersion, Quran, and Islamic Studies \u2014 plus Montessori-inspired classroom materials and daily communication through ClassDojo. The $190 resource fee covers consumable supplies for the year.",
      },
      {
        q: "When is tuition due and how do payments work?",
        a: "Tuition is billed on the 1st of each month from September to June. The $190 resource fee is due once per school year at enrollment. If you have questions about the payment schedule, contact us at rootedfaithia@hotmail.com or 613-213-5227 and we will walk you through it.",
      },
    ],
  },
  {
    slug: "muslim-daycare-ottawa-guide",
    seoTitle: "Islamic Daycare & Muslim Preschools in Ottawa (2026)",
    title: "Islamic Daycare in Ottawa: A Parent\u2019s Guide to Muslim Child Care",
    excerpt:
      "When parents search for a \u201cMuslim daycare near me,\u201d they are really looking for four things: halal food, Islamic values, Arabic exposure, and people they trust. Here is how to evaluate your options in Ottawa \u2014 and when a kindergarten is the better fit.",
    metaDescription:
      "Islamic daycare and Muslim preschool options in Ottawa, including Rooted Faith's Islamic preschool for ages 2.5–4, plus what to check: halal food, duas, Arabic, licensing.",
    image: "/gallery/IMG_1799.jpg",
    date: "September 4, 2026",
    updated: "December 4, 2026",
    category: "Choosing a School",
    relatedSlugs: ["islamic-schools-near-me-ottawa", "junior-kindergarten-ottawa-guide", "islamic-schools-in-ottawa-guide", "a-day-at-rooted-faith"],
    faqs: [
      {
        q: "Is there a Muslim daycare near me in Ottawa?",
        a: "Options are still limited but growing. Verified programs include MAC Preschool and Childcare at 1085 Grenon Ave (a licensed centre in the west end), Marifah School's toddler care and preschool in Stittsville, and Montessori toddler and Casa programs at Blossom Montessori and the Islamic Montessori Academy on St. Laurent Blvd. Many families also use Muslim-run home daycares found through community networks. Rooted Faith Islamic Academy at 900 Dynes Rd also runs a full-day Islamic preschool for ages 2.5 to 4 (9:00 AM to 4:00 PM, spaces available now) and Islamic JK/SK for ages 4 and 5.",
      },
      {
        q: "Does Rooted Faith have a preschool or daycare?",
        a: "Yes. Rooted Faith runs a full-day Islamic preschool for children aged 2.5 to 4, Monday to Friday from 9:00 AM to 4:00 PM, at $690 a month, and spaces are available now. Rooted Faith is a private Islamic school, not a licensed child care centre, so CWELCC reduced fees and City of Ottawa fee subsidy do not apply. Children aged 4 and 5 attend our JK and SK program.",
      },
      {
        q: "What should I look for in an Islamic daycare or preschool?",
        a: "Look for halal food practices, daily duas and Islamic routines taught with warmth, Arabic exposure, low child-to-educator ratios, a clean and organized environment, transparent daily communication with parents, and \u2014 for centres \u2014 proper licensing under Ontario\u2019s Child Care and Early Years Act.",
      },
      {
        q: "Does Rooted Faith provide halal food?",
        a: "Families pack their child\u2019s lunch and two snacks each day, and all food brought into the school must be halal. Rooted Faith is also a nut-free facility. Children practice bismillah before eating and the adab of sharing a meal together every day.",
      },
    ],
  },
  {
    slug: "islamic-montessori-school-ottawa",
    seoTitle: "Islamic Montessori School in Ottawa: What to Look For",
    title: "Islamic Montessori School in Ottawa: What to Look For",
    excerpt:
      "\u201cIslamic Montessori\u201d is one of the fastest-growing searches among Muslim parents \u2014 and one of the least understood labels. Here is what it actually means, how to tell substance from marketing, and what to look for in a classroom.",
    metaDescription:
      "Looking for an Islamic Montessori school in Ottawa? Learn what Montessori-inspired really means, what to look for in a classroom, and how Rooted Faith blends both.",
    image: "/gallery/IMG_1806.jpg",
    date: "September 5, 2026",
    category: "Our Approach",
    relatedSlugs: ["montessori-meets-islamic-values", "islamic-schools-in-ottawa-guide", "montessori-vs-reggio-vs-waldorf", "play-based-vs-academic-kindergarten"],
    faqs: [
      {
        q: "Is there an Islamic Montessori school in Ottawa?",
        a: "Yes. Rooted Faith Islamic Academy offers a Montessori-inspired Islamic preschool (ages 2.5\u20134) and Junior and Senior Kindergarten (ages 4\u20135) in Ottawa, combining the prepared environment, hands-on materials, and long work cycles of the Montessori method with daily Arabic immersion, Quran, and Ontario\u2019s Kindergarten Program.",
      },
      {
        q: "What is the difference between a certified Montessori school and a Montessori-inspired one?",
        a: "Certified Montessori schools are accredited by organizations like AMI or AMS and follow the method in full, including multi-age classrooms spanning three years. Montessori-inspired programs like Rooted Faith adopt the elements that best serve their students \u2014 the prepared environment, self-directed work, hands-on materials \u2014 while integrating other frameworks, in our case Ontario\u2019s Kindergarten Program and an Islamic curriculum. Ask any school which specific elements they practice daily.",
      },
      {
        q: "Is the Montessori method compatible with Islamic education?",
        a: "Deeply so. Both are built on profound respect for the child, learning through purposeful activity, care for the environment, and the cultivation of self-discipline from within \u2014 which mirrors the Islamic concept of tarbiyah. Grace and courtesy lessons in Montessori map naturally onto Islamic adab.",
      },
      {
        q: "What Montessori elements does Rooted Faith use every day?",
        a: "A prepared environment with child-sized furniture and open shelves, an uninterrupted morning work cycle where children choose hands-on materials at their own pace, practical life activities, and grace-and-courtesy taught as Islamic adab. We combine these with structured Ontario-aligned literacy and numeracy, Arabic immersion, and Quran.",
      },
    ],
  },
];

// Newest long-form guides first, so the blog index features the latest.
export const posts: BlogPost[] = [...guidePosts, ...corePosts];

export function getPostBySlug(slug: string): BlogPost | undefined {
  return posts.find((p) => p.slug === slug);
}

export function getRelatedPosts(slugs: string[]): BlogPost[] {
  return slugs.map((s) => posts.find((p) => p.slug === s)).filter(Boolean) as BlogPost[];
}
