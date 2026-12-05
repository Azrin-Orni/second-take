export type Film = {
  title: string;
  slug: string;
  year: number;
  genre: string;
  runtimeMinutes?: number;
  rating?: number;
  image: string;
  hasFullReview: boolean;
  featured?: boolean;
  synopsis?: string;
  review?: FilmReview;
};

export type FilmReview = {
  author: string;
  title: string;
  storyRating: number;
  performancesRating: number;
  visualsRating: number;
  body: string;
  spoilers?: string;
};
