import React, { useState, useEffect } from "react";

const RandPoke = ({ count = 12 }) => {
    const [pokemons, setPokemons] = useState([]);
    const user = localStorage.getItem('uuid');
    const addToFavorites = async (pokemon) => {
        if (!user) {
          alert("Please Sign in to add your favorites!");
          return;
        }
    
        try {
          await fetch("http://localhost:5001/api/favorites", {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify({
              user_id: user,
              pokemon_id: pokemon.id,
              pokemon_name: pokemon.name,
              sprite_url: pokemon.sprites?.front_default,
            }),
          });
          alert(`${pokemon.name} added to favorites!`);
        } catch (error) {
          console.error("Error adding to favorites:", error);
        }
      };
    

    const fetchRandomPokemon = async () => {
        const results = [];

        try {
            for (let i = 0; i < count; i++) {
                const randomID = Math.floor(Math.random() * 1010) + 1;
                const res = await fetch(`https://pokeapi.co/api/v2/pokemon/${randomID}`);
                if (!res.ok) throw new Error("Could not find Pokémon info");
                const data = await res.json();
                results.push({
                    id: data.id,
                    name: data.name,
                    sprite: data.sprites.front_default,
                    types: data.types.map((t) => t.type.name),
                });
            }
            setPokemons(results);
        } catch (error) {
            console.error(error);
        }
    };

    useEffect(() => {
        fetchRandomPokemon();
    }, []);

    return (
        <div>
            <h2>Say Hello!</h2>
            <button onClick={fetchRandomPokemon}>New-Batch!</button>
            <div className="pokemon-grid">
                {pokemons.map((p) => (
                    <div key={p.id} className="pokemon-card">
                        <h3>{p.name}</h3>
                        <img src={p.sprite} alt={p.name} />
                        <p>Types: {p.types.join(", ")}</p>
                        <button onClick={() => addToFavorites(p)}>⭐ Add to Favorites</button>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default RandPoke;
