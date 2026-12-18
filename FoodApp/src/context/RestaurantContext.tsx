import { createContext, useContext, useEffect, useState } from "react";
import type { ReactNode } from "react";
import { api } from "../api";

export type FoodVariant = { type: string; price: number };
export type Dish = {
  id: number;
  name: string;
  description: string;
  image: string;
  variants: FoodVariant[];
};
export type FoodCategory = { name: string; Images?: string; dishes: Dish[] };
export type Restaurant = {
  id: number;
  name: string;
  cuisines: string[];
  specialty: string;
  Image?: string;
  categories: FoodCategory[];
};

type RestaurantContextValue = {
  restaurants: Restaurant[];
  loading: boolean;
};

const RestaurantContext = createContext<RestaurantContextValue>({
  restaurants: [],
  loading: true,
});

export function RestaurantProvider({ children }: { children: ReactNode }) {
  const [restaurants, setRestaurants] = useState<Restaurant[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get<Restaurant[]>("/restaurants")
      .then((response) => setRestaurants(response.data))
      .catch((error) => console.error("Unable to load restaurant data:", error))
      .finally(() => setLoading(false));
  }, []);

  return (
    <RestaurantContext.Provider value={{ restaurants, loading }}>
      {children}
    </RestaurantContext.Provider>
  );
}

export function useRestaurants() {
  return useContext(RestaurantContext);
}
