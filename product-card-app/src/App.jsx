import Product from "./components/productcard/product";
import { useState } from "react";

function App() {
  const [darkMode, setDarkMode] = useState(false);

  const products = [
    {
      id: 1,
      name: "Wireless Headphones",
      price: "₹1999",
      category: "Electronics",
      image:
        "https://images.unsplash.com/photo-1697055656373-720a6a0e9b4c?q=80&w=1074&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    },
    {
      id: 2,
      name: "Smart Watch",
      price: "₹2999",
      category: "Gadgets",
      image: "https://images.unsplash.com/photo-1516574187841-cb9cc2ca948b",
    },
    {
      id: 3,
      name: "Running Shoes",
      price: "₹2499",
      category: "Fashion",
      image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff",
    },
  ];

  return (
    <div className={`app ${darkMode ? "dark" : "light"}`}>
      <h1 className="heading">Our Products</h1>

      {/* Toggle Switch */}
      <div className="switch-container">
        <label className="switch">
          <input type="checkbox" onChange={() => setDarkMode(!darkMode)} />
          <span className="slider"></span>
        </label>
      </div>

      <div className="product-container">
        <Product product={products[0]} />
        <Product product={products[1]} />
        <Product product={products[2]} />
      </div>
    </div>
  );
}

export default App;
