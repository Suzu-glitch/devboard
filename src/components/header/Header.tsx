import { Link } from "react-router-dom";

function Header() {
  return (
    <header className="border-b border-brand bg-header">
      <nav className="mx-auto flex h-16 max-w-5xl items-center justify-between px-6">
        <span className="text-lg font-bold text-primary">Devboard</span>
        <ul className="flex gap-6">
          <li>
            <Link
              to="/boards"
              className="text-gray-300 transition-colors hover:text-primary"
            >
              Boards
            </Link>
          </li>
          <li>
            <Link
              to="/profile"
              className="text-gray-300 transition-colors hover:text-primary"
            >
              Profil
            </Link>
          </li>
        </ul>
      </nav>
    </header>
  );
}

export default Header;
