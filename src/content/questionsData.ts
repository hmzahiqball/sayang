import type { ClimaxQuestion } from './types';

export const QUESTION_SECTION_COPY = {
  sectionNumber: '09',
  sectionLabel: 'THE QUESTION',
  eyebrow: 'HONEST ANSWERS · NO PRESSURE',
  headline: 'Five Little Questions',
  description:
    'Before we reach the final page, there are five honest questions I wanted to ask you myself. Take all the time you need — you can always pause or change your mind.',
} as const;

export const CLIMAX_QUESTIONS: ClimaxQuestion[] = [
  { id: 1, text: 'Can we make more little memories together?' },
  { id: 2, text: 'Will you let me keep learning how to love you better?' },
  { id: 3, text: "Can we be each other's favorite person to call?" },
  { id: 4, text: "Will you stay, even when things aren't always easy?" },
  { id: 5, text: 'Will you be my girlfriend?', isFinal: true },
];

export const ENDING_COPY = {
  sectionNumber: '10',
  sectionLabel: 'THE ENDING',
  yes: {
    eyebrow: 'FINAL EDITION · A NEW CHAPTER',
    headline: 'A NEW CHAPTER BEGINS.',
    message:
      "Then let's make it official. Here's to the little things, the big moments, and everything we'll learn along the way. I'm really happy it's you.",
    signature: 'Always yours to grow with, Putra',
    colophon: 'MADE WITH LOVE, JUST FOR YOU.',
  },
  no: {
    eyebrow: 'FINAL EDITION · WITH GRATITUDE',
    headline: 'THANK YOU FOR BEING HONEST.',
    message:
      "Whatever your answer, I'm grateful for the moments we've shared. You don't have to feel bad about being honest with me. I genuinely wish you happiness, whatever comes next.",
    signature: 'With genuine care and respect, Putra',
    colophon: 'MADE WITH SINCERITY, JUST FOR YOU.',
  },
  undecided: {
    eyebrow: 'FINAL PAGE · OPEN EDITION',
    headline: 'Take All the Time You Need.',
    message:
      'There is no rush and no pressure to decide right now. Whenever you feel ready to answer the final question above, this last page will be waiting quietly for you.',
    colophon: 'THE STORY OF US · VOL. 01, NO. 1',
  },
} as const;
