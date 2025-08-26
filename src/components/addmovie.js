import React, { useState } from "react";

const AddMovie = ({ addMovie }) => {
    const [newMovie, setNewMovie] = useState({
        title: "",
        description: "",
        posterURL: "",
        rating: 0,
    });

    const handleAdd = () => {
        if (newMovie.title && newMovie.posterURL) {
            addMovie(newMovie);
            setNewMovie({ title: "", description: "", posterURL: "", rating: 0 });
        } else {
            alert("Please fill title and poster URL");
        }
    };

    return (
        <div className="flex flex-col gap-2 mb-4">
            <input
                type="text"
                placeholder="Movie title"
                className="border p-2 rounded"
                value={newMovie.title}
                onChange={(e) => setNewMovie({ ...newMovie, title: e.target.value })}
            />
            <input
                type="text"
                placeholder="Description"
                className="border p-2 rounded"
                value={newMovie.description}
                onChange={(e) =>
                    setNewMovie({ ...newMovie, description: e.target.value })
                }
            />
            <input
                type="text"
                placeholder="Poster URL"
                className="border p-2 rounded"
                value={newMovie.posterURL}
                onChange={(e) =>
                    setNewMovie({ ...newMovie, posterURL: e.target.value })
                }
            />
            <input
                type="number"
                placeholder="Rating (0-5)"
                className="border p-2 rounded w-24"
                value={newMovie.rating}
                onChange={(e) =>
                    setNewMovie({ ...newMovie, rating: Number(e.target.value) })
                }
            />
            <button
                onClick={handleAdd}
                className="bg-blue-500 text-white p-2 rounded hover:bg-blue-600"
            >
                Add Movie
            </button>
        </div>
    );
};

export default AddMovie;
