import RestaurantCard from "./RestaurantCard";
import { useRestaurants } from "../context/RestaurantContext";

const PopularRestr = () => {
  const { restaurants } = useRestaurants();

  return (
    <div className="Restaurants">
      <div className="RestaurantCard">
        {restaurants.map((restaurant) => (
          <RestaurantCard
            key={restaurant.id}
            id={restaurant.id}
            name={restaurant.name}
            Image={restaurant.Image}
            tag={restaurant.cuisines.join(" · ")}
          />
        ))}
      </div>
    </div>
  );
};

export default PopularRestr;
