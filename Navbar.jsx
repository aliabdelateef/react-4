import { useUser } from "../contexts/UserContext";
import { useTheme } from "../contexts/ThemeContext";
import { useCart } from "../contexts/CartContext";

function Navbar() {
  const { user, logout } = useUser();
  const { theme, toggleTheme } = useTheme();
  const { items } = useCart();

  return (
    <nav className="navbar">
      <h2>🛒 React Store</h2>

      <div className="nav-right">
        <span>👤 {user.name}</span>

        <button onClick={toggleTheme}>
          {theme === "light" ? "🌙 Dark" : "☀ Light"}
        </button>

        <span>🛍 {items.length}</span>

        <button onClick={logout}>Logout</button>
      </div>
    </nav>
  );
}

export default Navbar;