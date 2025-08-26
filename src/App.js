import React, { useState } from "react";
import MovieList from "./components/movielist";
import Filter from "./components/filter";
import AddMovie from "./components/addmovie";


function App() {
  const [movies, setMovies] = useState([
    {
      title: "Inception",
      description: "A mind-bending thriller",
      posterURL: "https://m.media-amazon.com/images/I/51zUbui+gbL._AC_.jpg",
      rating: 5,
    },
    {
      title: "Interstellar",
      description: "Exploring space and time",
      posterURL: "https://m.media-amazon.com/images/I/91kFYg4fX3L._SY679_.jpg",
      rating: 4,
    },
  ]);

  const [filter, setFilter] = useState({ title: "", rating: 0 });

  const addMovie = (newMovie) => setMovies([...movies, newMovie]);

  const filteredMovies = movies.filter(
    (movie) =>
      movie.title.toLowerCase().includes(filter.title.toLowerCase()) &&
      movie.rating >= filter.rating
  );

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-4">My Movie App</h1>
      <Filter setFilter={setFilter} />
      <AddMovie addMovie={addMovie} />
      <MovieList movies={filteredMovies} />

    </div>
  );
}

export default App;
