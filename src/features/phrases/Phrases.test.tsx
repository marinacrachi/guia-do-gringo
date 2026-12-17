import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { it, expect } from "vitest";
import { MemoryRouter, Routes, Route } from "react-router";
import { Phrases } from ".";
import { phrasesFixture } from "./fixture";

const renderAt = (url: string) =>
  render(
    <MemoryRouter initialEntries={[url]}>
      <Routes>
        <Route path="/phrases" element={<Phrases phrases={phrasesFixture} />} />
      </Routes>
    </MemoryRouter>,
  );

it("acha a frase digitando em inglês", async () => {
  const user = userEvent.setup();
  renderAt("/phrases");
  await user.type(
    screen.getByRole("searchbox", { name: /search phrases/i }),
    "bill",
  );
  expect(screen.getByText("A conta, por favor"));
});

it("filtra por situação vinda da URL", () => {
  renderAt("/phrases?situation=restaurant");

  expect(screen.getByRole("button", { name: "Restaurant" })).toHaveAttribute(
    "aria-pressed",
    "true",
  );
  expect(screen.getByText("A conta, por favor")).toBeInTheDocument();
  expect(screen.queryByText("Onde fica o banheiro?")).not.toBeInTheDocument();
});

it("ignora situação inválida na URL e mostra todas", () => {
  renderAt("/phrases?situation=banana");

  expect(screen.getByRole("button", { name: "All" })).toHaveAttribute(
    "aria-pressed",
    "true",
  );
  expect(screen.getByRole("status")).toHaveTextContent(
    `${phrasesFixture.length} phrases found`,
  );
});

it("estado vazio: Clear filters limpa a busca e o filtro", async () => {
  const user = userEvent.setup();
  renderAt("/phrases?situation=restaurant");
  const search = screen.getByRole("searchbox", { name: /search phrases/i });

  await user.type(search, "banheiro");
  expect(screen.getByText(/no phrases found/i)).toBeInTheDocument();

  await user.click(screen.getByRole("button", { name: "Clear filters" }));

  expect(search).toHaveValue("");
  expect(screen.getByRole("button", { name: "All" })).toHaveAttribute(
    "aria-pressed",
    "true",
  );
  expect(screen.getByRole("status")).toHaveTextContent(
    `${phrasesFixture.length} phrases found`,
  );
});
