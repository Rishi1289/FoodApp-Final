import FoodCard from "./FoodCard";
import { useRestaurants } from "../context/RestaurantContext";

const Foodcategory = () => {
  const { restaurants } = useRestaurants();

  return (
    <section className="Foodcat">
      <div className="section-heading">
        <div><span className="eyebrow">CRAVINGS, SORTED</span><h2>What are you hungry for?</h2></div>
        <p>Explore something delicious today.</p>
      </div>
      <div className="foodcard">
        {restaurants.flatMap((restaurant) =>
          restaurant.categories.map((category) => (
            <FoodCard
              key={`${restaurant.id}-${category.name}`}
              name={category.name}
              id={restaurant.id}
              Image={category.Images?.startsWith("https://images.") ? category.Images : category.dishes[0]?.image}
            />
          ))
        )}
      </div>
    </section>
  );
};

export default Foodcategory;
