import { Routes, Route } from "react-router";

import { Home } from "./features/home";
import { AppLayout } from "./components/AppLayout";
import { NotFound } from "./components/NotFound";
import { routes } from "./routes";

function App() {
  return (
    <Routes>
      <Route element={<AppLayout />}>
        <Route index element={<Home />} />
        {routes.map(({ path, element }) => (
          <Route key={path} path={path} element={element} />
        ))}
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}

export default App;
