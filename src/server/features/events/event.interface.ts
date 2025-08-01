export interface IEvent {
  id?: string;
  name: string;
  slug?: string;
  recommend?: boolean;
  startDate: undefined | Date |string
  startTime?: string;
  mainImage?: string;
  imageZapierLink?: string;
 
  bali?: boolean;
  neighborhood?: string;
  lineUp?: string[];
  genres?: string[];
  details?: string;
  minAge?: number;
  cost?: string | number;
  promoterMail?: string;
  websiteUrl?: string;
  ticketLink?: string;
  videoLink?: string;
  recurring?: string;
  currency?: string;
  eventsMap?: string;
  catchVenues?: string[];
  socialFbLink?: string;
  socialTwLink?: string;
  socialWtLink?: string;
  socialOtherLink?: string;
  meta?: string;
  venue?: string;
  guestlist?: boolean;
  cityId?: string;
  venueId?: string;
  heroSections?: any[]; // If you have a HeroSection interface, replace `any` with it

  createdAt?: string | Date;
  updatedAt?: string | Date;
}
