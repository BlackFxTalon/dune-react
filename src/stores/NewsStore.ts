import { makeAutoObservable } from 'mobx';
import articlesData from '@/data/articles.json';
import type { IArticle } from '@/models/Article';
import type { RootStore } from '@/stores/RootStore';

export class NewsStore {
  articles: IArticle[] = (articlesData as IArticle[]).sort((a, b) =>
    b.date.localeCompare(a.date),
  );
  selectedCategory: 'all' | 'news' | 'article' = 'all';
  page = 1;
  pageSize = 4;

  private readonly rootStore: RootStore;

  constructor(rootStore: RootStore) {
    this.rootStore = rootStore;
    makeAutoObservable(this);
  }

  get filteredArticles(): IArticle[] {
    if (this.selectedCategory === 'all') {
      return this.articles;
    }

    return this.articles.filter((item) => item.category === this.selectedCategory);
  }

  get pagedArticles(): IArticle[] {
    const start = (this.page - 1) * this.pageSize;
    return this.filteredArticles.slice(start, start + this.pageSize);
  }

  get totalPages(): number {
    return Math.max(1, Math.ceil(this.filteredArticles.length / this.pageSize));
  }

  setCategory(category: 'all' | 'news' | 'article'): void {
    this.selectedCategory = category;
    this.page = 1;
  }

  setPage(page: number): void {
    this.page = Math.min(Math.max(1, page), this.totalPages);
  }

  findBySlug(slug: string): IArticle | undefined {
    return this.articles.find((item) => item.slug === slug);
  }

  getRelatedArticles(slug: string): IArticle[] {
    const current = this.findBySlug(slug);

    if (!current) {
      return [];
    }

    return this.articles
      .filter((item) => item.slug !== slug && item.category === current.category)
      .slice(0, 3);
  }
}


