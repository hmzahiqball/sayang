import type { ChapterMeta, StoryStatistic, TimelineMilestone } from './types';

export const EDITION_META = {
  title: 'The Story of Us',
  newspaperName: 'The Romantic News',
  volume: 'VOL. 01. NO. 1',
  edition: 'SPECIAL EDITION',
  city: 'Bandung',
  issueDate: '01 January 2027',
  issueDayDate: 'Friday, January 1, 2027',
  headline: 'Two People, One Story, A Thousand Possibilities',
  coreMessage:
    "I don't promise to be perfect, but I genuinely want to learn how to love you better.",
  people: {
    sender: 'Putra',
    recipient: 'Salva',
  },
} as const;

export const CHAPTERS: ChapterMeta[] = [
  {
    id: 'invitation',
    number: '01',
    title: 'The Invitation',
    subtitle: 'Someone has a little something for you.',
    phase: 1,
    surface: 'paper',
  },
  {
    id: 'ascii-portrait',
    number: '02',
    title: 'The ASCII Portrait',
    subtitle: 'Two silhouettes rendered in living typographic light.',
    phase: 2,
    surface: 'darkroom',
  },
  {
    id: 'how-it-all-began',
    number: '03',
    title: 'How It All Began',
    subtitle: 'From a random Instagram chat to FamilyMart & late-night calls.',
    phase: 3,
    surface: 'paper',
  },
  {
    id: 'something-we-keep',
    number: '04',
    title: 'Something We Keep',
    subtitle: 'Matching Italian charm bracelets — 24 December 2026.',
    phase: 3,
    surface: 'darkroom',
  },
  {
    id: 'memory-archive',
    number: '05',
    title: 'Our Memory Archive',
    subtitle: 'Analog contact sheets, photographs, and moving moments.',
    phase: 4,
    surface: 'paper',
  },
  {
    id: 'word-search',
    number: '06',
    title: 'Our Little Word Search',
    subtitle: 'Nine hidden words from the printed edition.',
    phase: 5,
    surface: 'paper',
  },
  {
    id: 'couple-quiz',
    number: '07',
    title: "Who's More Likely To?",
    subtitle: 'Salva or Putra — a playful look at our shared habits.',
    phase: 5,
    surface: 'paper',
  },
  {
    id: 'reason-why',
    number: '08',
    title: 'The Reason Why',
    subtitle: 'A personal letter from Putra.',
    phase: 6,
    surface: 'paper',
  },
  {
    id: 'the-question',
    number: '09',
    title: 'The Question',
    subtitle: 'Five honest questions, no pressure.',
    phase: 6,
    surface: 'paper',
  },
  {
    id: 'the-beginning',
    number: '10',
    title: 'The Beginning of Something New',
    subtitle: 'Whatever comes next, written with warmth.',
    phase: 6,
    surface: 'darkroom',
  },
];

export const INVITATION_COPY = {
  eyebrow: 'A PERSONAL EDITION',
  headline: 'Someone has a little something for you.',
  subcopy:
    "A little collection of memories, moments, and words I've been meaning to share.",
  ctaLabel: 'OPEN YOUR LETTER',
  footer: 'MADE WITH LOVE, JUST FOR YOU.',
  ambientAudioSrc: '/assets/audio/ambient.mp3',
} as const;

export const ASCII_PORTRAIT_COPY = {
  sectionNumber: '02',
  sectionLabel: 'THE ASCII PORTRAIT',
  eyebrow: 'PLATE 01 · DIGITAL SILHOUETTE STUDY',
  headline: 'Two People, Written in Characters.',
  description:
    'Every line here is sampled directly from our silhouettes — move across the frame or switch between who we were and who we are now.',
  modes: {
    now: {
      id: 'now' as const,
      index: 'II',
      label: 'Now',
      caption: 'Putra & Salva — Present Day',
    },
    then: {
      id: 'then' as const,
      index: 'I',
      label: 'Then',
      caption: 'Younger Silhouettes — Before Our Paths Crossed',
    },
  },
  interactionHintDesktop: 'Move cursor across the portrait to disturb the ink',
  interactionHintMobile: 'Drag lightly across the portrait to disturb the ink',
} as const;

