import Cart from "./cart.jsx";
import Sidebar from "./components/Sidebar";
import Header from "./components/Header";
import MainDashboard from "./components/MainDashboard";
import MyComponent from "./MyComponent.jsx";
import { useState } from "react";
import React from "react";
import Button from "./button.jsx";

function App() {
  const books = [
    {
      id: 1,
      title: "1984",
      year: "1949",
      description: "Книга о будущем",
      image:
        "https://simg.marwin.kz/media/catalog/product/f/u/fullimage_18_123.jpg",
    },
    {
      id: 2,
      title: "Грозовой перевал",
      year: "1847",
      description: "Роман о любви и мести",
      image:
        "https://knigomania.com.ua/image/catalog/products/2023/16/grozovoy-pereval_4698.jpg",
    },
    {
      id: 3,
      title: "Унесенные ветром",
      year: "1936",
      description: "Роман о любви и войне",
      image:
        "https://simg.marwin.kz/media/catalog/product/cache/41deb699a7fea062a8915debbbb0442c/c/o/mitchell_m_unesennye_vetrom_t_1.jpg",
    },
    {
      id: 4,
      title: "Портрет Дориана Грея",
      year: "1890",
      description: "Роман о красоте и морали",
      image:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT_DeDq1diS9X1x1ANY_V7cz9uQoP5W5AnmnA&s",
    },
    {
      id: 5,
      title: "Поющие в терновнике",
      year: "1977",
      description: "Эпическая сага о любви и семье",
      image:
        "https://simg.marwin.kz/media/catalog/product/cache/41deb699a7fea062a8915debbbb0442c/c/o/cover1__w600_134_419.jpg",
    },
    {
      id: 6,
      title: "Идиот",
      year: "1869",
      description: "Роман о человеческой доброте и зле",
      image:
        "https://simg.marwin.kz/media/catalog/product/cache/41deb699a7fea062a8915debbbb0442c/c/o/dostoevskiy_f_m_idiot_12.jpg",
    },
    {
      id: 7,
      title: "Цветы для Элджернона",
      year: "1959",
      description:
        "Научно-фантастический роман о человеке с умственной отсталостью",
      image:
        "https://simg.marwin.kz/media/catalog/product/cache/41deb699a7fea062a8915debbbb0442c/f/u/fullimage_19_100.jpg",
    },
  ];

  return (
    <div style={{ display: "flex" }}>
      <Sidebar />
      <div style={{ flex: 1, display: "flex", flexDirection: "column" }}>
        <Header />
        <MainDashboard />
        <div className="cards-container">
          {books.map((book) => (
            <Cart key={book.id} book={book} />
          ))}
          <MyComponent></MyComponent>
          <Button></Button>
        </div>
      </div>
    </div>
  );
}

export default App;
