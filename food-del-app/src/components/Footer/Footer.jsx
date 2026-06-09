import { assets } from "../../assets/assets";
import './Footer.css'
const Footer = () => {
  return (
    <div className="footer" id="footer">
      <div className="footer-content">
        <div className="footer-content-left">
          <img src={assets.logo} alt="" />
          <p>
            Lorem ipsum dolor sit amet, consectetur adipisicing elit. Officiis
            aperiam, reprehenderit iusto minima quo autem libero similique iure
            voluptatem est deleniti, ratione facere eaque? Distinctio laudantium
            doloribus neque esse non.
          </p>
          <div className="footer-social-icons">
            <img alt="" src={assets.facebook_icon} />
            <img alt="" src={assets.twitter_icon} />
            <img alt="" src={assets.linkedin_icon} />
          </div>
        </div>
        <div className="footer-content-center">
          <h2>Company</h2>
          <ul>
            <li>Home</li>
            <li> About us</li>
            <li> Delivery</li>
            <li>Privacy policy</li>
          </ul>
        </div>
        <div className="footer-content-right">
          <h2>Get IN touch</h2>
          <ul>
            <li> +1 -212-456-7890</li>
            <li> contact@tomato.com</li>
          </ul>
        </div>
      </div>
      <hr />
      <p className="footer-copyright"> Copyright All right reserved</p>
    </div>
  );
};

export default Footer;
