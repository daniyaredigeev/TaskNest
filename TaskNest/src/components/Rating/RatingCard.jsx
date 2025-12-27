import React from "react";

export default function RatingCard({ book }) {
  return (
    <div className="border rounded shadow-md p-4 bg-white flex items-center gap-4">
      <img src={book.image} alt={book.title} className="w-16 h-24 object-cover" />
      <div className="flex-1">
        <h3 className="font-semibold text-lg">{book.title}</h3>
        {book.descriptor && <p className="text-gray-600 text-sm">{book.descriptor}</p>}
        <div className="flex mt-1">
          {Array.from({ length: 5 }, (_, i) => (
            <span
              key={i}
              className={i < book.rating ? "text-yellow-400" : "text-gray-300"}
            >
              ★
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
