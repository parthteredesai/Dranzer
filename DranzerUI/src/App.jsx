import React from "react";
import { Routes, Route } from "react-router-dom";
import HomePage from "./pages/HomePage";
import ViewNote from "./pages/ViewNote";
import CreateNote from "./pages/CreateNote";
import toast from "react-hot-toast";

const App = () => {
  return (
    <div>
      <button onClick={() => toast.success("parth")}>clickme</button>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/createNote" element={<CreateNote />} />
        <Route path="/viewNote/:id" element={<ViewNote />} />
      </Routes>
    </div>
  );
};

export default App;
