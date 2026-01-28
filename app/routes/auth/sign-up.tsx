import type { Route } from "./+types/home";
import SignUp from "~/pages/auth/sign-up";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Pokedex - Sign up" },
    { name: "description", content: "Sign up to continue" },
  ];
}

export default function Home() {
  return <SignUp />;
}
