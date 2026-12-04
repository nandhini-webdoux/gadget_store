import products from "@/data/products";

export function getFeaturedProducts() {
  return products.filter((product) => product.featured);
}