import "./Card.css";
import type React from "react";

interface CardProps {
  title: string;
}
export default function Card(props: React.PropsWithChildren<CardProps>) {
  return (
    <>
      <h2>{props.title}</h2>
      <div>{props.children}</div>
    </>
  );
}
