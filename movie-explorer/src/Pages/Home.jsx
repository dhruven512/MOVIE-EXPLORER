import React, { useState, useEffect, useRef } from "react";
import MovieList from "../Components/MovieList";

const Home = () => {
  //movies details store

  const [movies, SetMovies] = useState([]);
  const [loading, setLoading] = useState(false);

  const inputRef = useRef();

  const fetchMovies = async (query) => {
    setLoading(true);
    const res = await fetch(
      `http://www.omdbapi.com/?apikey=47a49b1f&s=${query}`
    );
    const data = await res.json();
    console.log(data);
    SetMovies(data.Search || []);
    setLoading(false);
  };
  //jab component load hoga first time jese kuch return karega tab apne aap chalega
  useEffect(() => {
    fetchMovies("Avengers");
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    const query = inputRef.current.value.trim();
    if (query) fetchMovies(query);
  };

  return (
    <div className="home">
      <form onSubmit={handleSearch}>
        <input
          ref={inputRef}
          className="searchInput"
          placeholder="Search for a movie..."
        />
        <button type="submit">Search 🔎</button>
      </form>
      {/* ternary operator */}
      {loading ? <p>Loading...</p> : <MovieList movies={movies} />}
    </div>
  );
};

export default Home;
