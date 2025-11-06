import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router";
import Expense from "./pages/Expense";
import User from "./pages/User";
import Category from "./pages/Category";
import DailyAllowance from "./pages/DailyAllowance";
import Menu from "./components/Menu";
import Home from "./pages/Home";

function App() {
  return (
    <div className="App-content">
      <BrowserRouter>
        <Menu />
        <Routes>
          <Route path="/" element={<Home />}></Route>
          <Route path="/category" element={<Category />}></Route>
          <Route path="/dailyallowance" element={<DailyAllowance />}></Route>
          <Route path="/expense" element={<Expense />}></Route>
          <Route path="/user" element={<User />}></Route>
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
