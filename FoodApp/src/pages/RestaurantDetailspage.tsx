import { Link, useParams } from "react-router-dom";
import { useRestaurants } from "../context/RestaurantContext";

function RestaurantDetailspage() {
  const { id } = useParams();
  const { restaurants, loading } = useRestaurants();
  const restaurant = restaurants.find((item) => item.id === Number(id));

  if (loading) return null;

  if (!restaurant) {
    return <div className="not-found"><h2>Restaurant not found</h2><Link to="/Restaurants">Browse restaurants</Link></div>;
  }

  return (
    <div className="restaurantPage">
      <div className="restaurantHero">
        <img src={restaurant.Image || restaurant.categories[0]?.dishes[0]?.image} alt={restaurant.name} />
        <div className="restaurantHeroInfo">
          <span className="eyebrow">DISCOVER YOUR NEXT FAVORITE</span>
          <h1 className="restaurantName">{restaurant.name}</h1>
          <div className="restaurantMeta">{restaurant.cuisines.map((cuisine) => <span key={cuisine}>{cuisine}</span>)}</div>
          <p className="restaurantSpecialty">{restaurant.specialty}</p>
          <Link className="primary-btn" to={`/Fooddetail/${restaurant.id}`}>Order from menu →</Link>
        </div>
      </div>
      <h2 className="menuHeading">Explore the menu</h2>
      {restaurant.categories.map((category) => (
        <section key={category.name} className="categoryBlock">
          <h3 className="categoryTitle">{category.name}</h3>
          <div className="dishGrid">
            {category.dishes.map((dish) => (
              <article className="dishCard" key={dish.id}>
                <h4 className="dishName">{dish.name}</h4>
                <p className="dishDescription">{dish.description}</p>
                <ul className="variantList">
                  {dish.variants.map((variant) => (
                    <li className="variantRow" key={variant.type}>
                      <span>{variant.type}</span><strong>₹{variant.price}</strong>
                    </li>
                  ))}
                </ul>
                <Link className="explore-link" to={`/Fooddetail/${restaurant.id}`}>Choose & add →</Link>
              </article>
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}

export default RestaurantDetailspage;
