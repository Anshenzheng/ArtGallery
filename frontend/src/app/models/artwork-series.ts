export interface ArtworkSeries {
  id: number;
  name: string;
  description?: string;
  coverImage?: string;
  sortOrder: number;
  active: boolean;
  createdAt: Date;
  updatedAt?: Date;
}
