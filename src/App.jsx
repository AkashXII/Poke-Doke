import React, { useEffect, useState } from "react";
import { useDebounce } from "use-debounce";
import Search from "./components/Search.jsx";
import PokeCard from "./components/PokeCard.jsx";
import RandPoke from "./components/RandPoke.jsx";
import Auth from "./components/Auth.jsx"; // Supabase Auth UI
import { supabase } from "./supabaseClient.js";

const App = () => {
  const [pokemon, setPokemon] = useState(null);
  const [search, setSearch] = useState("");
  const [debouncedSearch] = useDebounce(search, 500);
  const [user, setUser] = useState(null);

  //Supabase auth session
  useEffect(() => {
    const getUser = async () => {
      const { data } = await supabase.auth.getUser();
      setUser(data.user);
    };
    getUser();

    const { data: listener } = supabase.auth.onAuthStateChange(
      (_event, session) => {
        setUser(session?.user || null);
      }
    );

    return () => {
      listener.subscription.unsubscribe();
    };
  }, []);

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
    if (debouncedSearch) {
      fetchPokemon(debouncedSearch);
    }
  }, [debouncedSearch]);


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
          user_id: user.id,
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


  if (!user) {
    return (
      <main>
        <h1 style={{ textAlign: "center" }}>Welcome to Poke-Doke</h1>
        <Auth /> {}
      </main>
    );
  }

  return (
    <main>
      <div className="wrapper">
        <header className="header">
          <h1>Poke-Doke</h1>
          <Search search={search} setSearch={setSearch} fetchPokemon={fetchPokemon} />
        </header>
        {pokemon && <PokeCard pokemon={pokemon} addToFavorites={addToFavorites} />}
        <RandPoke count={12} addToFavorites={addToFavorites} />
      </div>
    </main>
  );
};

export default App;
