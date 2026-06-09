import { useEffect, useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import { assets, url } from "../../assets/assets";
import "./Orders.css";

const Orders = () => {
  const [orders, setOrders] = useState([]);

  const fetchAllOrders = async () => {
    try {
      const response = await axios.get(url + "/api/order/list");

      if (response.data.success) {
        setOrders(response.data.data);
      } else {
        toast.error("Error fetching orders");
      }
    } catch (error) {
      console.log(error);
      toast.error("Error fetching orders");
    }
  };

  const statusHandler = async (event, orderId) => {
    try {
      const response = await axios.post(url + "/api/order/status", {
        orderId,
        status: event.target.value,
      });

      if (response.data.success) {
        await fetchAllOrders();
      }
    } catch (error) {
      console.log(error);
      toast.error("Error updating status");
    }
  };

  useEffect(() => {
    fetchAllOrders();
  }, []);

  return (
    <div className="order add">
      <h3>Order Page</h3>

      <div className="order-list">
        {orders.length === 0 && <p>No orders found.</p>}
        {orders.map((order, index) => (
          <div key={order._id || index} className="order-item">
            <img src={assets.parcel_icon} alt="" />

            <div>
              <p className="order-item-food">
                {order.items.map((item, itemIndex) => {
                  if (itemIndex === order.items.length - 1) {
                    return item.name + " x " + item.quantity;
                  }
                  return item.name + " x " + item.quantity + ", ";
                })}
              </p>

              <p className="order-item-name">
                {order.address.firstName +
                  " " +
                  order.address.lastName}
              </p>

              <div className="order-item-address">
                <p>{order.address.street + ","}</p>

                <p>
                  {order.address.city +
                    ", " +
                    order.address.state +
                    ", " +
                    order.address.country +
                    ", " +
                    order.address.zipcode}
                </p>
              </div>

              <p>{order.address.phone}</p>
            </div>

            <p>Items : {order.items.length}</p>

            <p>${order.amount}</p>

            <select
              onChange={(event) =>
                statusHandler(event, order._id)
              }
              value={
                order.status === "FoodProcessing"
                  ? "Food Processing"
                  : order.status
              }
            >
              <option value="Food Processing">
                Food Processing
              </option>
              <option value="Out for delivery">
                Out for delivery
              </option>
              <option value="Delivered">
                Delivered
              </option>
            </select>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Orders;