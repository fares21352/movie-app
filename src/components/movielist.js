import React from "react";
import MovieCard from "./moviecard";

const MovieList = ({ movies }) => {
    return (
        <div className="flex flex-wrap gap-4 mt-4">
            {movies.length > 0 ? (
                movies.map((movie, index) => <MovieCard key={index} movie={movie} />)
            ) : (
                <p>No movies found.</p>
            )}
        </div>
    );
};

export default MovieList;
