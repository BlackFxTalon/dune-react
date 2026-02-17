export interface IFaqItem {
  id: number;
  question: string;
  answer: string;
  category: 'rules' | 'errata' | 'general';
}
