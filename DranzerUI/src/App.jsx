import React from "react";
import { Routes, Route } from "react-router-dom";
import HomePage from "./pages/HomePage";
import ViewNote from "./pages/ViewNote";
import CreateNote from "./pages/CreateNote";
import toast from "react-hot-toast";
import "./App.css";
const App = () => {
  return (
    <div className="app-body">
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/createNote" element={<CreateNote />} />
        <Route path="/viewNote/:id" element={<ViewNote />} />
      </Routes>
    </div>
  );
};

export default App;
