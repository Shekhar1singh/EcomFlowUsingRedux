import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";
import Header from "./Header/Header";
import Product from "./Product/Product";
import { useDispatch } from "react-redux";
import { addAction } from "./redux/slice";
import ProductDataApi from "./ProductUiApi";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import CartList from "./CartList/CartList";
import About from "./About/About";
import Contact from "./Contact/Contact";

function App() {
  const dispatch = useDispatch();
  const handelClearAllCart = () => {
    dispatch(addAction.clearCart());
  };
  return (
    <>
      <BrowserRouter>
        <Header />
        {/* <button
        className="btn"
        style={{ backgroundColor: "gray", margin: "20px" }}
        onClick={handelClearAllCart}
      >
        clear Cart 
      </button> */}
        {/* <Product /> */}

        <Routes>
          <Route path="/" element={<ProductDataApi />}></Route>
          <Route path="/cart" element={<CartList />}></Route>
          <Route path="/about" element={<About />}></Route>
          <Route path="/contact" element={<Contact />}></Route>
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;
