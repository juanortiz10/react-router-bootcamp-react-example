import { Suspense } from "react";
import Pokedex from "./pokedex";

export async function Welcome() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <Pokedex />
    </Suspense>
  );
}
