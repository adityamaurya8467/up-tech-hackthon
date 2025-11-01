import React, { useContext } from "react";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import EmotionDetectorPage from "./pages/EmotionDetectorPage";
import FeedbackPage from "./pages/FeedbackPage";
import VerificationPage from "./pages/VerificationPage";
import DarkModeToggle from "./components/DarkModeToggle.jsx";
import { DarkModeContext } from "./context/DarkModeContext";
import "./globals.css";

const App = () => {
  const { darkMode } = useContext(DarkModeContext);

  // ✅ Added all v7 flags to silence React Router warnings
  const router = createBrowserRouter(
    [
      { path: "/", element: <VerificationPage /> },
      { path: "/emotion-detector", element: <EmotionDetectorPage /> },
      { path: "/feedback", element: <FeedbackPage /> },
    ],
    {
      future: {
        v7_startTransition: true,
        v7_relativeSplatPath: true,
        v7_fetcherPersist: true,
        v7_normalizeFormMethod: true,
        v7_partialHydration: true,
        v7_skipActionErrorRevalidation: true,
      },
    }
  );

  return (
    <div
      className={
        darkMode
          ? "dark bg-gray-900 text-white min-h-screen"
          : "bg-white text-black min-h-screen"
      }
    >
      <div className="p-4 flex justify-end">
        <DarkModeToggle />
      </div>

      <RouterProvider router={router} />
    </div>
  );
};

export default App;
