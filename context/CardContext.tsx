import React, { createContext, useState, useCallback, useMemo } from "react";

export const CartContext = createContext<any>(null);

export function CartProvider({ children }: any) {
  const [cart, setCart] = useState<any[]>([]);

  const addToCart = useCallback((produto: any) => {
    setCart((prev: any[]) => [...prev, produto]);
  }, []);

  const total = useMemo(() => {
    return cart.reduce((acc: number, item: any) => acc + item.preco, 0);
  }, [cart]);

  return (
    <CartContext.Provider value={{ cart, addToCart, total }}>
      {children}
    </CartContext.Provider>
  );
}