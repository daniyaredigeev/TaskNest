function Header() {
  return (
    <header className="bg-slate-800 px-4 py-3">
      <div className="flex items-center justify-between">
  
        <h1 className="text-white text-xl font-bold">
          Электронная книжная полка
        </h1>


        <nav className="flex gap-6">
          <a
            href="#"
            className="text-gray-300 hover:text-white transition font-bold"
          >
            Главная
          </a>
          <a
            href="#"
            className="text-gray-300 hover:text-white transition font-bold"
          >
            Настройки
          </a>
          <a
            href="#"
            className="text-gray-300 hover:text-white transition font-bold"
          >
            История
          </a>
        </nav>
      </div>
    </header>
  );
}

export default Header;
