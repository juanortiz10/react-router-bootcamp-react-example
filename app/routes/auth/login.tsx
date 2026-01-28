import type { Route } from "./+types/home";
import Login from "~/pages/auth/login";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Pokedex - Login" },
    { name: "description", content: "Login to continue" },
  ];
}

export default function Home() {
  return <Login />;
}
