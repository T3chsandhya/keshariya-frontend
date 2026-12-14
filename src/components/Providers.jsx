'use client';

import { CartProvider } from '@/context/CartContext';
import NavigationProgressProvider from '@/components/NavigationProgress/NavigationProgress';

export default function Providers({ children }) {
  return (
    <NavigationProgressProvider>
      <CartProvider>{children}</CartProvider>
    </NavigationProgressProvider>
  );
}
