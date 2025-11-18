import "./Card.css";
import type React from "react";

interface CardProps {
  title: string;
}
export default function Card(props: React.PropsWithChildren<CardProps>) {
  return (
    <>
      <h3>{props.title}</h3>
      <div>{props.children}</div>
    </>
  );
}
