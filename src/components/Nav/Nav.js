import { Link } from 'react-router-dom';
import "./Nav.scss";

const Nav = () => {
  return (
    <div className="nav_bar">
      <div className="nav_container">
        <ul className="nav-list passion-one-regular">
          <li className="nav_item about">
            <a href="#about">About</a>
          </li>
          <li className="nav_item events">
            <Link to="/Events">Events</Link>
          </li>
          <li className="nav_item donate">
            <a href="#support">Support</a>
          </li>
        </ul>
      </div>
    </div>
  );
};

export default Nav;
