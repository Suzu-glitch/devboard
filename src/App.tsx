import {
  Navigate,
  createBrowserRouter,
  RouterProvider,
} from "react-router-dom";
import Layout from "./components/layout/Layout";
import UserNameProvider from "./context/UserNameProvider";
import Profile from "./views/profile/Profile";
import BoardOverview from "./views/board-overview/BoardOverview";
import BoardDetail from "./views/board-detail/BoardDetail";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      { index: true, element: <Navigate to="/boards" replace /> },
      { path: "profile", element: <Profile /> },
      { path: "boards", element: <BoardOverview /> },
      { path: "boards/:id", element: <BoardDetail /> },
    ],
  },
]);

function App() {
  return (
    <UserNameProvider>
      <RouterProvider router={router} />
    </UserNameProvider>
  );
}

export default App;
