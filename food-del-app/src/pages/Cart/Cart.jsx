import { useContext } from "react";
import { useNavigate } from "react-router-dom";
import { assets } from "../../assets/assets";
import { StoreContext } from "../../components/context/store-context";
import "./Cart.css";

const Cart = () => {
  const { cartItems, food_list, removeFromCart, getTotalCartAmount,url } =
    useContext(StoreContext);
  const navigate = useNavigate();
  const cartProducts = food_list.filter((item) => cartItems[item._id] > 0);
  const subtotal = getTotalCartAmount();
  const deliveryFee = subtotal > 0 ? 2 : 0;

  return (
    <main className="cart app">
      <h1>Your cart</h1>

      <div className="cart-items">
        <div className="cart-items-title">
          <p>Items</p>
          <p>Title</p>
          <p>Price</p>
          <p>Quantity</p>
          <p>Total</p>
          <p>Remove</p>
        </div>
        <hr />

        {cartProducts.length === 0 ? (
          <p className="cart-empty">
            Your cart is empty. Add an item from the menu.
          </p>
        ) : (
          cartProducts.map((item) => (
            <div key={item._id}>
              <div className="cart-items-title cart-items-item">
                <img src={url+"/images/"+item.image} alt={item.name} />
                <p>{item.name}</p>
                <p>${item.price}</p>
                <p>{cartItems[item._id]}</p>
                <p>${item.price * cartItems[item._id]}</p>
                <button
                  type="button"
                  onClick={() => removeFromCart(item._id)}
                  aria-label={`Remove one ${item.name}`}
                >
                  <img src={assets.cross_icon} alt="" />
                </button>
              </div>
              <hr />
            </div>
          ))
        )}
      </div>

      <div className="cart-bottom">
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
          <button
            type="button"
            disabled={subtotal === 0}
            onClick={() => navigate("/placeorder")}
          >
            PROCEED TO CHECKOUT
          </button>
        </div>

        <div className="cart-promocode">
          <div>
            <p>If you have a promo code, enter it here</p>
            <div className="cart-promocode-input">
              <input type="text" placeholder="Promo code" />
              <button type="button">Submit</button>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
};

export default Cart;
