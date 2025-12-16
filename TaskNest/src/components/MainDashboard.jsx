import React, { useState } from "react";
function MainDashboard() {
  const [boards, setBoards] = useState([
    {
      id: 1,
      title: "Учебная доска",
      description: "Доска для заданий и конспектов по React",
      createdAt: "2025-03-15",
    },
  ]);

  const handleAddBoards = () => {
    const title = document.querySelector("#title").value;
    const description = document.querySelector("#description").value;
    

    const newBoard = {
      id: Date.now(),
      title: title,
      description: description,
      createdAt: new Date().toISOString(),
    };
    setBoards((prevBoards) => [...prevBoards, newBoard]);

    document.querySelector("#title").value = "";
    document.querySelector("#description").value = "";
  
  };

  const handleRemoveBoards = (id) => {
    setBoards(boards.filter((board) => board.id !== id));
  };

  return (
    <main style={{ padding: "16px" }}>
      <h2>Главная панель</h2>
      <p>Здесь в будущем будут книги, которые вам понравились</p>
      <input type="text" placeholder="Enter title" id="title" /> <br />
      <input type="text" placeholder="Enter description" id="description" />
      <br />
      
      <button onClick={handleAddBoards}>Add Board</button>
      <ul>
        {boards.map((board) => (
          <li key={board.id}>
            {board.title} {board.description} from {board.createdAt}
            <button onClick={() => handleRemoveBoards(board.id)}>Remove</button>
          </li>
        ))}
      </ul>
      <div
        style={{
          marginTop: "16px",
          padding: "16px",
          border: "1px solid #ddd",
          borderRadius: "8px",
          backgroundColor: "#ffffff",
        }}
      >
        <h3>Пример блока</h3>
        <p>Это просто заглушка, чтобы увидеть структуру страницы.</p>
      </div>
    </main>
  );
}

export default MainDashboard;
