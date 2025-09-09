import React, {useEffect, useState} from "react";
import {useDebounce} from 'use-debounce'
import Search from "./components/Search.jsx";
import PokeCard from "./components/PokeCard.jsx";
import RandPoke from "./components/RandPoke.jsx";


const App = () => {
    const [pokemon, setPokemon] = useState(null);
    const [search, setSearch] = useState("");
    const[debouncedSearch]=useDebounce(search,500)

    const fetchPokemon = async (search) => {

        try {
            const response = await fetch(
                `http://localhost:5001/api/pokemon/${search.toLowerCase()}`
            );
            if (!response.ok) throw new Error("Could not find Pokemon");

            const data = await response.json();
            setPokemon(data);
        } catch (error) {
            console.error(error);
            setPokemon(null);
        }
    };
    useEffect(() => {
        if(debouncedSearch){
            fetchPokemon(debouncedSearch)
        }
    },[debouncedSearch])

    const addToFavorites = async (pokemon) => {
        const user_id = "CURRENT_USER_ID"; // supabase
        try {
          await fetch("http://localhost:5001/api/favorites", {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify({
              user_id,
              pokemon_id: pokemon.id,
              pokemon_name: pokemon.name,
              sprite_url:pokemon.sprites?.front_default,
            }),
          });
          alert(`${pokemon.name} added to favorites!`);
        } catch (error) {
          console.error("Error adding to favorites:", error);
        }
      };


    return (
        <main>
            <div className="wrapper">
                <header className="header">
                    <h1>Poke-Doke</h1>
                    <Search search={search} setSearch={setSearch} fetchPokemon={fetchPokemon} />
                </header>
                {pokemon && <PokeCard pokemon={pokemon} addToFavorites={addToFavorites}/>}
                <RandPoke count={12} addToFavorites={addToFavorites} />
            </div>
        </main>
    );
};

export default App;
