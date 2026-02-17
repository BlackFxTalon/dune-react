import { makeAutoObservable } from 'mobx';
import type { RootStore } from '@/stores/RootStore';

export class UIStore {
  isMobileMenuOpen = false;
  isFiltersSidebarOpen = false;
  activeImage: { src: string; alt: string } | null = null;

  private readonly rootStore: RootStore;

  constructor(rootStore: RootStore) {
    this.rootStore = rootStore;
    makeAutoObservable(this);
  }

  setMobileMenuOpen(value: boolean): void {
    this.isMobileMenuOpen = value;
  }

  setFiltersSidebarOpen(value: boolean): void {
    this.isFiltersSidebarOpen = value;
  }

  openImageModal(src: string, alt: string): void {
    this.activeImage = { src, alt };
  }

  closeImageModal(): void {
    this.activeImage = null;
  }
}


