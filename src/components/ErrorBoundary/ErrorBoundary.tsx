import { Component, type ErrorInfo, type ReactNode } from 'react';

interface ErrorBoundaryState {
  hasError: boolean;
}

export class ErrorBoundary extends Component<{ children: ReactNode }, ErrorBoundaryState> {
  public state: ErrorBoundaryState = {
    hasError: false,
  };

  public static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  public componentDidCatch(error: Error, errorInfo: ErrorInfo): void {
    console.error('UI Error', error, errorInfo);
  }

  public render() {
    if (this.state.hasError) {
      return <div className="container">Произошла ошибка интерфейса. Обновите страницу.</div>;
    }

    return this.props.children;
  }
}
