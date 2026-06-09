import { useState } from "react";
import { assets } from "../../assets/assets";
import "./LoginPopup.css";
import { useContext } from "react";
import { StoreContext } from "../context/store-context";
import axios from "axios";

const LoginPopup = ({ setShowLogin }) => {
  const { url, setToken } = useContext(StoreContext);
  const [currState, setCurrState] = useState("Login");

  // const handleSubmit = (event) => {
  //   event.preventDefault();
  // };

  const [data, setData] = useState({
    name: "",
    email: "",
    password: "",
  });

  const onChangeHandler = (event) => {
    const name = event.target.name;
    const value = event.target.value;

    setData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };
  // useEffect(()=>{
  //   console.log(data);

  // },[data])

  const onLogin = async (event) => {
    event.preventDefault();
    let newUrl = url;
    if (currState === "Login") {
      newUrl += "/api/user/login";
    } else {
      newUrl += "/api/user/register";
    }
    console.log("url",url);
    console.log("new",newUrl);
    
    const response = await axios.post(newUrl, data);
    if (response.data.success) {
      setToken(response.data.token);
      localStorage.setItem("token", response.data.token);
      setShowLogin(false);
    } else {
      alert(response.data.message);
    }
  };

  return (
    <div
      className="login-popup"
      role="dialog"
      aria-modal="true"
      aria-label={currState}
    >
      <form className="login-popup-container" onSubmit={onLogin}>
        <div className="login-popup-title">
          <h2>{currState}</h2>
          <button
            type="button"
            className="login-popup-close"
            onClick={() => setShowLogin(false)}
            aria-label="Close"
          >
            <img src={assets.cross_icon} alt="" />
          </button>
        </div>

        <div className="login-popup-inputs">
          {currState === "Sign Up" && (
             <input
              type="text"
              placeholder="Your name"
              required
              value={data.name}
              name="name"
              onChange={onChangeHandler}
            />
          )}  
         
          <input
            type="email"
            placeholder="Your email"
            required
            name="email"
            value={data.email}
            onChange={onChangeHandler}
          />
          <input
          name="password"
            type="password"
            placeholder="Password"
            required
            value={data.password}
            onChange={onChangeHandler}
          />
        </div>

        <button type="submit">
          {currState === "Sign Up" ? "Create account" : "Login"}
        </button>

        <div className="login-popup-condition">
          <input type="checkbox" required />
          <p>By continuing, I agree to the terms of use and privacy policy.</p>
        </div>

        {currState === "Login" ? (
          <p>
            Create a new account?{" "}
            <button type="button" onClick={() => setCurrState("Sign Up")}>
              Click here
            </button>
          </p>
        ) : (
          <p>
            Already have an account?{" "}
            <button type="button" onClick={() => setCurrState("Login")}>
              Login here
            </button>
          </p>
        )}
      </form>
    </div>
  );
};

export default LoginPopup;
