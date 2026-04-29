export interface Artist {
  id: number;
  name: string;
  avatar?: string;
  bio?: string;
  experience?: string;
  education?: string;
  awards?: string;
  sortOrder: number;
  active: boolean;
  createdAt: Date;
  updatedAt?: Date;
}
