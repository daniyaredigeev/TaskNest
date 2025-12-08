import styles from "./card.module.css";

function Cart({ book }) {
  return (
    <div className={styles.card}>
      <h2>{book.title}</h2>
      <img src={book.image} alt={book.title} />
      <p>Year: {book.year}</p>
      <p>Description: {book.description}</p>
      <button>Add to Cart</button>
    </div>
  );
}

export default Cart;
