import { useEffect, useState } from "react";
import { Navigate, Route, Routes } from "react-router-dom";
import Login from "./pages/Login";
import Cart from "./pages/Cart";
import NotFound from "./pages/NotFound";
import Register from "./pages/Register";
import Home from "./Home/Home";
import Layout from "./pages/Layout";
import RestaurantDetailspage from "./pages/RestaurantDetailspage";
import Restaurants from "./pages/Restaurants";
import Fooddetail from "./pages/Fooddetail";
import { api, getSavedUser } from "./api";
import type { FoodItSession } from "./api";
import { RestaurantProvider } from "./context/RestaurantContext";

export type CartItem = { id: number; name: string; image: string; type: string; price: number; quantity: number };
type CartRecord = { id: string; userId: string; items: CartItem[] };

function App() {
  const [currentUser, setCurrentUser] = useState<FoodItSession | null>(getSavedUser);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [cartLoaded, setCartLoaded] = useState(false);

  useEffect(() => {
    const syncUser = () => setCurrentUser(getSavedUser());
    window.addEventListener("foodit-auth", syncUser);
    return () => window.removeEventListener("foodit-auth", syncUser);
  }, []);

  useEffect(() => {
    let active = true;
    setCartLoaded(false);
    if (!currentUser?.id) {
      setCart([]);
      setCartLoaded(true);
      return;
    }

    api.get<CartRecord[]>("/carts", { params: { userId: currentUser.id } })
      .then(({ data }) => {
        if (active) setCart(data[0]?.items ?? []);
      })
      .catch((error) => console.error("Unable to load cart:", error))
      .finally(() => { if (active) setCartLoaded(true); });

    return () => { active = false; };
  }, [currentUser?.id]);

  useEffect(() => {
    if (!currentUser?.id || !cartLoaded) return;

    const saveCart = async () => {
      try {
        const { data } = await api.get<CartRecord[]>("/carts", {
          params: { userId: currentUser.id },
        });
        if (data.length > 0) {
          await api.patch(`/carts/${data[0].id}`, { items: cart });
        } else {
          await api.post("/carts", { userId: currentUser.id, items: cart });
        }
      } catch (error) {
        console.error("Unable to save cart:", error);
      }
    };
    saveCart();
  }, [cart, cartLoaded, currentUser?.id]);

  function addToCart(food: { id: number; name: string; image: string }, variant: { type: string; price: number }) {
    setCart((prev) => {
      const found = prev.find((item) => item.id === food.id && item.type === variant.type);
      return found
        ? prev.map((item) => item.id === food.id && item.type === variant.type
          ? { ...item, quantity: item.quantity + 1 }
          : item)
        : [...prev, { ...food, type: variant.type, price: variant.price, quantity: 1 }];
    });
  }

  function removeFromCart(index: number) {
    setCart((prev) => prev.filter((_, i) => i !== index));
  }

  function changeQuantity(index: number, delta: number) {
    setCart((prev) => prev
      .map((item, i) => i === index ? { ...item, quantity: Math.max(0, item.quantity + delta) } : item)
      .filter((item) => item.quantity > 0));
  }

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <RestaurantProvider>
      <Routes>
        <Route path="/Login" element={<Login />} />
        <Route path="/Register" element={<Register />} />
        <Route path="/" element={<Layout cartCount={cartCount} />}>
          <Route index element={<Home />} />
          <Route path="Home" element={<Navigate to="/" replace />} />
          <Route path="Restaurants" element={<Restaurants />} />
          <Route path="Cart" element={<Cart cart={cart} clearCart={() => setCart([])} removeFromCart={removeFromCart} changeQuantity={changeQuantity} />} />
          <Route path="RestaurantDetailspage/:id" element={<RestaurantDetailspage />} />
          <Route path="Fooddetail/:id" element={<Fooddetail addToCart={addToCart} />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </RestaurantProvider>
  );
}

export default App;
