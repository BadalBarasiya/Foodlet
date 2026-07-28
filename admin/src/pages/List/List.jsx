import { useEffect, useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import { url } from "../../assets/assets";
import "./List.css";

const List = () => {
  const [list, setList] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");

  const fetchList = async () => {
    const response = await axios.get(`${url}/api/food/list`);

    if (response.data.success) {
      setList(response.data.data);
    } else {
      toast.error("Error fetching food list");
    }
  };

  const removeFood = async (foodId) => {
    const response = await axios.post(`${url}/api/food/remove`, { id: foodId });

    if (response.data.success) {
      toast.success(response.data.message);
      await fetchList();
    } else {
      toast.error(response.data.message);
    }
  };

  useEffect(() => {
    fetchList();
  }, []);

  const filteredList = list.filter((item) => {
    const query = searchTerm.trim().toLowerCase();
    return (
      !query ||
      item.name.toLowerCase().includes(query) ||
      item.category.toLowerCase().includes(query)
    );
  });

  return (
    <div className="list add flex-col">
      <div className="list-header-row">
        <p>All Foods List</p>
        <div className="admin-search-box">
          <input
            type="text"
            placeholder="Search by name or category..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>
      <div className="list-table">
        <div className="list-table-format title">
          <b>Image</b>
          <b>Name</b>
          <b>Category</b>
          <b>Price</b>
          <b>Action</b>
        </div>
        {filteredList.map((item) => (
          <div key={item._id} className="list-table-format">
            <img
              src={`${url}/images/${item.image}`}
              alt={item.name}
              onError={(e) => {
                e.currentTarget.onerror = null;
                e.currentTarget.src = `https://placehold.co/54x54/f5f5f5/aaaaaa?text=${encodeURIComponent(item.category || "Food")}`;
              }}
            />
            <p>{item.name}</p>
            <p>{item.category}</p>
            <p>${item.price}</p>
            <button type="button" onClick={() => removeFood(item._id)} className="cursor">
              X
            </button>
          </div>
        ))}
        {filteredList.length === 0 && (
          <div className="no-admin-data">No food items found matching "{searchTerm}"</div>
        )}
      </div>
    </div>
  );
};

export default List;
