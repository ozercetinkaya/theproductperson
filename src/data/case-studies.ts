// Authored case studies. Project cards, publication status and summaries live in Payload.
// Ownership confirmed by Özer; no dates, research findings or performance metrics inferred.
export const caseStudies = {
  fizzhall: {
    title: 'Fizzhall — Cocktail discovery, with a product perspective',
    description: 'A product management case study by Özer Çetinkaya: connecting cocktail discovery, guided recommendations, recipes, events, Weekly Pick, and Insights & Guides.',
    image: '/case-studies/fizzhall/quiz.jpg',
  },
} as const

export function hasCaseStudy(slug?: string | null): slug is keyof typeof caseStudies {
  return Boolean(slug && Object.prototype.hasOwnProperty.call(caseStudies, slug))
}
