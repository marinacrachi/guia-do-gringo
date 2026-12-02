import { Outlet } from "react-router";
import { Footer } from "../Footer";
import styles from "./AppLayout.module.css";
import { NavBar } from "../NavBar";

export const AppLayout = () => {
  return (
    <>
      <header></header>
      <main className={styles.page}>
        <Outlet />
      </main>
      <nav className={styles.nav} aria-label="Main">
        <NavBar />
      </nav>
      <Footer />
    </>
  );
};
