import type { ReactNode } from "react";
import type { SectionId } from "./types";

import { Phrases } from "./features/phrases";
import { Culture } from "./features/culture";
import { Directions } from "./features/directions";
import { Chat } from "./features/chat";

type AppRoute = {
  path: SectionId;
  title: string;
  element: ReactNode;
};

export const routes: AppRoute[] = [
  {
    path: "phrases",
    title: "Useful Phrases",
    element: <Phrases />,
  },
  {
    path: "culture",
    title: "Culture Tips",
    element: <Culture />,
  },
  {
    path: "directions",
    title: "Directions",
    element: <Directions />,
  },
  {
    path: "chat",
    title: "Chat",
    element: <Chat />,
  },
];