export const HOW_IT_BEGAN_ESSAY: string[] = [
  "It all started with a random little chat on Instagram. Nothing fancy, just two people casually talking, not knowing that a simple conversation could turn into something this special. One message led to another, random topics became endless conversations, and somehow, you became someone I'd always look forward to hearing from. Funny how one little notification can change so much, right?",
  "Along the way, we found ourselves sharing silly jokes, little moments, and conversations we'll probably never get tired of. We're not always the same, and that's okay. We're still learning each other, figuring things out, and discovering that understanding someone is just as beautiful as liking them.",
  "I don't know exactly where this story will take us, but I know I'd love to keep writing it with you. I may not always get everything right, but I'll always have a genuine heart and the willingness to try. Here's to that random Instagram chat, to us, and to all the little stories waiting to happen.",
];

export const HOW_IT_BEGAN_COPY = {
  sectionNumber: '03',
  sectionLabel: 'HOW IT ALL BEGAN',
  eyebrow: 'CHRONICLE · FRAGMENTS OF US',
  headline: 'How It All Began',
  intro:
    'Nothing grand or scripted — just an ordinary message that quietly turned into the part of the day I look forward to most.',
} as const;

export const TIMELINE_MILESTONES: TimelineMilestone[] = [
  {
    id: 'milestone-01-beginning',
    number: '01',
    date: 'May 27, 2026',
    kicker: 'May 27, 2026 · Instagram',
    title: 'A Random Little Beginning',
    location: 'Instagram Direct',
    narrative: [
      'It started with a random little conversation on Instagram — casual, unhurried, and without any expectation of where it might lead.',
      'One reply turned into another, and before either of us realized it, a simple chat had quietly become something I looked forward to every single day.',
    ],
    annotation: 'funny how one notification changes everything',
  },
  {
    id: 'milestone-02-little-things',
    number: '02',
    kicker: 'Shared Tastes · Along the Way',
    title: 'Finding Our Little Things',
    narrative: [
      'Somewhere between random topics and late replies, we discovered how easily we bond over food. Somehow, there is always room for snacks and another little treat.',
      'Wingstop, Richeese, and Matcha slowly became small recurring footnotes in our story — proof that the best memories often grow out of the most ordinary cravings.',
    ],
    tags: ['Wingstop', 'Richeese', 'Matcha'],
    annotation: 'always room for one more snack',
  },
  {
    id: 'milestone-03-first-hello',
    number: '03',
    date: 'June 9, 2026',
    kicker: 'June 9, 2026 · First Meeting',
    title: 'The First Hello, In Person',
    location: 'FamilyMart, Surya Sumantri — Bandung',
    narrative: [
      'On June 9, 2026, all those messages on a screen finally became a real-life memory at FamilyMart, Surya Sumantri.',
      'Nothing overly fancy — just a convenience store that somehow ended up feeling like our unofficial home ground, and the day this story stepped out of our phones and into the real world.',
    ],
    annotation: '09.06.2026 — our unofficial home ground',
    featured: true,
  },
  {
    id: 'milestone-04-almost-every-day',
    number: '04',
    kicker: 'Daily Ritual · Almost Every Day',
    title: 'Almost Every Day',
    narrative: [
      'Soon enough, text messages weren’t quite enough. We started having phone calls almost every day, even when neither of us had anything big to report.',
      'There was always another small story, another random thought, or simply another excuse to stay on the line a little longer.',
    ],
    annotation: 'always one more thing to talk about',
  },
  {
    id: 'milestone-05-movie-nights',
    number: '05',
    kicker: 'Shared Comfort · Quiet Evenings',
    title: 'Movie Nights, or Something Like That',
    narrative: [
      'We both genuinely enjoy watching movies together — though actually finishing one is a different story altogether.',
      'Falling asleep halfway through somehow became our signature tradition, and honestly, there is something oddly comforting about being that relaxed around each other.',
    ],
    annotation: 'credits rarely seen, still my favorite part',
  },
  {
    id: 'milestone-06-something-we-share',
    number: '06',
    date: 'December 24, 2026',
    kicker: 'December 24, 2026 · Matching Keepsake',
    title: 'A Little Something We Share',
    narrative: [
      'On December 24, 2026, we got matching couple bracelets — a quiet, tangible reminder of everything we had already lived through and everything still ahead.',
      'Not just stainless steel links on our wrists, but a small piece of our story we get to carry with us wherever the day takes us.',
    ],
    annotation: '24.12.2026 — carried with us',
    nextChapterCue: 'Continues in Chapter 04 · Something We Keep',
  },
];

