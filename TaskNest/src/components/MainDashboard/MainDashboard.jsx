// MainDashboard.jsx
import React, { useState } from "react";
import { books as initialBooks } from "../../data/books";
import BookCard from "../BookCard/BookCard";
import Button from "../Button/Button"; // кнопка для добавления книги
import AddRatingButton from "../Button/AddRatingButton"; // новая кнопка для рейтинга
import styles from "./Dashboard.module.css";

// Компонент рейтинга
function RatingCard({ rating }) {
  const stars = Array.from({ length: 5 }, (_, i) => i < rating.value);
  return (
    <div className="border rounded shadow-md p-4 bg-white flex flex-col items-start mb-2">
      <h3 className="font-semibold text-lg">{rating.book.title}</h3>
      {rating.descriptor && <p className="text-gray-600 text-sm">{rating.descriptor}</p>}
      <div className="flex">
        {stars.map((filled, idx) => (
          <span key={idx} className={filled ? "text-yellow-400" : "text-gray-300"}>★</span>
        ))}
      </div>
    </div>
  );
}

export default function MainDashboard() {
  const [books, setBooks] = useState(
    initialBooks.map((book) => ({
      ...book,
      isRead: false,
    }))
  );

  const [ratings, setRatings] = useState([]);
  const [showBookForm, setShowBookForm] = useState(false);
  const [showRatingForm, setShowRatingForm] = useState(false);

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [year, setYear] = useState("");

  const [selectedBookId, setSelectedBookId] = useState("");
  const [ratingValue, setRatingValue] = useState(1);
  const [descriptor, setDescriptor] = useState("");
  const [filterStars, setFilterStars] = useState("");

  const markAsRead = (id) => {
    setBooks((prev) =>
      prev.map((book) =>
        book.id === id ? { ...book, isRead: true } : book
      )
    );
  };

  const addBook = (book) => {
    setBooks((prev) => [...prev, book]);
  };

  const handleConfirmBook = () => {
    if (!title) return;
    const newBook = {
      id: Date.now(),
      title,
      description: description || "Описание новой книги",
      year: year || new Date().getFullYear().toString(),
      image: "https://avatars.mds.yandex.net/i?id=ed65193c217e64590c8d4e350d1c28d2b015225f-9067770-images-thumbs&n=13",
      isRead: false,
    };
    addBook(newBook);
    setTitle("");
    setDescription("");
    setYear("");
    setShowBookForm(false);
  };

  const handleConfirmRating = () => {
    if (!selectedBookId) return;
    const book = books.find((b) => b.id === parseInt(selectedBookId));
    setRatings((prev) => [
      ...prev,
      {
        id: Date.now(),
        book,
        value: ratingValue,
        descriptor,
      },
    ]);
    setSelectedBookId("");
    setRatingValue(1);
    setDescriptor("");
    setShowRatingForm(false);
  };

  const unreadBooks = books.filter((book) => !book.isRead);
  const readBooks = books.filter((book) => book.isRead);

  const filteredRatings = filterStars
    ? ratings.filter((r) => r.value === parseInt(filterStars))
    : ratings;

  return (
    <main className={styles.main}>
      {/* Кнопка добавления книги */}
      <div className="mb-6 flex justify-center">
        {!showBookForm && <Button addBook={() => setShowBookForm(true)} />}
      </div>

      {/* Форма добавления книги */}
      {showBookForm && (
        <div className="mb-6 p-4 border rounded shadow-md bg-white">
          <input
            type="text"
            placeholder="Название книги"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="mb-2 p-2 border rounded w-full"
          />
          <input
            type="text"
            placeholder="Описание"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="mb-2 p-2 border rounded w-full"
          />
          <input
            type="text"
            placeholder="Год"
            value={year}
            onChange={(e) => setYear(e.target.value)}
            className="mb-4 p-2 border rounded w-full"
          />
          <div className="flex justify-center">
            <button
              onClick={handleConfirmBook}
              className="bg-green-500 hover:bg-blue-600 text-white font-semibold py-2 px-6 rounded"
            >
              Подтвердить
            </button>
          </div>
        </div>
      )}

      <h1 className={styles.title}>Моя библиотека</h1>

      {/* Непрочитанные */}
      <section>
         <h2 className="text-center text-xl font-semibold mb-4">
    📚 Непрочитанные
  </h2>
        <div className={styles.grid}>
          {unreadBooks.map((book) => (
            <BookCard key={book.id} book={book} onRead={markAsRead} />
          ))}
        </div>
      </section>

      {/* Прочитанные */}
      <section>
      
  <h2 className="text-center text-xl font-semibold mb-4">
    ✅ Прочитанные
  </h2>
        <div className={styles.grid}>
          {readBooks.map((book) => (
            <BookCard key={book.id} book={book} readOnly={true} />
          ))}
        </div>
      </section>

      {/* Секция рейтинга */}
      <section>
      
  <h2 className="text-center text-xl font-semibold mb-4">
    🌟 Рейтинг
  </h2>

       <div className="mb-4 flex justify-center">
          {!showRatingForm && (
            <AddRatingButton onClick={() => setShowRatingForm(true)} />
          )}
        </div>

        {/* Форма добавления рейтинга */}
        {showRatingForm && (
          <div className="mb-6 p-4 border rounded shadow-md bg-white">
            <select
              value={selectedBookId}
              onChange={(e) => setSelectedBookId(e.target.value)}
              className="mb-2 p-2 border rounded w-full"
            >
              <option value="">Выберите прочитанную книгу</option>
              {readBooks.map((book) => (
                <option key={book.id} value={book.id}>
                  {book.title}
                </option>
              ))}
            </select>

            {/* Рейтинг звездочками */}
            <div className="mb-2 flex ">
              {[1, 2, 3, 4, 5].map((n) => (
                <span
                  key={n}
                  className={`text-2xl cursor-pointer ${
                    n <= ratingValue ? "text-yellow-400" : "text-gray-300"
                  }`}
                  onClick={() => setRatingValue(n)}
                >
                  ★
                </span>
              ))}
            </div>

            <input
              type="text"
              placeholder="Дескриптор"
              value={descriptor}
              onChange={(e) => setDescriptor(e.target.value)}
              className="mb-2 p-2 border rounded w-full"
            />

            <div className="flex justify-center">
              <button
                onClick={handleConfirmRating}
                className="bg-green-500 hover:bg-green-600 text-white font-semibold py-2 px-6 rounded"
              >
                Подтвердить рейтинг
              </button>
            </div>
          </div>
        )}

        {/* Фильтр по звездам */}
        <div className="mb-2 flex justify-center">
          <select
            value={filterStars}
            onChange={(e) => setFilterStars(e.target.value)}
            className="p-2 border rounded"
          >
            <option value="">Все рейтинги</option>
            {[1, 2, 3, 4, 5].map((n) => (
              <option key={n} value={n}>
                {n} звезды
              </option>
            ))}
          </select>
        </div>

        {/* Список рейтингов */}
        <div>
          {filteredRatings
            .sort((a, b) => b.value - a.value)
            .map((rating) => (
              <RatingCard key={rating.id} rating={rating} />
            ))}
        </div>
      </section>
    </main>
  );
}
