
import express from 'express';
import cors from 'cors';
import fetch from 'node-fetch';
import { createClient } from '@supabase/supabase-js';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());


const supabase = createClient(process.env.SUPABASE_URL, process.env.SUPABASE_KEY);


app.get("/api/pokemon/:name", async (req, res) => {
  try {
    const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${req.params.name}`);
    if (!response.ok) throw new Error("Pokemon not found");
    const data = await response.json();
    res.json(data);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Pokemon not found" });
  }
});


app.get("/api/random-pokemon", async (req, res) => {
  const count = parseInt(req.query.count) || 12;
  const results = [];
  try {
    for (let i = 0; i < count; i++) {
      const random = Math.floor(Math.random() * 1010) + 1;
      const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${random}`);
      if (!response.ok) throw new Error("Pokemon not found");
      const data = await response.json();
      results.push({
        id: data.id,
        name: data.name,
        sprite: data.sprites.front_default,
        types: data.types.map((t) => t.type.name).join(", "),
      });
    }
    res.json(results);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Failed to fetch random Pokémon" });
  }
});


app.post("/api/favorites", async (req, res) => {
  const { user_id, pokemon_id, pokemon_name, sprite_url } = req.body;
  try {
    const { data, error } = await supabase
      .from("favorites")
      .insert([{ user_id, pokemon_id, pokemon_name, sprite_url }]);

    console.log("Supabase insert result:", { data, error });
    if (error) throw error;
    res.json(data);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: error.message });
  }
});

const PORT = process.env.PORT || 5001;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

