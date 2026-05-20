// import FlipCard from "~/welcome/flip-card";
import type { Route } from "./+types/home";
import { useState } from "react";
import FlipCard from "~/welcome/coba";
import FlipCardDemoShuffel from "~/welcome/flip-card";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "New React Router App" },
    { name: "description", content: "Welcome to React Router!" },
  ];
}

export default function Home() {
  const [isFlipped, setIsFlipped] = useState(false);
  


  return (
    <main className="font-display">
    <FlipCardDemoShuffel/>
    </main>
  );
}
