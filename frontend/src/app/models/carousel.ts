export interface Carousel {
  id: number;
  title: string;
  subtitle?: string;
  imageUrl: string;
  link?: string;
  sortOrder: number;
  active: boolean;
  createdAt: Date;
  updatedAt?: Date;
}
