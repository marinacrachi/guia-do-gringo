import { Card } from "../../components/Card";
import { routes } from "../../routes";
import styles from "./Home.module.css";

export const Home = () => {
  return (
    <>
      <h1>Hello, Nick! 🇧🇷</h1>
      <ul role="list" className={styles.cardList}>
        {routes.map(({ path, title }) => (
          <Card key={path} to={`/${path}`} title={title} />
        ))}
      </ul>
    </>
  );
};
