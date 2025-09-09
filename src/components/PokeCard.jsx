import React from "react";

const PokeCard = ({ pokemon }) => {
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
