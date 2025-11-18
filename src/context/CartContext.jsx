import { createContext, useState, useEffect } from "react";

export const CartContext = createContext();

export default function CartProvider({ children }) {
  const [cart, setCart] = useState(() => {
    const saved = localStorage.getItem("cart");
    return saved ? JSON.parse(saved) : {};
  });

 
  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);


  const addToCart = (product) => {
    setCart((prev) => {
      const exists = prev[product.id];

      return {
        ...prev,
        [product.id]: exists
          ? { ...exists, quantity: exists.quantity + 1 }
          : { product, quantity: 1 },
      };
    });
  };

 
  const removeFromCart = (id) => {
    setCart((prev) => {
      const updated = { ...prev };
      delete updated[id];
      return updated;
    });
  };

 
  const updateQuantity = (id, qty) => {
    setCart((prev) => {
      if (!prev[id]) return prev;

    
      if (qty <= 0) {
        const updated = { ...prev };
        delete updated[id];
        return updated;
      }

      return {
        ...prev,
        [id]: {
          ...prev[id],
          quantity: qty,
        },
      };
    });
  };


 const getTotal = () => {
  const subtotal = Object.values(cart).reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0
  );
  return subtotal > 10 ? subtotal - 5 : subtotal;
};

  return (
    <CartContext.Provider
      value={{
        cart,
        addToCart,
        removeFromCart,
        updateQuantity,
        getTotal,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}
