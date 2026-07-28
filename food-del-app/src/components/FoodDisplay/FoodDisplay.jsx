import { useContext } from "react";
import { StoreContext } from "../context/store-context";
import "./FoodDisplay.css";
import FoodItem from "../FoodItem/FoodItem";
const FoodDisplay = ({ category }) => {
  const { food_list, loadingFoodList, searchQuery, setSearchQuery } = useContext(StoreContext);

  const filteredList = food_list.filter((item) => {
    const matchesCategory = category === "All" || category === item.category;
    const query = searchQuery.trim().toLowerCase();
    const matchesSearch =
      !query ||
      item.name.toLowerCase().includes(query) ||
      item.category.toLowerCase().includes(query) ||
      item.description.toLowerCase().includes(query);
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="food-display" id="food-display">
      <div className="food-display-header">
        <h2>Top dishes near you</h2>
        {searchQuery && (
          <p className="search-status-text">
            Showing results for "<strong>{searchQuery}</strong>"
          </p>
        )}
      </div>

      <div className="food-display-list">
        {loadingFoodList ? (
          Array.from({ length: 8 }).map((_, index) => (
            <div key={index} className="food-item-skeleton">
              <div className="skeleton-image"></div>
              <div className="skeleton-info">
                <div className="skeleton-title"></div>
                <div className="skeleton-desc"></div>
                <div className="skeleton-desc short"></div>
                <div className="skeleton-price"></div>
              </div>
            </div>
          ))
        ) : filteredList.length > 0 ? (
          filteredList.map((item) => (
            <FoodItem
              key={item._id}
              id={item._id}
              name={item.name}
              description={item.description}
              price={item.price}
              image={item.image}
              category={item.category}
            />
          ))
        ) : (
          <div className="no-food-found">
            <p>No dishes found matching "{searchQuery}"</p>
            <button onClick={() => setSearchQuery("")}>Reset Search</button>
          </div>
        )}
      </div>
    </div>
  );
};

export default FoodDisplay;
