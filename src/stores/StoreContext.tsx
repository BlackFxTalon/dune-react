import { useMemo, type ReactNode } from 'react';
import { RootStore } from '@/stores/RootStore';
import { StoreContext } from '@/stores/StoreRootContext';

export const RootStoreProvider = ({ children }: { children: ReactNode }) => {
  const store = useMemo(() => new RootStore(), []);

  return <StoreContext.Provider value={store}>{children}</StoreContext.Provider>;
};

