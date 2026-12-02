import { Card } from "../../components/Card";
import { SECTIONS } from "./data";

export const Home = () => {
  return (
    <>
      <h1>Hello, Nick! 🇧🇷</h1>
      <ul
        role="list"
        style={{
          display: "flex",
          gap: "10px",
          listStyle: "none",
          margin: 0,
          padding: 0,
        }}
      >
        {SECTIONS.map(({ id, title }) => (
          <Card key={id} to={`/${id}`} title={title} />
        ))}
      </ul>
    </>
  );
};
