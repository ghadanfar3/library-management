import React from "react";
import { Navigate, Routes, Route } from "react-router";
import Navbar from "./components/Navbar";
import Author from "./components/authors/Author";
import Book from "./components/books/Book";
import Borrow from "./components/borrows/Borrow";
const App = () => {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Navigate to="/authors" replace />} />
        <Route path="/authors" element={<Author />} />
        <Route path="/books" element={<Book />} />
        <Route path="/borrows" element={<Borrow />} />
      </Routes>
    </>
  );
};

export default App;
