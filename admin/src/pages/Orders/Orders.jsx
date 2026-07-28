import { useEffect, useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import { assets, url } from "../../assets/assets";
import "./Orders.css";

const Orders = () => {
  const [orders, setOrders] = useState([]);
  const [searchOrderTerm, setSearchOrderTerm] = useState("");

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

  const filteredOrders = orders.filter((order) => {
    const query = searchOrderTerm.trim().toLowerCase();
    if (!query) return true;

    const fullName = `${order.address?.firstName || ""} ${order.address?.lastName || ""}`.toLowerCase();
    const city = (order.address?.city || "").toLowerCase();
    const phone = (order.address?.phone || "").toLowerCase();
    const status = (order.status || "").toLowerCase();
    const itemNames = (order.items || []).map((i) => i.name.toLowerCase()).join(" ");

    return (
      fullName.includes(query) ||
      city.includes(query) ||
      phone.includes(query) ||
      status.includes(query) ||
      itemNames.includes(query)
    );
  });

  return (
    <div className="order add">
      <div className="orders-header-row">
        <h3>Order Page</h3>
        <div className="admin-search-box">
          <input
            type="text"
            placeholder="Search by customer, item, status..."
            value={searchOrderTerm}
            onChange={(e) => setSearchOrderTerm(e.target.value)}
          />
        </div>
      </div>

      <div className="order-list">
        {filteredOrders.length === 0 && <p className="no-admin-data">No orders found matching "{searchOrderTerm}".</p>}
        {filteredOrders.map((order, index) => (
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
              className={
                order.status === "Delivered"
                  ? "status-delivered"
                  : order.status === "Out for delivery"
                  ? "status-out-for-delivery"
                  : "status-processing"
              }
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