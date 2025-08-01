export type INavLink = {
  id: number;
  name: string;
  path: string;
  icon?: any;
};

export type IPost = {
    id: string;
    title: string;
    content: string;
    published: boolean;
    createdAt?: Date | string; // ISO Date String
  };
  

export  interface EditPostModalProps {
    post: IPost;
    onClose: () => void;
    isDuplicate?: boolean; // Ensure isDuplicate is included
  }
  


  export type IEvent = {
    id: string | undefined;
    name?: string;
    slug: string;
    recommend?: boolean;
    startDate: Date;
    startTime?: string;
    mainImage?: string;
    imageZapierLink?: string;
    venueAddress?: string;
    venueNameFrontEnd?: string;
    venueNameBackEnd?: string;
    city?: string;
    bali?: boolean;
    neighborhood?: string;
    lineUp: string[];
    genres: string[];
    details?: string;
    minAge?: number;
    cost?: number;
    promoterMail?: string;
    websiteUrl?: string;
    ticketLink?: string;
    videoLink?: string;
    recurring?: string;
    currency?: string;
    eventsMap?: string;
    catchVenues: string[];
    socialFbLink?: string;
    socialTwLink?: string;
    socialWtLink?: string;
    socialOtherLink?: string;
    meta?: string;
    venue?: string;
    guestlist?: boolean;
    createdAt: Date ; // ISO Date String
    updatedAt: Date ; // ISO Date String;
  };
  
  

export  interface EventFormProps {
  event?: IEvent & { id?: string }; // Made `id` optional
  onClose: () => void;
  isDuplicate?: boolean;
}
  






export interface IGuestlist {
  id?: string | undefined;
  fullName: string;
  email: string;
  phoneNumber: string;
  numberOfGuests: number;
  termsAccepted: boolean;
  submittedBy: 'admin' | 'user';
  createdAt?: Date;
  updatedAt?: Date;
  startDate: Date;
  // eventId?: number;
  // Optional references (uncomment if used in schema)
  eventId?: string | any; // ObjectId as string
  event?: string; // ObjectId as string
  // venue?: string; // ObjectId as string
  title?: string | any;
  imageUrl?:string;
}

// interface IGuestlist


export interface IHero {
  title: string;
  subTitle?: string;
  image: string;
  createdAt?: Date;
  updatedAt?: Date;
  slug: "unique-hero-id";
}




// types/venue.ts

export interface IVenue {
  id?: string;
  name?: string;
  slug?: string;
  location?: string;
  venueMail?: string;
  date?: Date | any;
  time?: string;
  details?: string;
  summary?: string;
  eventAdmin?: string;
  promoterLink?: string;
  minAge?: string;
  cost?: string ;
  mainImage?: string;
  video?: string;
  promoterMail?: string;
  facebookLink?: string;
  twitterLink?: string;
  whatsappLink?: string;
  venuesMap?: string;
  catchEvents?: string[];
  meta?: string;
  createdAt?: Date;
  updatedAt?: Date;
}











export interface IAd {
  title: string;
  image: string;
  createdAt?: Date | string;
  updatedAt?: Date | string;
  position: number;
}





// export type IHeroSection = {
//   id?: string;          
//   name: string;
//   slug: string;
//   details: string;
//   location: string;
//   date?: Date | undefined;
//   ticketLink: string | null;
//   mainImage: string;   
//   adminName: string;
//   summary: string;
//   youtubeLink: string | null;
//   createdAt?: Date;
//   updatedAt?: Date;
// };


export interface IHeroSection {
  id?: string;               
  slug: string;
  feature_image: string;
  main_title: string;
  main_sub_title: string;
  post_author_name: string;
  main_description: string;

  second_image: string;
  second_title: string;
  second_description: string;

  youtube_link?: string;
  quote: string;
  quote_author: string;

  third_image: string;
  third_title: string;
  third_description: string;

  eventId?: string; 

  createdAt?: Date;          // DateTime
  updatedAt?: Date;          // DateTime
}






export interface IEventData {
  id: string | any;
  name: string;
  mainImage?: string;
}