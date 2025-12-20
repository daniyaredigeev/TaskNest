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
    <main className="p-4">
      <h2 className="text-5xl text-white mb-2">Главная панель</h2>
      <p className="text-gray-400 mb-4">
        Здесь в будущем будут книги, которые вам понравились
      </p>
      <input type="text" placeholder="Enter title" id="title" /> <br />
      <input type="text" placeholder="Enter description" id="description" />
      <br />
      <button onClick={handleAddBoards}>Add Board</button>


      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 mt-6">
        {boards.map((board) => (
          <div
            key={board.id}
            className="bg-slate-800 border rounded-xl p-4
                       flex flex-col
                       hover:border-blue-500 hover:shadow-lg transition"
          >
            <h3 className="text-white text-lg font-semibold mb-2">
              {board.title}
            </h3>
            <p className="text-gray-300 flex-grow">{board.description}</p>
            <p className="text-gray-500 text-sm mt-2">{board.createdAt}</p>
            <button
              onClick={() => handleRemoveBoards(board.id)}
              className="text-red-400 mt-3 self-end"
            >
              Remove
            </button>
          </div>
        ))}
      </div>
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
