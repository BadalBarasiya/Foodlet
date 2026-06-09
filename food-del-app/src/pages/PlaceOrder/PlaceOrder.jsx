import { useContext } from "react";
import { StoreContext } from "../../components/context/store-context";
import { useState } from "react";
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "./PlaceOrder.css";
import axios from 'axios'
import { food_list } from "../../assets/assets";

const PlaceOrder = () => {
    const { getTotalCartAmount,token,url,cartItems } = useContext(StoreContext);

  const navigate =useNavigate();

  const [data,setData]=useState({
    firstName:"",
    lastName:"",
    email:"",
    street:"",
        city:"",
        state:"",
        zipcode:"",
        country:"",
        phone:"",


  })
 const onChangeHandler = (event) => {
    const name = event.target.name;
    const value = event.target.value;

    setData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };


const placeOrder =async (event)=>{
  event.preventDefault();

let orderItems =[];

food_list.map((item)=>{


  if(cartItems[item._id]>0){
    let itemInfo=item;
    itemInfo["quantity"]=cartItems[item._id];
    orderItems.push(itemInfo)
  }
})
let orderData={
  address:data,
  items:orderItems,
amount:getTotalCartAmount()+2,

}
let response =await axios.post(url+"/api/order/place",orderData,{headers:{token}});  
if(response.data.success){
  const {session_url} =response.data;
  window.location.replace(session_url )
}
else{
  alert("Error");
}
}


  useEffect(()=>{

if(!token)   
  {
navigate('/cart')

  } 
  else if(getTotalCartAmount()===0){
navigate('/cart')
  }
  },[token])




  const subtotal = getTotalCartAmount();
  const deliveryFee = subtotal > 0 ? 2 : 0;

  // const handleSubmit = (event) => {
  //   event.preventDefault();
  // };

  return (
    <form className="place-order app" onSubmit={placeOrder}>
      <div className="place-order-left">
        <p className="title">Delivery Information</p>

        <div className="multi-fields">
          <input name ='firstName' onChange={onChangeHandler} value={ data.firstName} type="text" placeholder="First name" required />
          <input name ='lastName' onChange={onChangeHandler} value={ data.lastName} type="text" placeholder="Last name" required />
        </div>

        <input type="email" name="email" onChange={onChangeHandler } value={data.email} placeholder="Email address" required />
        <input type="text" name="street"  onChange={onChangeHandler } value={data.street} placeholder="Street" required />

        <div className="multi-fields">
          <input onChange={onChangeHandler} name="city" value={data.city} type="text" placeholder="City" required />
          <input onChange={onChangeHandler} name="state" value={data.state} type="text" placeholder="State" required />
        </div>

        <div className="multi-fields">
          <input onChange={onChangeHandler} name="zipcode" value={data.zipcode}   type="text" placeholder="Zip code" required />
          <input onChange={onChangeHandler} name="country" value={data.country} type="text" placeholder="Country" required />
        </div>

        <input onChange={onChangeHandler} name="phone" value={data.phone} type="tel" placeholder="Phone" required />
      </div>

      <div className="place-order-right">
        <div className="cart-total">
          <h2>Cart Totals</h2>
          <div>
            <div className="cart-total-details">
              <p>Subtotal</p>
              <p>${subtotal}</p>
            </div>
            <hr />
            <div className="cart-total-details">
              <p>Delivery Fee</p>
              <p>${deliveryFee}</p>
            </div>
            <hr />
            <div className="cart-total-details">
              <b>Total</b>
              <b>${subtotal + deliveryFee}</b>
            </div>
          </div>

          <button type="submit" disabled={subtotal === 0}>
            PROCEED TO PAYMENT
          </button>
        </div>
      </div>
    </form>
  );
};

export default PlaceOrder;
