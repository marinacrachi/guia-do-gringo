import { NavLink } from "react-router";
import { routes } from "../../routes";
import styles from "./NavBar.module.css";

const linkStyle = (isActive: boolean) => {
  if (isActive) return `${styles.linkItem} ${styles.activeLinkItem}`;

  return styles.linkItem;
};

export const NavBar = () => {
  return (
    <ul role="list" className={styles.linkList}>
      <li>
        <NavLink className={({ isActive }) => linkStyle(isActive)} to="/" end>
          Home
        </NavLink>
      </li>
      {routes.map(({ path, title }) => (
        <li key={path}>
          <NavLink
            className={({ isActive }) => linkStyle(isActive)}
            to={`/${path}`}
          >
            {title}
          </NavLink>
        </li>
      ))}
    </ul>
  );
};
