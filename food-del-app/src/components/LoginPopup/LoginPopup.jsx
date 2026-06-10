import { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import { assets } from "../../assets/assets";
import "./LoginPopup.css";
import { StoreContext } from "../context/store-context";
import axios from "axios";

const LoginPopup = ({ setShowLogin }) => {
  const navigate = useNavigate();
  const { url, setToken } = useContext(StoreContext);
  const [currState, setCurrState] = useState("Login");
  const [successMessage, setSuccessMessage] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [pendingClose, setPendingClose] = useState(false);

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
  const switchState = (state) => {
    setCurrState(state);
    setSuccessMessage("");
    setErrorMessage("");
  };

  const onLogin = async (event) => {
    event.preventDefault();
    setErrorMessage("");
    setSuccessMessage("");
    setIsSubmitting(true);

    const endpoint =
      currState === "Login" ? "/api/user/login" : "/api/user/register";

    try {
      const response = await axios.post(url + endpoint, data);

      if (response.data.success) {
        if (currState === "Sign Up") {
          setSuccessMessage("Registered successfully!");
          setData((prev) => ({ ...prev, name: "", password: "" }));

          setTimeout(() => {
            setCurrState("Login");
            setSuccessMessage("Registered successfully! Please log in.");
          }, 1500);
        } else {
          setToken(response.data.token);
          localStorage.setItem("token", response.data.token);
          setSuccessMessage("Logged in successfully!");
          setPendingClose(true);

          setTimeout(() => {
            setShowLogin(false);
            setPendingClose(false);
            navigate("/");
          }, 1500);
        }
      } else {
        setErrorMessage(response.data.message || "Something went wrong");
      }
    } catch (error) {
      console.log(error);
      setErrorMessage("Something went wrong. Please try again.");
    } finally {
      setIsSubmitting(false);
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

        {successMessage && (
          <p className="login-popup-success">{successMessage}</p>
        )}

        {errorMessage && (
          <p className="login-popup-error">{errorMessage}</p>
        )}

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

        <button type="submit" disabled={isSubmitting || pendingClose}>
          {isSubmitting
            ? "Please wait..."
            : currState === "Sign Up"
              ? "Create account"
              : "Login"}
        </button>

        <div className="login-popup-condition">
          <input type="checkbox" required />
          <p>By continuing, I agree to the terms of use and privacy policy.</p>
        </div>

        {currState === "Login" ? (
          <p>
            Create a new account?{" "}
            <button type="button" onClick={() => switchState("Sign Up")}>
              Click here
            </button>
          </p>
        ) : (
          <p>
            Already have an account?{" "}
            <button type="button" onClick={() => switchState("Login")}>
              Login here
            </button>
          </p>
        )}
      </form>
    </div>
  );
};

export default LoginPopup;
