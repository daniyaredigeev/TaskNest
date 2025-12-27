// Button.jsx
import React from "react";
import styles from "./Button.module.scss";

function Button({ addBook }) {
  const handleClick = () => {
    // Создаем новую книгу
    const newBook = {
      id: Date.now(), // уникальный id
      title: "Новая книга",
      year: "2025",
      description: "Описание новой книги",
      image: "https://s3.stroi-news.ru/img/kartinki-dlya-oblozhki-knigi-2.jpg",
      isRead: false,
    };

    addBook(newBook); // добавляем книгу в состояние
  };

  return (
    <div>
      <button className={styles.button} onClick={handleClick}>
        Добавить книгу
      </button>
    </div>
  );
}

export default Button;
