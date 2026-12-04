
import ProductCard from "@/components/ProductCard";
import ProductToolbar from "@/components/ProductToolbar";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

async function getProducts(searchParams) {
  const products = await prisma.product.findMany();

  let result = [...products];

  // Search filter
  if (searchParams.q) {
    const q = searchParams.q.toLowerCase();

    result = result.filter(
      (product) =>
        product.name.toLowerCase().includes(q) ||
        (product.brand || "").toLowerCase().includes(q)
    );
  }

  // Category filter
  if (searchParams.category) {
    result = result.filter(
      (product) => product.category === searchParams.category
    );
  }

  // Minimum price filter
  if (searchParams.minPrice) {
    result = result.filter(
      (product) => product.price >= Number(searchParams.minPrice)
    );
  }

  // Maximum price filter
  if (searchParams.maxPrice) {
    result = result.filter(
      (product) => product.price <= Number(searchParams.maxPrice)
    );
  }

  // Sorting
  if (searchParams.sort === "price-asc") {
    result.sort((a, b) => a.price - b.price);
  } else if (searchParams.sort === "price-desc") {
    result.sort((a, b) => b.price - a.price);
  } else if (searchParams.sort === "name-asc") {
    result.sort((a, b) => a.name.localeCompare(b.name));
  }

  return result;
}

export default async function ProductsPage({ searchParams }) {
  const filters = await searchParams;
  const products = await getProducts(filters);

  return (
    <section className="min-h-screen bg-slate-50 px-5 py-10">
      <div className="mx-auto max-w-7xl">

        {/* Page Heading */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-slate-900">
            All Products
          </h1>

          <p className="mt-2 text-slate-600">
            Explore our latest gadgets.
          </p>
        </div>

        {/* Search and Filters */}
        <ProductToolbar />

        <p className="my-6 text-sm text-slate-500">
          {products.length} products found
        </p>

        {/* Product Listing */}
        {products.length > 0 ? (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {products.map((product) => (
              <ProductCard
                key={product.id}
                product={{
                  ...product,
                  image: product.imageUrl,
                }}
              />
            ))}
          </div>
        ) : (
          <div className="rounded-xl bg-white py-16 text-center">
            <h2 className="text-xl font-semibold">
              No products found
            </h2>

            <p className="mt-2 text-slate-500">
              Try changing your search or filters.
            </p>

            <a
              href="/products"
              className="mt-4 inline-block text-blue-600"
            >
              Clear Filters
            </a>
          </div>
        )}
      </div>
    </section>
  );
}
