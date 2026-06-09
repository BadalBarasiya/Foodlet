import { useCallback, useContext, useEffect, useState } from "react";
import "./MyOrders.css";


import { StoreContext } from "../../components/context/store-context";
import axios from "axios";
import { assets } from "../../assets/assets";

const MyOrders = () => {
  const { url, token } = useContext(StoreContext);

  const [data, setData] = useState([]);

  const fetchOrders = useCallback(async () => {
    if (!token) return;

    const response = await axios.post(
      url + "/api/order/userorders",
      {},
      {
        headers: { token },
      }
    );

    setData(response.data.data);
    console.log(response.data.data);
  }, [url, token]);

  useEffect(() => {
    if (!token) return;

    const loadOrders = async () => {
      await fetchOrders();
    };

    loadOrders();
  }, [fetchOrders, token]);

  return (
    <div className="my-orders">
      <h2>My Orders</h2>

      <div className="container">
        {data.map((order, index) => (
          <div key={index} className="my-orders-order">
            <img src={assets.parcel_icon} alt="" />

            <p>
              {order.items.map((item, idx) => {
                if (idx === order.items.length - 1) {
                  return item.name + " x " + item.quantity;
                }
                return item.name + " x " + item.quantity + ", ";
              })}
            </p>

            <p>₹{order.amount}</p>

            <p>Items: {order.items.length}</p>

            <p>
              <span>&#x25cf;</span> {order.status}
            </p>

            <button onClick={fetchOrders}>Track Order</button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MyOrders;