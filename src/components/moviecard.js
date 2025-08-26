import React from "react";

const MovieCard = ({ movie }) => {
    return (
        <div className="border rounded-lg shadow p-3 w-60 text-center bg-black text-white">
            <img src={movie.posterURL} alt={movie.title} className="w-full h-80 object-cover rounded" />
            <h2 className="text-xl font-semibold mt-2">{movie.title}</h2>
            <p className="text-gray-600">{movie.description}</p>
            <p className="text-yellow-500 font-bold">⭐ {movie.rating}</p>
        </div>
    );
};

export default MovieCard;
