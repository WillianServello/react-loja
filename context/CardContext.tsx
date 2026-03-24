import React, { createContext, useCallback, useMemo, useState } from "react";

export const CartContext = createContext<any>(null);

export function CartProvider({ children }: any) {
  const [cart, setCart] = useState<any[]>([]); 

  //jair du mal
  const addToCart = useCallback((produto: any) => {
    setCart((prev: any[]) => [...prev, produto]);
  }, []);

  //jair du mal
  const total = useMemo(() => { 
    return cart.reduce((acc: number, item: any) => acc + item.preco, 0);
  }, [cart]);

  return (
    <CartContext.Provider value={{ cart, addToCart, total }}>
      {children}
    </CartContext.Provider>
  );
}