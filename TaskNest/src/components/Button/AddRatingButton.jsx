// src/components/Rating/AddRatingButton.jsx
import React from "react";

export default function AddRatingButton({ onClick }) {
  return (
    <button
      onClick={onClick}
      className="bg-green-500 hover:bg-green-600 text-white font-semibold py-2 px-4 rounded"
    >
      Создать рейтинг
    </button>
  );
}
