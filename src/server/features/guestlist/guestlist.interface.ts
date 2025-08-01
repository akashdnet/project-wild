import { IEvent } from "../events/event.interface";

export enum SubmittedBy {
  admin = "admin",
  user = "user",
}

export interface IGuestlist {
  id?: string;
  fullName: string;
  email: string;
  phoneNumber: string;
  numberOfGuests: number;
  termsAccepted: boolean;
  submittedBy: SubmittedBy;
  startDate?: string | Date;
  eventId?: string;
  event?: Partial<IEvent>;
  createdAt?: string | Date;
  updatedAt?: string | Date;
}
