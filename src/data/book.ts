export interface BookChapterStop {
  number: string;
  title: string;
  mile: string;
}

export const BOOK_DATA = {
  title: "The Summer of Seventeen",
  subtitle: "A coming-of-age novel by Vedant Baviskar",
  formats: "Self-published · E-book & Paperback",
  covers: {
    front: "/book/cover-front.jpg",
    back: "/book/cover-back.jpg",
    spine: "/book/cover-spine.jpg",
    field: "/book/hero-field.jpg",
  },
  links: {
    site: "https://the-summer-of-seventeen.vercel.app/",
    amazonBuy: "https://www.amazon.in/SUMMER-SEVENTEEN-VEDANT-BAVISKAR/dp/9334640227",
    amazonReview: "https://www.amazon.in/review/create-review/?asin=9334640227",
  },
  chapters: [
    { number: "01", title: "Blueprint", mile: "Mile 01" },
    { number: "02", title: "1st Strange Summer", mile: "Mile 02" },
    { number: "03", title: "Life Within Art", mile: "Mile 03" },
    { number: "04", title: "Imperfect Perfect", mile: "Mile 04" },
    { number: "05", title: "L'amour de ma vie", mile: "Mile 05" },
    { number: "06", title: "People & You", mile: "Mile 06" },
  ] satisfies BookChapterStop[],
};
