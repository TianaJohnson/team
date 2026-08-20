import "./Nav.scss";

const Nav = () => {
  return (
    <div className="nav_bar">
      <ul className="nav-list passion-one-regular">
        <li className="nav_item about">
          <a href="#">About</a>
        </li>
        <li className="nav_item events">Events</li>
        <li className="nav_item donate">Donate</li>
      </ul>
    </div>
  );
};

export default Nav;
