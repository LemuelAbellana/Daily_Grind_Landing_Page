export type Review = {
  name: string;
  quote: string; // the customer's exact words, never edited
  english: string; // plain translation, shown smaller under the quote
};

// Real customer feedback only. Never write one for a customer; to add one, paste their words here with their okay.
export const reviews: Review[] = [
  {
    name: "Lems",
    quote:
      "Isa sa pinaka maayo mugupit sa among lugar ug si kuya Niko ang mahulog nako na personal barbero",
    english:
      "One of the best at cutting hair in our area, and Kuya Niko has become my personal barber.",
  },
];
