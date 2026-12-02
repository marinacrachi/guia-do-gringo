import { Outlet } from "react-router";
import { Footer } from "../Footer";

export const AppLayout = () => {
  return (
    <>
      <header></header>
      <main>
        <Outlet />
      </main>
      <nav aria-label="Main"></nav>
      <Footer />
    </>
  );
};
