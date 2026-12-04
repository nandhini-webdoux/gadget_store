
import initialProducts from "@/data/products";

// Keep one shared product array in the server process.
const globalForProducts = globalThis;

if (!globalForProducts.gadgetProducts) {
  globalForProducts.gadgetProducts = [...initialProducts];
}

export function getProductsStore() {
  return globalForProducts.gadgetProducts;
}
