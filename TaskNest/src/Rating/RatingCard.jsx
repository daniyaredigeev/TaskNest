import React from "react";

export default function RatingCard({ book }) {
  const stars = Array.from({ length: 5 }, (_, i) => i < (book.rating || 0));

  return (
    <div className="border rounded shadow-md p-4 bg-white flex flex-col items-center">
      <img
        src={book.image}
        alt={book.title}
        className="w-24 h-32 object-cover mb-2"
      />
      <h3 className="font-semibold text-lg mb-1">{book.title}</h3>
      {book.descriptor && (
        <p className="text-gray-600 text-sm mb-2">{book.descriptor}</p>
      )}
      <div className="flex">
        {stars.map((filled, idx) => (
          <span
            key={idx}
            className={filled ? "text-yellow-400" : "text-gray-300"}
          >
            ★
          </span>
        ))}
      </div>
      {book.rating && (
        <p className="text-sm text-gray-500 mt-1">Рейтинг: {book.rating} ⭐</p>
      )}
    </div>
  );
}