export const BRACELET_SECTION_COPY = {
  sectionNumber: '04',
  sectionLabel: 'SOMETHING WE KEEP',
  eyebrow: 'OBJECT STUDY · ARCHIVAL KEEPSAKE',
  headline: 'Something We Keep',
  description:
    'Not everything meaningful needs to be said out loud. Sometimes, it is something small you can hold onto — a little reminder of a moment we chose to share.',
  dateDisplay: '24 · 12 · 2026',
  dateFull: '24 DECEMBER 2026',
  objectSpecs: [
    { label: 'Object', value: 'Italian Charm Bracelets (Pair)' },
    { label: 'Finish', value: 'Polished Chrome Stainless Steel & Enamel' },
    { label: "Putra's Charms", value: 'Gemini · Initial "S" · Miles Morales' },
    { label: "Salva's Charms", value: 'Gemini · Initial "P" · Spider-Gwen' },
  ],
  views: [
    { id: 'together' as const, label: 'Both Together' },
    { id: 'putra' as const, label: "Putra's Band" },
    { id: 'salva' as const, label: "Salva's Band" },
  ],
  interactionHintDesktop: 'Drag to rotate · Scroll or use controls to inspect',
  interactionHintMobile: 'Drag with one finger to rotate and inspect',
} as const;

export const MEMORY_ARCHIVE_COPY = {
  sectionNumber: '05',
  sectionLabel: 'THE MEMORY ARCHIVE',
  eyebrow: 'CONTACT SHEET · PERSONAL FILM JOURNAL',
  headline: 'The Memory Archive',
  description:
    "Some moments pass quietly. Others stay with us a little longer. Here are a few pieces of time I'd like to keep.",
  categories: [
    { id: 'all' as const, label: 'All Frames' },
    { id: 'edition' as const, label: 'Printed Edition' },
    { id: 'keepsakes' as const, label: 'Personal Photos' },
    { id: 'videos' as const, label: 'Video Reels' },
  ],
} as const;

export const WORD_SEARCH_COPY = {
  sectionNumber: '06',
  sectionLabel: 'INTERACTIVE WORD SEARCH',
  eyebrow: 'NEWSPAPER PUZZLE · NINE HIDDEN WORDS',
  headline: 'A Few Words, A Lot of Memories',
  description:
    'Some words are just words. Others remind us of places, little cravings, familiar names, and moments that became part of our story.',
  instruction:
    'Find all nine hidden words. They can appear horizontally, vertically, diagonally, and in either direction.',
  completionMessage:
    'Funny how the smallest words can hold so many memories. And somehow, they all lead back to us. ♡',
} as const;

export const COUPLE_QUIZ_COPY = {
  sectionNumber: '07',
  sectionLabel: "WHO'S MORE LIKELY TO?",
  eyebrow: 'EDITORIAL BALLOT · PUTRA OR SALVA',
  headline: 'A Little Game About Us',
  description:
    "Some things we already know about each other. Some things are still up for debate. Let's see who gets picked more often.",
  completionHeadline: "So, That's Us?",
  completionBody:
    "Ten little questions, a hundred possible answers, and probably a few things we'll disagree about. But that's part of the fun, isn't it?",
} as const;

export const OUR_STATISTICS: StoryStatistic[] = [
  { value: '216', label: 'Days Since The First Chat' },
  { value: 'Many', label: 'Moments to Remember' },
  { value: '∞', label: 'Memories Created' },
  { value: '∞', label: 'Reasons to Smile' },
  { value: '1', label: 'Person I Want to Know More' },
];

