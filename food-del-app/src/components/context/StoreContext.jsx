import { useEffect, useState } from "react";
// import { food_list } from "../../assets/assets";
import { StoreContext } from "./store-context";
import axios from "axios";

const StoreContextProvider = (props) => {
  const rawUrl = import.meta.env.VITE_API_URL || "http://localhost:4000";
  const url = rawUrl.trim().replace(/\/+$/, "");

  const [token, setToken] = useState("");
  const [food_list, setFood_List] = useState([]);
  const [loadingFoodList, setLoadingFoodList] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");

  const fetchFoodList = async () => {
    try {
      setLoadingFoodList(true);
      const response = await axios.get(url + "/api/food/list");
      if (response.data.success) {
        setFood_List(response.data.data);
      }
    } catch (error) {
      console.error("Error fetching food list:", error);
    } finally {
      setLoadingFoodList(false);
    }
  };
const loadCartData =async(token)=>{
   const response=   await axios.post(url+"/api/cart/get",{},{headers:{token}})
setCartItems(response.data.cartData)
}
  const addToCart = async (itemId) => {
    if (!cartItems[itemId]) {
      setCartItems((prev) => ({ ...prev, [itemId]: 1 }));
    } else {
      setCartItems((prev) => ({ ...prev, [itemId]: prev[itemId] + 1 }));
    }

    if(token){
      await axios.post(url+"/api/cart/add",{itemId},{headers:{token}})
    }

  };

  const removeFromCart = async (itemId) => {
    setCartItems((prev) => {
      const nextCart = { ...prev };

      if (nextCart[itemId] <= 1) {
        delete nextCart[itemId];
      } else {
        nextCart[itemId] -= 1;
      }

      return nextCart;

      
    });
    if(token){
      await axios.post(url+"/api/cart/remove",{itemId},{headers:{token}})
      }
  };

  const getTotalCartAmount = () => {
    return food_list.reduce((total, item) => {
      const quantity = cartItems[item._id] || 0;
      return total + item.price * quantity;
    }, 0);
  };

  // useEffect(() => {
  //   console.log(cartItems);
  // }, [cartItems]);

  useEffect(() => {
    fetchFoodList();

    const savedToken = localStorage.getItem("token");
    if (savedToken) {
      setToken(savedToken);
    }
  }, []);

  useEffect(() => {
    if (!token) {
      setCartItems({});
      return;
    }

    loadCartData(token);
  }, [token]);

  const contextValue = {
    food_list,
    loadingFoodList,
    searchQuery,
    setSearchQuery,
    cartItems,
    setCartItems,
    addToCart,
    removeFromCart,
    getTotalCartAmount,
    url,
    token,
    setToken,
  };
  return (
    <StoreContext.Provider value={contextValue}>
      {props.children}
    </StoreContext.Provider>
  );
};
export default StoreContextProvider;
