import "./App.css";

import Navbar from "./components/Navbar";
import ProductList from "./components/ProductList";
import CartSidebar from "./components/CartSidebar";

function App() {
  return (
    <div className="app">
      <Navbar />

      <main className="container">
        <ProductList />
        <CartSidebar />
      </main>
    </div>
  );
}

export default App;