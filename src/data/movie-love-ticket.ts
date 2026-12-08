// 📍 src/data/movie-love-ticket.ts

export interface MovieLoveTicketConfig {
  canvas: { width: number; height: number };
  photoCount: 4;
  scriptTitle: string;
  starsCount: number;
  dateText: string;
  timeText: string;
  rowLabel: string;
  rowValue: string;
  seatLabel: string;
  seatValue: string;
  ribbonText: string;
  brandMain: string;
  brandSub: string;
  photoAspect: string;
  photoObjectPosition: string;
}

export const MOVIE_LOVE_TICKET: MovieLoveTicketConfig = {
  canvas: { width: 1080, height: 1920 },
  photoCount: 4,
  scriptTitle: "Movie Love",
  starsCount: 4,
  dateText: "Sunday, May 26th",
  timeText: "20.00",
  rowLabel: "ROW",
  rowValue: "02",
  seatLabel: "SGM",
  seatValue: "66",
  ribbonText: "ENJOY YOUR MOMENT ★ ENJOY YOUR MOMENT",
  brandMain: "KHYRAN",
  brandSub: "photoboth",
  photoAspect: "16 / 10",
  photoObjectPosition: "center 22%",
};

export function getMovieLoveTicketPhotoCount(config: MovieLoveTicketConfig = MOVIE_LOVE_TICKET): number {
  return config.photoCount;
}
