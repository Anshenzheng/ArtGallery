export interface News {
  id: number;
  category: NewsCategory;
  title: string;
  subtitle?: string;
  coverImage?: string;
  summary?: string;
  content?: string;
  date?: Date;
  location?: string;
  sortOrder: number;
  active: boolean;
  createdAt: Date;
  updatedAt?: Date;
}

export enum NewsCategory {
  EXHIBITION = 'EXHIBITION',
  MEDIA = 'MEDIA',
  EVENT = 'EVENT'
}

export const NewsCategoryLabel: Record<NewsCategory, string> = {
  [NewsCategory.EXHIBITION]: '展览资讯',
  [NewsCategory.MEDIA]: '媒体报道',
  [NewsCategory.EVENT]: '活动预告'
};