export const FUN_FACTS: string[] = [
  "Both certified snack lovers. Somehow, there's always room for another little treat.",
  "Almost daily phone calls, because apparently, there's always something else to talk about.",
  'Our first meeting? FamilyMart, basically our unofficial home ground.',
  'We both love watching movies, although falling asleep halfway through seems to be our favorite part.',
  "She's a professional attention seeker (in the cutest way), while he's a full-time busy guy who's still learning how to give her all the attention she deserves.",
];

export const REASON_WHY_COPY = {
  sectionNumber: '08',
  sectionLabel: 'THE REASON WHY',
  eyebrow: 'PERSONAL CORRESPONDENCE · PUTRA TO SALVA',
  headlinePrefix: 'The Reason',
  headlineAccent: 'Why',
  salutation: 'Dear Salva,',
  movements: [
    {
      numeral: 'I',
      label: 'Looking Back',
      paragraphs: [
        "I guess somewhere along the way, you became someone I didn't want to just casually know anymore. What started as an ordinary little conversation on Instagram gradually turned into something I looked forward to every single day — not because of one big dramatic moment, but because talking to you slowly became the easiest and warmest part of my routine.",
      ],
    },
    {
      numeral: 'II',
      label: 'What I Appreciate',
      paragraphs: [
        "When I think about why you mean so much to me, it's always the small things. Our everyday phone calls when there's somehow still one more thing to say, spontaneous snack stops and trying different food together, movie nights where falling asleep halfway became our own kind of comfort, and all the ordinary moments that feel lighter simply because I get to share them with you.",
      ],
    },
    {
      numeral: 'III',
      label: 'What I Understand',
      paragraphs: [
        "I also want to be completely honest with myself and with you. I know I'm not always the most attentive person, and there are times when getting caught up in work, responsibilities, and a busy schedule makes me fall short of showing up the way you deserve. That is never an excuse, and I never expect you to settle for feeling overlooked. You deserve genuine presence, patience, and someone who truly listens when you speak.",
      ],
    },
    {
      numeral: 'IV',
      label: 'What I Want to Learn',
      paragraphs: [
        "I don't want to make unrealistic promises or pretend that I will always get everything right. What I can promise is my willingness to keep learning — to become a better listener, to communicate more clearly, to pay closer attention to what matters to you, and to show how much I care through consistent actions, not just words on a page.",
      ],
    },
    {
      numeral: 'V',
      label: 'Moving Forward',
      paragraphs: [
        "I don't know exactly what the future looks like for us, and I know we won't always be perfect. Still, I'd genuinely love the chance to keep building something real together — through our differences, the quiet days, the messy moments, and the smallest wins. I'm sharing all of this because I want to be honest about my intentions, with full respect for your feelings and zero pressure on how you choose to answer.",
      ],
    },
  ],
  closingLine: 'Always willing to learn how to love you better,',
  signature: 'Putra',
  nextCue: 'One quiet page remains below — take your time whenever you are ready.',
} as const;

export const REASON_WHY_LETTER: string[] = [
  "I guess somewhere along the way, you became someone I didn't want to just casually know anymore. I started realizing that I wanted more than random chats and everyday phone calls. I wanted to be there for your little moments, hear about your days, share more laughs, and make memories that we'll look back on someday.",
  "I know I'm not always the most attentive person, and sometimes being busy makes me forget to show how much I care. But I want you to know that I'm willing to learn, to listen, to understand you better, and to keep growing with you. I don't promise to get everything right, but I promise to never stop trying to make you feel loved and appreciated.",
  "I don't know what the future has in store for us, but I'd love the chance to find out together. I want us to be able to talk about anything, laugh at the silliest things, get through the difficult days, and celebrate even the smallest wins. And if there's one thing I know for sure, it's that I want to choose you, not just today, but in all the little tomorrows ahead.",
];

export const THINGS_TO_KNOW: string[] = [
  'I want to celebrate your little wins.',
  "I'll keep learning to make time for you.",
  'I want to grow alongside you.',
  'I want to hear all your random stories.',
  'I want to understand you better.',
  'More snacks and sleepy movie nights!',
];
