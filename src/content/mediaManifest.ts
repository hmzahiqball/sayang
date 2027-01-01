import type { MediaItem } from './types';

/**
 * Centralized media registry.
 * Contains ONLY genuine assets supplied for this project.
 * Additional personal photographs and videos can be dropped into
 * `public/assets/media/` and registered here without touching UI components.
 */
export const REFERENCE_ASSETS = {
  silhouettes: '/assets/reference/silhouettes.jpg',
  braceletReference: '/assets/reference/bracelet-reference.jpg',
} as const;

export const MEDIA_ARCHIVE_ITEMS: MediaItem[] = [
  {
    id: 'memory-02-photobooth-strip',
    frameCode: '01A',
    type: 'image',
    category: 'keepsakes',
    src: '/assets/media/memory-02-photobooth-strip.jpg',
    title: 'Admit Two — Photobooth Strip',
    caption: 'Three frames in matching black tees — playful expressions and candid smiles.',
    aspectRatio: '4/3',
    layoutHint: 'feature',
    status: 'ready',
  },
  {
    id: 'memory-01-childhood',
    frameCode: '02A',
    type: 'image',
    category: 'keepsakes',
    src: '/assets/media/memory-01-childhood.jpg',
    title: 'Before Our Story Began',
    caption: 'The younger portrait behind the first silhouette.',
    aspectRatio: '3/4',
    layoutHint: 'portrait',
    status: 'ready',
  },
  {
    id: 'memory-03-photobooth-sheet',
    frameCode: '03A',
    type: 'image',
    category: 'keepsakes',
    src: '/assets/media/memory-03-photobooth-sheet.jpg',
    title: 'Four Frames of Us',
    caption: 'Silly poses, a peace sign, and the frame that inspired our present-day silhouette.',
    aspectRatio: '3/4',
    layoutHint: 'portrait',
    status: 'ready',
  },
  {
    id: 'memory-04-candid-walk',
    frameCode: '04A',
    type: 'image',
    category: 'keepsakes',
    src: '/assets/media/memory-04-candid-walk.jpg',
    title: 'Out & About',
    caption: 'Unfiltered, slightly chaotic, and completely ourselves.',
    aspectRatio: '3/4',
    layoutHint: 'portrait',
    status: 'ready',
  },
  {
    id: 'memory-05-playful-selfie',
    frameCode: '05A',
    type: 'image',
    category: 'keepsakes',
    src: '/assets/media/memory-05-playful-selfie.jpg',
    title: 'Same Expression',
    caption: 'Proof that we mirror each other without even trying.',
    aspectRatio: '3/4',
    layoutHint: 'portrait',
    status: 'ready',
  },
  {
    id: 'memory-06-video-call',
    frameCode: '06A',
    type: 'image',
    category: 'keepsakes',
    src: '/assets/media/memory-06-video-call.png',
    title: 'Our Space — Daily Calls',
    caption: 'Even through a screen, there is always another reason to stay on the call.',
    aspectRatio: '1/1',
    layoutHint: 'portrait',
    status: 'ready',
  },
  {
    id: 'memory-07-video-clip',
    frameCode: '07V',
    type: 'video',
    category: 'videos',
    src: '/assets/media/IMG_3890.MP4',
    title: 'A Little Moving Moment',
    caption: 'A short video clip preserved in our archive.',
    aspectRatio: '16/9',
    layoutHint: 'wide',
    status: 'ready',
  },
  {
    id: 'archive-edition-p1',
    frameCode: '08E',
    type: 'image',
    category: 'edition',
    src: '/assets/media/edition-page-01.jpg',
    date: '01.01.2027',
    title: 'Printed Edition — Page 01 (Front Cover)',
    caption:
      'Original front page of The Story of Us — Vol. 01, No. 1, Special Edition.',
    aspectRatio: '3/4',
    layoutHint: 'portrait',
    status: 'ready',
  },
  {
    id: 'archive-edition-p2',
    frameCode: '09E',
    type: 'image',
    category: 'edition',
    src: '/assets/media/edition-page-02.jpg',
    date: '01.01.2027',
    title: 'Printed Edition — Page 02 (How It All Began)',
    caption:
      'Chronicle spread featuring the dithered portrait, Long Story Short, and Our Little Statistics.',
    aspectRatio: '3/4',
    layoutHint: 'portrait',
    status: 'ready',
  },
  {
    id: 'archive-edition-p3',
    frameCode: '10E',
    type: 'image',
    category: 'edition',
    src: '/assets/media/edition-page-03.jpg',
    date: '01.01.2027',
    title: 'Printed Edition — Page 03 (Games & Quiz)',
    caption:
      'Original newspaper spread containing Our Little Word Search and Salva or Putra.',
    aspectRatio: '3/4',
    layoutHint: 'portrait',
    status: 'ready',
  },
  {
    id: 'archive-edition-p4',
    frameCode: '11E',
    type: 'image',
    category: 'edition',
    src: '/assets/media/edition-page-04.jpg',
    date: '01.01.2027',
    title: 'Printed Edition — Page 04 (The Reason Why)',
    caption:
      'Closing newspaper spread with the letter, five questions, and A Few Things I Want You to Know.',
    aspectRatio: '3/4',
    layoutHint: 'portrait',
    status: 'ready',
  },
];

/**
 * Additional future slots can be added here if needed.
 * Currently empty because both Personal Photos and Video Reels are populated.
 */
export const RESERVED_ARCHIVE_SLOTS: MediaItem[] = [];
