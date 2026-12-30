
import { useCallback, useEffect, useState } from "react";
import { GAMES } from "./data/games";
import { useCart } from "./hooks/useCart";
import { useOrderTotals } from "./hooks/useOrderTotals";
import { createWhatsAppOrderUrl } from "./utils/whatsapp";
import Header from "./components/Header";
import Footer from "./components/Footer";
import CartPage from "./components/CartPage";
import GamesSection from "./components/GamesSection";
import FloatingCart from "./components/FloatingCart";
import {
  Benefits,
  CallToAction,
  Hero,
  HowItWorks,
} from "./components/HomeSections";

const INITIAL_CUSTOMER = {
  name: "",
  phone: "",
  location: "",
  startDate: "",
  endDate: "",
  notes: "",
};

function calculateRentalDays(startDate, endDate) {
  if (!startDate || !endDate) return 1;

  const start = startDate.split("-").map(Number);
  const end = endDate.split("-").map(Number);

  const startTime = Date.UTC(start[0], start[1] - 1, start[2]);
  const endTime = Date.UTC(end[0], end[1] - 1, end[2]);

  const difference = Math.round(
    (endTime - startTime) / (1000 * 60 * 60 * 24),
  );

  return difference >= 0 ? difference + 1 : 1;
}

function App() {
  const [currentPage, setCurrentPage] = useState("home");
  const [customer, setCustomer] = useState(INITIAL_CUSTOMER);
  const [notification, setNotification] = useState("");

  const { items, itemCount, addItem, updateQuantity, removeItem } = useCart();

  const rentalDays = calculateRentalDays(
    customer.startDate,
    customer.endDate,
  );

  const totals = useOrderTotals(items, rentalDays);

  useEffect(() => {
    if (!notification) return;

    const timer = setTimeout(() => {
      setNotification("");
    }, 3000);

    return () => clearTimeout(timer);
  }, [notification]);

  const navigate = useCallback((page) => {
    setCurrentPage(page);

    if (page === "how-it-works") {
      setTimeout(() => {
        document.getElementById("how-it-works")?.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
      }, 100);
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }, []);

  const updateCustomer = useCallback((field, value) => {
    setCustomer((current) => ({ ...current, [field]: value }));
  }, []);

  const handleRemoveItem = useCallback(
    (gameId) => {
      if (items.length === 1) {
        setCustomer((current) => ({
          ...current,
          startDate: "",
          endDate: "",
        }));
      }

      removeItem(gameId);
    },
    [items.length, removeItem],
  );

  const handleQuantityChange = useCallback(
    (gameId, changeBy) => {
      const item = items.find((game) => game.id === gameId);

      if (items.length === 1 && item && item.quantity + changeBy <= 0) {
        setCustomer((current) => ({
          ...current,
          startDate: "",
          endDate: "",
        }));
      }

      updateQuantity(gameId, changeBy);
    },
    [items, updateQuantity],
  );

  const handleAddToCart = useCallback(
    (gameId) => {
      addItem(gameId);

      const selectedGame = GAMES.find((game) => game.id === gameId);

      setNotification(
        selectedGame
          ? `${selectedGame.name} added to cart!`
          : "Game added to cart!",
      );
    },
    [addItem],
  );

  const handleCheckout = useCallback(() => {
    if (!items.length) return;

    if (
      !customer.startDate ||
      !customer.endDate ||
      customer.endDate < customer.startDate
    ) {
      setNotification("Please select valid rental dates.");
      return;
    }

    const whatsappUrl = createWhatsAppOrderUrl({
      items,
      totals,
      customer,
    });

    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
  }, [customer, items, totals]);

  return (
    <>
      <Header itemCount={itemCount} onNavigate={navigate} />

      {currentPage === "cart" ? (
        <CartPage
          items={items}
          totals={totals}
          customer={customer}
          onCustomerChange={updateCustomer}
          onQuantityChange={handleQuantityChange}
          onRemove={handleRemoveItem}
          onBrowse={() => navigate("games")}
          onCheckout={handleCheckout}
        />
      ) : (
        <>
          {currentPage === "home" && (
            <Hero onBrowse={() => navigate("games")} />
          )}
          {currentPage === "home" && <Benefits />}

          <GamesSection
            games={GAMES}
            showAll={currentPage === "games"}
            onAdd={handleAddToCart}
            onViewAll={() => navigate("games")}
          />

          {(currentPage === "home" || currentPage === "how-it-works") && (
            <HowItWorks />
          )}

          {currentPage === "home" && (
            <CallToAction onBrowse={() => navigate("games")} />
          )}
        </>
      )}

      <Footer onHome={() => navigate("home")} />

      {currentPage !== "cart" && (
        <FloatingCart
          itemCount={itemCount}
          subtotal={totals.rentalSubtotal}
          onClick={() => navigate("cart")}
        />
      )}

      {notification && (
        <div className="cart-notification" role="status" aria-live="polite">
          <span className="notification-check">✓</span>
          {notification}
        </div>
      )}
    </>
  );
}

export default App;
