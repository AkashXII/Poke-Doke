
import React from "react";

const Search = ({ search, setSearch, fetchPokemon }) => {
  return (
    <div className="search">
      <input
        value={search}
        placeholder="Search Your Pokemon"
        onChange={(e) => setSearch(e.target.value)}
      />
    </div>
  );
};

export default Search;
