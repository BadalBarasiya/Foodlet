// import React from 'react'
// import { useState } from "react";
import { assets, food_list } from "../../assets/assets";
import "./FoodItem.css";
import { useContext } from "react";
import { StoreContext } from "../context/store-context";

// Pick a bundled fallback image by category
const CATEGORY_FALLBACK = {
  Salad:    food_list.find(f => f.category === "Salad")?.image,
  Rolls:    food_list.find(f => f.category === "Rolls")?.image,
  Deserts:  food_list.find(f => f.category === "Deserts")?.image,
  Sandwich: food_list.find(f => f.category === "Sandwich")?.image,
  Cake:     food_list.find(f => f.category === "Cake")?.image,
  "Pure Veg": food_list.find(f => f.category === "Pure Veg")?.image,
  Pasta:    food_list.find(f => f.category === "Pasta")?.image,
  Noodles:  food_list.find(f => f.category === "Noodles")?.image,
};

const getFallback = (category) =>
  CATEGORY_FALLBACK[category] || food_list[0]?.image;

const FoodItem = ({ id, name, price, description, image, category }) => {
//   const [itemCount, setItemCount] = useState(0);
  const {cartItems,addToCart,removeFromCart,url} = useContext(StoreContext)

  return (
    <div className="food-item">
      <div className="food-item-img-container">
        <img
            className="food-item-image"
            src={url + "/images/" + image}
            alt={name}
            onError={(e) => {
              e.currentTarget.onerror = null;
              e.currentTarget.src = getFallback(category);
            }}
          />
          {
            !cartItems[id]?
            <img className="add" onClick={()=>addToCart(id)} src={assets.add_icon_white}/>:
            <div className="food-item-counter">
                <img  onClick={()=>removeFromCart(id)} src={assets.remove_icon_red} alt=""/>
                <p>{cartItems[id]}</p>
                <img  onClick={()=>addToCart(id)} src={assets.add_icon_green}/>

            </div>
        }
      </div>

      <div className="food-item-info">
        <div className="food-item-name-rating">
          <p>{name}</p>
          <img src={assets.rating_starts} alt="" />
        </div>

        <p className="food-item-description">{description}</p>
        <p className="food-item-price">${price}</p>
      </div>
    </div>
  );
};

export default FoodItem;
