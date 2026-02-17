import { lazy } from 'react';

export const HomePage = lazy(() => import('@/pages/HomePage/HomePage'));
export const CardsPage = lazy(() => import('@/pages/CardsPage/CardsPage'));
export const LeadersPage = lazy(() => import('@/pages/LeadersPage/LeadersPage'));
export const SetsPage = lazy(() => import('@/pages/SetsPage/SetsPage'));
export const RatingPage = lazy(() => import('@/pages/RatingPage/RatingPage'));
export const FactionsPage = lazy(() => import('@/pages/FactionsPage/FactionsPage'));
export const FAQPage = lazy(() => import('@/pages/FAQPage/FAQPage'));
export const NewsPage = lazy(() => import('@/pages/NewsPage/NewsPage'));
export const ArticlePage = lazy(() => import('@/pages/ArticlePage/ArticlePage'));
export const NotFoundPage = lazy(() => import('@/pages/NotFoundPage/NotFoundPage'));
