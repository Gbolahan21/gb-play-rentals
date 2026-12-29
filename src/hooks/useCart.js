import { useCallback, useEffect, useMemo, useState } from "react";
import { GAMES } from "../data/games";

const STORAGE_KEY = "gb-play-rentals-cart";

function readSavedCart() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
  } catch {
    return {};
  }
}

/** Owns cart state and exposes stable actions for components. */
export function useCart() {
  const [quantities, setQuantities] = useState(readSavedCart);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(quantities));
  }, [quantities]);

  const addItem = useCallback((gameId) => {
    setQuantities((current) => ({
      ...current,
      [gameId]: (current[gameId] || 0) + 1,
    }));
  }, []);

  const updateQuantity = useCallback((gameId, changeBy) => {
    setQuantities((current) => {
      const next = { ...current };
      const nextQuantity = Math.max(0, (next[gameId] || 0) + changeBy);
      if (nextQuantity === 0) delete next[gameId];
      else next[gameId] = nextQuantity;
      return next;
    });
  }, []);

  const removeItem = useCallback((gameId) => {
    setQuantities((current) => {
      const next = { ...current };
      delete next[gameId];
      return next;
    });
  }, []);

  const clearCart = useCallback(() => setQuantities({}), []);

  const items = useMemo(
    () =>
      GAMES.filter((game) => quantities[game.id]).map((game) => ({
        ...game,
        quantity: quantities[game.id],
        lineTotal: game.price * quantities[game.id],
      })),
    [quantities],
  );

  const itemCount = useMemo(
    () =>
      Object.values(quantities).reduce(
        (total, quantity) => total + quantity,
        0,
      ),
    [quantities],
  );

  return {
    quantities,
    items,
    itemCount,
    addItem,
    updateQuantity,
    removeItem,
    clearCart,
  };
}
