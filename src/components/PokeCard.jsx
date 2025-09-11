import React from "react";


const PokeCard = ({ pokemon }) => {
    const user = localStorage.getItem("uuid");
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
    
    return (
        <div className="poke_card">
            <h2>{pokemon.name}</h2>
            <img
                src={pokemon.sprites?.front_default}
                alt={pokemon.name}
                width="120"
                height="120"
            />
            <p>Types: {pokemon.types.map((t) => t.type.name).join(", ")}</p>
            <p>ID: #{pokemon.id}   
            </p>
            <button onClick={() => addToFavorites(pokemon)}>⭐ Add to Favorites</button>
        </div>
    );
};

export default PokeCard;
