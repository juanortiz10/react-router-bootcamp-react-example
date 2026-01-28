import PokemonDetail from "~/pages/pokemon-detail";
import type { Route } from "./+types/home";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Pokedex - Detalle" },
    { name: "description", content: "Detalle de pokemon" },
  ];
}

export default function PokemonDetailRoute({ params }: Route.ComponentProps) {
  return <PokemonDetail id={params?.id} />;
}
