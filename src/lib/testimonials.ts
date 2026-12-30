export type Testimonial = {
  quote: string;
  name: string;
  role?: string;
  source?: string;
};

/** Approved client quotes only. Leave empty until a real testimonial is cleared. */
export const testimonials: Testimonial[] = [];
