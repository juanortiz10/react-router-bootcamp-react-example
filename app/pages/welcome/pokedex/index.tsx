"use client";
import { useEffect, useState } from "react";

import useFetch from "~/hooks/useFetch";
import Error from "./error";
import Loading from "./loading";
import Pokemon from "./pokemon";
import type {
  PokemonListResponse,
  Pokemon as PokemonType,
} from "~/types/pokemon";

const Pokedex = () => {
  const [pokemonsDetails, setPokemonsDetails] = useState<PokemonType[]>([]);

  // Agregar la bandera de error y cargando para el detalle de la lista completa de pokemons TODO: Tarea
  // TODO: Agregar paginacion

  const {
    data: pokemonList,
    error,
    loading: isLoadingPokemonList,
  } = useFetch<PokemonListResponse>(
    "https://pokeapi.co/api/v2/pokemon?limit=50&offset=0",
  );

  useEffect(() => {
    if (!pokemonList?.results) {
      return;
    }

    const fetchPokemonDetails = async () => {
      try {
        const pokemonDetailsResponse = await Promise.all(
          pokemonList?.results.map(async (pokemon) => {
            const res = await fetch(pokemon.url);
            return res.json();
          }),
        );

        setPokemonsDetails(pokemonDetailsResponse);
      } catch (error) {
        console.error(error);
      }
    };

    fetchPokemonDetails();
  }, [pokemonList?.results]);

  if (error?.length) {
    return <Error msg={error} />;
  }

  if (isLoadingPokemonList) {
    return <Loading />;
  }

  return (
    <div className="min-h-screen p-4">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-wrap gap-4">
          {pokemonsDetails.map((pokemon, index) => (
            <Pokemon key={`pokemon-${pokemon.name}-${index}`} {...pokemon} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Pokedex;
