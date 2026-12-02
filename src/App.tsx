import { Routes, Route } from "react-router";
import { Home } from "./features/home";
import { AppLayout } from "./components/AppLayout";
import { Phrases } from "./features/phrases";
import { Culture } from "./features/culture";
import { Directions } from "./features/directions";
import { Chat } from "./features/chat";
import { NotFound } from "./components/NotFound";

function App() {
  return (
    <Routes>
      <Route element={<AppLayout />}>
        <Route index element={<Home />} />
        <Route path="phrases" element={<Phrases />} />
        <Route path="culture" element={<Culture />} />
        <Route path="directions" element={<Directions />} />
        <Route path="chat" element={<Chat />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}

export default App;
