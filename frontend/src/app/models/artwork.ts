import { Artist } from './artist';
import { ArtworkSeries } from './artwork-series';

export interface Artwork {
  id: number;
  title: string;
  imageUrl: string;
  description?: string;
  year?: string;
  medium?: string;
  size?: string;
  series?: ArtworkSeries;
  artist?: Artist;
  sortOrder: number;
  active: boolean;
  featured: boolean;
  createdAt: Date;
  updatedAt?: Date;
}
