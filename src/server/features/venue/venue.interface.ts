export interface IVenue {
  id?: string; // Unique identifier for the venue
  name: string; // Name of the venue
  slug: string; // Unique slug for the venue (URL-friendly)
  location?: string; // Optional location for the venue
  venueMail?: string; // Optional email for the venue
  date?: any; // Optional date for the event at the venue
  time?: string; // Optional time for the event at the venue
  details?: string; // Optional detailed information about the venue
  summary?: string; // Optional short summary about the venue
  eventAdmin?: string; // Optional admin of the event
  promoterLink?: string; // Optional link to the promoter's website
  minAge?: string; // Optional minimum age for the venue's events
  cost?: string; // Optional cost of attending the venue's events
  mainImage?: string; // Optional image representing the venue
  video?: string; // Optional video URL related to the venue
  promoterMail?: string; // Optional email of the event's promoter
  facebookLink?: string; // Optional Facebook link for the venue or event
  twitterLink?: string; // Optional Twitter link for the venue or event
  whatsappLink?: string; // Optional WhatsApp link for the venue or event
  venuesMap?: string; // Optional map location for the venue
  catchEvents: string[]; // List of events associated with this venue
  meta: string; // Metadata information
  createdAt: Date; // Date when the venue was created
  updatedAt: Date; // Date when the venue was last updated
}
