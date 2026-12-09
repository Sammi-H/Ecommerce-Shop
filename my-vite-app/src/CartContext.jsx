import { createContext, useState, useContext } from 'react';
import { createOrder } from './data/localApi';

const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState([]);
  const [purchasedItems, setPurchasedItems] = useState([]);
  const [loggedInUser, setLoggedInUser] = useState(null);

  const addToCart = (product) => {
    setCart((prevCart) => [...prevCart, product]);
  };

  const removeFromCart = (idToRemove) => {
    setCart((prevCart) => {
      const updatedCart = [...prevCart];
      const index = updatedCart.findIndex(item => item._id === idToRemove);
      if (index !== -1) updatedCart.splice(index, 1);
      return updatedCart;
    });
  };

  const checkout = async () => {
    try {
      const token = localStorage.getItem("authToken");
      if (!token) {
        throw new Error('No token found, please log in');
      }
      if (cart.length === 0) return;

      // Local order — the old backend API (js2-ecommerce-api.vercel.app) is dead.
      const order = createOrder(cart);
      setPurchasedItems(cart);
      setCart([]);
      console.log('Order created:', order);
    } catch (error) {
      console.error('Checkout failed:', error);
    }
  };

  const cartCount = cart.length;


  const updateLoggedInUser = (user) => {
    setLoggedInUser(user);
  };

  return (
    <CartContext.Provider value={{ 
      cart, 
      cartCount, 
      purchasedItems, 
      setCart, 
      addToCart, 
      removeFromCart, 
      checkout,
      loggedInUser,
      setLoggedInUser,
      updateLoggedInUser 
    }}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => useContext(CartContext);
