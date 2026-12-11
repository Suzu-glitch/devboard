import { useContext } from "react";
import { CircleUser, LayoutDashboard } from "lucide-react";
import { Link } from "react-router-dom";
import { UserNameContext } from "../../context/UserNameContext";

function Header() {
  const { userName } = useContext(UserNameContext);

  return (
    <header className="border-b border-brand bg-header">
      <nav className="mx-auto flex h-16 max-w-5xl items-center justify-between px-6">
        <Link
          to="/boards"
          className="flex items-center gap-2 text-lg font-bold text-primary"
        >
          <LayoutDashboard className="h-5 w-5" />
          Devboard
        </Link>
        <Link
          to="/profile"
          className="flex items-center gap-2 text-sm text-gray-400 transition-colors hover:text-primary"
        >
          <CircleUser className="h-5 w-5" />
          <span className="font-medium text-gray-200">
            {userName || "Nutzer"}
          </span>
        </Link>
      </nav>
    </header>
  );
}

export default Header;
