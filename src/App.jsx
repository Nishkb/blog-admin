import React from "react";
import "./App.css";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Sidebar from "./components/Sidebar";
import Footer from "./components/Footer";
import Dashboard from "./components/Dashboard";
import CategoryForm from "./components/CategoryForm";
import CategoryList from "./components/CategoryList";
import PostForm from "./components/PostForm";
import PostList from "./components/PostList";
import Login from "./components/Login";
import Signup from "./components/Signup";
import AuthGuard from "./components/AuthGuard";

function App() {
  return (
    <Router>
      <div className="app-container">
        <Navbar />
        <div className="main-content">
          <Sidebar />
          <div className="content-area">
            <Routes>
              <Route path="/login" element={<Login />} />
              <Route path="/signup" element={<Signup />} />

              <Route path="/" element={<AuthGuard><Dashboard /></AuthGuard>} />
              <Route path="/add-category" element={<AuthGuard><CategoryForm /></AuthGuard>} />
              <Route path="/view-categories" element={<AuthGuard><CategoryList /></AuthGuard>} />
              <Route path="/add-articles" element={<AuthGuard><PostForm /></AuthGuard>} />
              <Route path="/view-articles" element={<AuthGuard><PostList /></AuthGuard>} />
            </Routes>
          </div>
        </div>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
