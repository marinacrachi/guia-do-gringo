import { Link } from "react-router";
import type { CardProps } from "./types";

export const Card = ({ to, title }: CardProps) => {
  return (
    <li
      style={{
        border: "solid 1px black",
        borderRadius: "10px",
        padding: "10px",
      }}
    >
      {to ? (
        <Link to={to}>
          <h2>{title}</h2>
        </Link>
      ) : (
        <h2>{title}</h2>
      )}
    </li>
  );
};
