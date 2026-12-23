export interface TestimonialEntry {
  id: string;
  quote: string;
  clientName: string;
  professionalPosition: string;
  companyName: string;
  reviewDate: string;
  sourceUrl?: string;
  publicationAuthorized: boolean;
}

export const testimonialsConfig = {
  /**
   * Master toggle: Automatically hidden until authentic, verified, and
   * publication-authorized testimonials complying with Florida Bar advertising
   * requirements are supplied.
   */
  showTestimonials: false,
  eyebrow: "CLIENT PERSPECTIVES",
  headline: "Professional Relationships Built on Trust.",
  items: [] as TestimonialEntry[],
};
