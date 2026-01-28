import type { Route } from "./+types/home";
import { Welcome } from "../pages/welcome/welcome";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Pokedex - Home" },
    { name: "description", content: "Welcome to Pokedex!" },
  ];
}

export default function Home() {
  return <Welcome />;
}
