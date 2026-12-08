// 📍 src/data/risk-it-all-newspaper.ts

export interface RiskItAllNewspaperConfig {
  canvas: { width: number; height: number };
  photoCount: 2;
  topBadges: {
    leftTop: string;
    leftBottom: string;
    breakingTop: string;
    breakingBottom: string;
    masthead: string;
    tagline: string;
    specialTop: string;
    specialBottom: string;
    rightTop: string;
    rightBottom: string;
  };
  mainTitle: string;
  metaBar: {
    left: string;
    center: string;
    right: string;
  };
  photo1CaptionLeft: string;
  photo1CaptionRight: string;
  sectionTitleLeft: string;
  sectionBadgeRight: string;
  leftColumnParagraphs: string[];
  albumBox: {
    artist: string;
    title: string;
    subtitle: string;
    quoteLine1: string;
    quoteLine2: string;
    quoteLine3: string;
  };
  photo2Caption: string;
  photo2Paragraphs: string[];
  calloutQuote: string;
  rightColumnHeader: string;
  tourTitleLine1: string;
  tourTitleLine2: string;
  tourBadge: string;
  labelBadge: string;
  careerBullets: string[];
  bottomFooterLeft: string;
  bottomFooterRight: string;
  photo1Aspect: string;
  photo2Aspect: string;
  photoObjectPosition: string;
}

export const RISK_IT_ALL_NEWSPAPER: RiskItAllNewspaperConfig = {
  canvas: { width: 1080, height: 1920 },
  photoCount: 2,
  topBadges: {
    leftTop: "BRUNO MARS",
    leftBottom: "THE ROMANTIC",
    breakingTop: "BREAKING",
    breakingBottom: "NEWS",
    masthead: "SnapManner",
    tagline: "Capture the Moment, Make the News!",
    specialTop: "SPECIAL",
    specialBottom: "ISSUE",
    rightTop: "NEW MUSIC",
    rightBottom: "FRIDAY",
  },
  mainTitle: "Risk It All",
  metaBar: {
    left: "MELODIC MUSES",
    center: "THE MUSIC ARCHIVE",
    right: "27 FEBRUARI 2026",
  },
  photo1CaptionLeft: "I'M TRYNA BE YOUR MAN 'TIL THE END OF TIME",
  photo1CaptionRight: "Vol. MCMVI — No. 003/SM/MUSIC",
  sectionTitleLeft: "BRUNO MARS - RISK IT ALL",
  sectionBadgeRight: "- SM ARCHIVE -",
  leftColumnParagraphs: [
    'In an era where music often chases virality over depth, Bruno Mars once again proves that timeless artistry still holds power. His track "Risk It All" delivers more than just melody; it captures the emotional gamble of love, ambition, and self-belief. Built on a foundation of smooth instrumentation and emotionally charged vocals, the song reflects Mars\' signature ability to merge classic influences with modern polish. Every lyric feels intentional, echoing a narrative of someone standing at the edge of uncertainty yet choosing to leap anyway. What makes "Risk It All" stand out is not just its sound, but its sincerity. In a music landscape saturated with repetitive hooks, Mars offers a refreshing sense of',
  ],
  albumBox: {
    artist: "BRUNO MARS",
    title: "The Romantic",
    subtitle: "RISK IT ALL",
    quoteLine1: "It's crazy, but it's true",
    quoteLine2: "There's nothing I won't do",
    quoteLine3: "I'd risk it all for you",
  },
  photo2Caption: "I'LL DO ANYTHING, ANYTHING YOU ASK ME TO",
  photo2Paragraphs: [
    "storytelling. It's a reminder that real risk often lies not in failure, but in daring to care deeply. Whether played through headphones in solitude or shared in crowded spaces, the track resonates universally—a testament to Bruno Mars' enduring relevance in the global music",
  ],
  calloutQuote: "A soulful dive into the heart-pounding gamble of love, redefining the boundaries of modern R&B.",
  rightColumnHeader: "SNAPMANNER MUSIC SPACE",
  tourTitleLine1: "BRUNO MARS",
  tourTitleLine2: "THE ROMANTIC TOUR",
  tourBadge: "THE ROMANTIC",
  labelBadge: "Atlantic Records",
  careerBullets: [
    "Bruno Mars rose globally with Doo-Wops & Hooligans (2010)",
    "Continued dominance with 24K Magic (2016)",
    "Collaborated in An Evening with Silk Sonic — a critically acclaimed funk project",
    "Known for maintaining quality over quantity in releases",
  ],
  bottomFooterLeft: 'Song: "Risk It All - Bruno Mars"',
  bottomFooterRight: "@snapmannerid",
  photo1Aspect: "16 / 10",
  photo2Aspect: "4 / 3",
  photoObjectPosition: "center 25%",
};

export function getRiskItAllPhotoCount(config: RiskItAllNewspaperConfig = RISK_IT_ALL_NEWSPAPER): number {
  return config.photoCount;
}
