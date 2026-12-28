const QUOTE_CART_STORAGE_KEY = "Product Details";

export function readQuoteCartItems() {
  const savedItems = localStorage.getItem(QUOTE_CART_STORAGE_KEY);
  if (!savedItems) return [];

  const parsedItems = JSON.parse(savedItems);
  if (!Array.isArray(parsedItems)) {
    throw new Error("Saved quote items are not in a valid list.");
  }

  const itemsByProductId = new Map();
  for (const savedItem of parsedItems) {
    const item = savedItem?.ProductDetails ?? savedItem;
    if (
      typeof item?.productId !== "string" ||
      !Number.isInteger(item.quantity) ||
      item.quantity < 1
    ) {
      continue;
    }

    const existingQuantity = itemsByProductId.get(item.productId) ?? 0;
    itemsByProductId.set(item.productId, existingQuantity + item.quantity);
  }

  return Array.from(itemsByProductId, ([productId, quantity]) => ({
    productId,
    quantity,
  }));
}

export function saveQuoteCartItems(items) {
  localStorage.setItem(QUOTE_CART_STORAGE_KEY, JSON.stringify(items));
}
