import React, { createContext, useContext, useEffect, useState, useCallback } from "react";
import { BRAND, PRODUCTS } from "../data/products.js";

const STORAGE_KEY = "dd_order_list_v2";
const OrderContext = createContext(null);

function loadStoredItems() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function OrderProvider({ children }) {
  const [items, setItems] = useState(loadStoredItems);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState(null);
  const [toast, setToast] = useState(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      // Ignore private-mode storage errors
    }
  }, [items]);

  const showToast = useCallback((message, type = "success") => {
    setToast({ id: Date.now(), message, type });
  }, []);

  useEffect(() => {
    if (isDrawerOpen || quickViewProduct) {
      setToast(null);
    }
  }, [isDrawerOpen, quickViewProduct]);

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(null), 3200);
    return () => clearTimeout(t);
  }, [toast]);

  const addItem = useCallback(
    (productId) => {
      const product = PRODUCTS.find((p) => p.id === productId);
      if (!product) return;
      setItems((prev) => {
        const exists = prev.find((i) => i.id === product.id);
        if (exists) {
          return prev.map((i) => (i.id === product.id ? { ...i, qty: i.qty + 1 } : i));
        }
        return [
          ...prev,
          {
            id: product.id,
            name: product.name,
            tag: product.tag,
            tier: product.tier,
            categoryId: product.categoryId,
            image: product.image,
            qty: 1
          }
        ];
      });
      showToast(`${product.name} ditambahkan ke Daftar Pesanan.`);
    },
    [showToast]
  );

  const addBundle = useCallback(
    (productIds, bundleTitle) => {
      const validProducts = productIds
        .map((id) => PRODUCTS.find((p) => p.id === id))
        .filter(Boolean);
      if (validProducts.length === 0) return;

      setItems((prev) => {
        const next = [...prev];
        validProducts.forEach((product) => {
          const idx = next.findIndex((i) => i.id === product.id);
          if (idx >= 0) {
            next[idx] = { ...next[idx], qty: next[idx].qty + 1 };
          } else {
            next.push({
              id: product.id,
              name: product.name,
              tag: product.tag,
              tier: product.tier,
              categoryId: product.categoryId,
              image: product.image,
              qty: 1
            });
          }
        });
        return next;
      });
      showToast(`${bundleTitle} ditambahkan ke Daftar Pesanan.`);
    },
    [showToast]
  );

  const updateQty = useCallback((productId, delta) => {
    setItems((prev) =>
      prev
        .map((i) => (i.id === productId ? { ...i, qty: i.qty + delta } : i))
        .filter((i) => i.qty > 0)
    );
  }, []);

  const removeItem = useCallback(
    (productId) => {
      setItems((prev) => prev.filter((i) => i.id !== productId));
      showToast("Item dihapus dari Daftar Pesanan.");
    },
    [showToast]
  );

  const clearItems = useCallback(() => {
    setItems([]);
    showToast("Daftar Pesanan telah dikosongkan.");
  }, [showToast]);

  const formatOrderMessage = useCallback(
    (customerName = "", notes = "") => {
      const lines = [`Halo ${BRAND.name}, saya ingin memesan:`];
      const primary = items.filter((i) => i.tier !== "secondary");
      const secondary = items.filter((i) => i.tier === "secondary");

      if (primary.length > 0) {
        lines.push("", "Menu Utama (Frozen Food / Pre-Order):");
        primary.forEach((item) => {
          lines.push(`- ${item.name} (${item.tag}): ${item.qty}x`);
        });
      }
      if (secondary.length > 0) {
        lines.push("", "Pelengkap Kue & Pastry:");
        secondary.forEach((item) => {
          lines.push(`- ${item.name}: ${item.qty}x`);
        });
      }
      if (customerName.trim()) {
        lines.push("", `Nama: ${customerName.trim()}`);
      }
      if (notes.trim()) {
        lines.push(`Jadwal / Catatan: ${notes.trim()}`);
      }
      lines.push(
        "",
        "Mohon konfirmasi ketersediaan, total biaya, dan opsi pengirimannya. Terima kasih."
      );
      return lines.join("\n");
    },
    [items]
  );

  const formatGroupShareMessage = useCallback(
    (notes = "") => {
      const lines = [`Usulan Daftar Pesanan ${BRAND.name}:`];
      const primary = items.filter((i) => i.tier !== "secondary");
      const secondary = items.filter((i) => i.tier === "secondary");

      if (primary.length > 0) {
        lines.push("", "Menu Utama:");
        primary.forEach((item) => {
          lines.push(`[ ] ${item.name} (${item.qty}x)`);
        });
      }
      if (secondary.length > 0) {
        lines.push("", "Pelengkap Kue:");
        secondary.forEach((item) => {
          lines.push(`[ ] ${item.name} (${item.qty}x)`);
        });
      }
      if (notes.trim()) {
        lines.push("", `Catatan / jadwal: ${notes.trim()}`);
      }
      lines.push("", `Konfirmasi pesanan lewat WhatsApp: ${BRAND.whatsappDisplay}`);
      return lines.join("\n");
    },
    [items]
  );

  const totalCount = items.reduce((sum, i) => sum + (Number(i.qty) || 0), 0);

  return (
    <OrderContext.Provider
      value={{
        items,
        totalCount,
        isDrawerOpen,
        setIsDrawerOpen,
        quickViewProduct,
        setQuickViewProduct,
        toast,
        dismissToast: () => setToast(null),
        showToast,
        addItem,
        addBundle,
        updateQty,
        removeItem,
        clearItems,
        formatOrderMessage,
        formatGroupShareMessage
      }}
    >
      {children}
    </OrderContext.Provider>
  );
}

export function useOrder() {
  const ctx = useContext(OrderContext);
  if (!ctx) throw new Error("useOrder must be used inside OrderProvider");
  return ctx;
}
