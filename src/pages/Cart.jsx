import axios from "axios";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { readQuoteCartItems, saveQuoteCartItems } from "../utils/quoteCart.js";

function Cart() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const controller = new AbortController();

    async function loadCart() {
      setLoading(true);
      setError("");

      try {
        const savedItems = readQuoteCartItems();
        const cartItems = await Promise.all(
          savedItems.map(async (item) => {
            try {
              const response = await axios.get(
                `${import.meta.env.VITE_SERVER_URI}/product/details/${item.productId}`,
                { signal: controller.signal },
              );
              return { ...item, product: response.data.data ?? null };
            } catch (requestError) {
              if (controller.signal.aborted) throw requestError;
              console.error(
                `Failed to load cart product ${item.productId}`,
                requestError,
              );
              return { ...item, product: null };
            }
          }),
        );

        if (!controller.signal.aborted) setItems(cartItems);
      } catch (requestError) {
        if (!controller.signal.aborted) {
          console.error("Failed to load saved quote items", requestError);
          setError("Your saved cart could not be loaded.");
        }
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    }

    loadCart();
    return () => controller.abort();
  }, []);

  function updateQuantity(productId, quantity) {
    const updatedItems =
      quantity < 1
        ? items.filter((item) => item.productId !== productId)
        : items.map((item) =>
            item.productId === productId ? { ...item, quantity } : item,
          );
    saveQuoteCartItems(
      updatedItems.map(({ productId: id, quantity: itemQuantity }) => ({
        productId: id,
        quantity: itemQuantity,
      })),
    );
    setItems(updatedItems);
  }

  function clearCart() {
    saveQuoteCartItems([]);
    setItems([]);
    setError("");
  }

  return (
    <main className="min-h-screen bg-neutral-50 px-4 py-10 sm:py-14">
      <div className="mx-auto w-[min(1000px,100%)]">
        <h1 className="text-3xl font-bold text-neutral-900 sm:text-4xl">
          Your Cart
        </h1>
        <p className="mt-2 text-neutral-600">
          Review your selected products and quantities.
        </p>

        {loading ? (
          <p role="status" className="mt-8 text-neutral-500">
            Loading your cart...
          </p>
        ) : error ? (
          <div className="mt-8 rounded-xl border border-red-200 bg-white p-6">
            <p role="alert" className="text-red-600">{error}</p>
            <button
              type="button"
              onClick={clearCart}
              className="mt-4 font-semibold text-brand hover:underline"
            >
              Clear saved cart
            </button>
          </div>
        ) : items.length === 0 ? (
          <div className="mt-8 rounded-xl border border-neutral-200 bg-white p-8 text-center">
            <p className="text-lg font-semibold text-neutral-800">
              Your cart is empty.
            </p>
            <Link
              to="/"
              className="mt-4 inline-flex rounded-lg bg-brand px-5 py-2.5 font-semibold text-white hover:bg-red-700"
            >
              Continue browsing
            </Link>
          </div>
        ) : (
          <>
            <ul className="mt-8 divide-y divide-neutral-200 rounded-xl border border-neutral-200 bg-white">
              {items.map(({ productId, quantity, product }) => (
                <li
                  key={productId}
                  className="flex flex-col gap-4 p-4 sm:flex-row sm:items-center sm:p-6"
                >
                  <Link
                    to={`/product/${productId}`}
                    className="flex min-w-0 flex-1 items-center gap-4"
                  >
                    <div className="flex h-24 w-24 shrink-0 items-center justify-center bg-neutral-50 p-2">
                      {product?.image ? (
                        <img
                          src={product.image}
                          alt={product.name || ""}
                          className="h-full w-full object-contain"
                        />
                      ) : (
                        <span className="text-center text-xs text-neutral-500">
                          Image unavailable
                        </span>
                      )}
                    </div>
                    <div className="min-w-0">
                      <h2 className="font-semibold text-neutral-900">
                        {product?.name || "Product details unavailable"}
                      </h2>
                      {product?.model_no && (
                        <p className="mt-1 text-sm text-neutral-500">
                          Model: {product.model_no}
                        </p>
                      )}
                    </div>
                  </Link>

                  <div className="flex items-center justify-between gap-5 sm:justify-end">
                    <div className="flex items-center gap-3">
                      <button
                        type="button"
                        aria-label={`Decrease quantity of ${product?.name || "product"}`}
                        onClick={() => updateQuantity(productId, quantity - 1)}
                        className="h-9 w-9 rounded border border-neutral-300 text-lg hover:bg-neutral-100"
                      >
                        −
                      </button>
                      <span className="min-w-6 text-center" aria-label="Quantity">
                        {quantity}
                      </span>
                      <button
                        type="button"
                        aria-label={`Increase quantity of ${product?.name || "product"}`}
                        onClick={() => updateQuantity(productId, quantity + 1)}
                        className="h-9 w-9 rounded border border-neutral-300 text-lg hover:bg-neutral-100"
                      >
                        +
                      </button>
                    </div>
                    <button
                      type="button"
                      onClick={() => updateQuantity(productId, 0)}
                      className="text-sm font-semibold text-red-600 hover:underline"
                    >
                      Remove
                    </button>
                  </div>
                </li>
              ))}
            </ul>

            <Link
              to="/"
              className="mt-6 inline-flex font-semibold text-brand hover:underline"
            >
              Continue browsing
            </Link>
          </>
        )}
      </div>
    </main>
  );
}

export default Cart;
