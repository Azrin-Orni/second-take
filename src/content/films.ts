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

// Local content keeps the page useful before a Sanity project is connected.
export const sampleFilms: Film[] = [
  { title: "The Quiet Harbor", slug: "the-quiet-harbor", year: 2026, genre: "Drama", runtimeMinutes: 104, rating: 4, image: "/films/quiet-harbor.jpg", hasFullReview: true, featured: true, review: { author: "Clara Bennett", title: "Where the tide keeps secrets", storyRating: 4.5, performancesRating: 4, visualsRating: 3.5, body: "With salt in its air and grief at its heart, The Quiet Harbor finds poetry in a lighthouse keeper’s daily rituals. A cache of unsent letters draws her back into the life of the town she left behind. Small gestures carry the story, while the patient camera lets sea and silence say what its characters cannot.", spoilers: "The final letter reveals that the keeper’s sister had been writing to her for years, leaving the harbor lights as a quiet invitation to return." } },
  { title: "One Stop Away", slug: "one-stop-away", year: 2025, genre: "Comedy", rating: 4, image: "/films/one-stop-away.jpg", hasFullReview: false },
  { title: "Lanterns in the Rain", slug: "lanterns-in-the-rain", year: 2025, genre: "Drama", rating: 3.5, image: "/films/lanterns-in-the-rain.jpg", hasFullReview: false },
  { title: "The Evening Ferry", slug: "the-evening-ferry", year: 2024, genre: "Drama", rating: 3.5, image: "/films/evening-ferry.jpg", hasFullReview: false },
  { title: "Table for Two", slug: "table-for-two", year: 2023, genre: "Comedy", rating: 3, image: "/films/table-for-two.jpg", hasFullReview: false },
  { title: "When Morning Comes", slug: "when-morning-comes", year: 2024, genre: "Drama", image: "/films/when-morning-comes.jpg", hasFullReview: false },
  { title: "A Map of Small Things", slug: "a-map-of-small-things", year: 2022, genre: "Drama", rating: 4.5, image: "/films/quiet-harbor.jpg", hasFullReview: true },
  { title: "The Long Way Home", slug: "the-long-way-home", year: 2021, genre: "Comedy", rating: 3.5, image: "/films/one-stop-away.jpg", hasFullReview: false },
  { title: "Blue Hour", slug: "blue-hour", year: 2020, genre: "Romance", rating: 4, image: "/films/lanterns-in-the-rain.jpg", hasFullReview: true },
  { title: "Borrowed Light", slug: "borrowed-light", year: 2024, genre: "Romance", rating: 3.5, image: "/films/evening-ferry.jpg", hasFullReview: false },
  { title: "Small Hours", slug: "small-hours", year: 2023, genre: "Drama", rating: 4, image: "/films/table-for-two.jpg", hasFullReview: true },
  { title: "Sunday at the Sea", slug: "sunday-at-the-sea", year: 2022, genre: "Comedy", rating: 3, image: "/films/when-morning-comes.jpg", hasFullReview: false },
  { title: "The Quiet Season", slug: "the-quiet-season", year: 2021, genre: "Drama", rating: 4.5, image: "/films/quiet-harbor.jpg", hasFullReview: true },
  { title: "Postcards from Elsewhere", slug: "postcards-from-elsewhere", year: 2020, genre: "Romance", rating: 3.5, image: "/films/one-stop-away.jpg", hasFullReview: false },
  { title: "A Place to Wait", slug: "a-place-to-wait", year: 2019, genre: "Comedy", rating: 3, image: "/films/lanterns-in-the-rain.jpg", hasFullReview: false },
  { title: "After the Last Train", slug: "after-the-last-train", year: 2025, genre: "Drama", rating: 4, image: "/films/evening-ferry.jpg", hasFullReview: true },
  { title: "The Open Window", slug: "the-open-window", year: 2023, genre: "Romance", rating: 4.5, image: "/films/table-for-two.jpg", hasFullReview: true },
  { title: "Before the Rain", slug: "before-the-rain", year: 2022, genre: "Drama", rating: 3.5, image: "/films/when-morning-comes.jpg", hasFullReview: false },
];

export const featuredFilm = {
  title: "The Quiet Harbor",
  description: "Returning home to a fading coastal town, a lighthouse keeper finds letters lost at sea.",
  image: "/films/quiet-harbor.jpg",
  year: 2026,
  genre: "Drama",
  runtimeMinutes: 104,
  rating: 4,
};
