import { Outlet } from "react-router-dom";
import Header from "../header/Header";

function Layout() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <main>
        <div className="mx-auto max-w-5xl">
          <Outlet />
        </div>
      </main>
    </div>
  );
}

export default Layout;
