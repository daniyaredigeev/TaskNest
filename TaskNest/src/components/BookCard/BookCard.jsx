import React from "react";
import styles from "./BookCard.module.css";

export default function BookCard({ book, onRead, readOnly }) {
  return (
    <div className={styles.card}>
      <img src={book.image} alt={book.title} className={styles.image} />
      <h3 className={styles.title}>{book.title}</h3>
      <p className={styles.description}>{book.description}</p>
      <p className={styles.year}>Год: {book.year}</p>
      {!readOnly && (
        <button
          className={styles.button}
          onClick={() => onRead(book.id)}
        >
          Прочитано
        </button>
      )}
    </div>
  );
}
