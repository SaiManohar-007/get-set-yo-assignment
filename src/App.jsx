import React from "react";
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import FilterableList from "./components/FilterableList";
import PostList from "./components/PostList";

export default function App() {
  return (
    <BrowserRouter>
      <header className="app-header">
        <div className="header-content">
          <h1>Get Set Yo Assignment Dynamic Filterable List</h1>
          <nav>
            <Link to="/" className="nav-link">Products</Link>
            <Link to="/posts" className="nav-link">PostList</Link>
          </nav>
        </div>
      </header>

      <main className="app-main">
        <Routes>
          <Route path="/" element={<FilterableList />} />
          {/* <Route path="/posts" element={<PostList />} /> */}
        </Routes>
      </main>
    </BrowserRouter>
  );
}