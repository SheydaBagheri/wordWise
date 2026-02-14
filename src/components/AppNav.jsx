import { NavLink } from "react-router-dom";
import styls from "./AppNav.module.css";

function AppNav() {
  return (
    <nav className={styls.nav}>
      <ul>
        <li>
          <NavLink to="cities">Cities</NavLink>
        </li>
        <li>
          <NavLink to="countries">Countries</NavLink>
        </li>
      </ul>
    </nav>
  );
}

export default AppNav;
