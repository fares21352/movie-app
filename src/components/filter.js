import React from "react";

const Filter = ({ setFilter }) => {
    return (
        <div className="flex gap-4 mb-4">
            <input
                type="text"
                placeholder="Search by title..."
                className="border p-2 rounded"
                onChange={(e) =>
                    setFilter((prev) => ({ ...prev, title: e.target.value }))
                }
            />
            <input
                type="number"
                min="0"
                max="5"
                placeholder="Min rating"
                className="border p-2 rounded w-24"
                onChange={(e) =>
                    setFilter((prev) => ({ ...prev, rating: Number(e.target.value) }))
                }
            />
        </div>
    );
};

export default Filter;
