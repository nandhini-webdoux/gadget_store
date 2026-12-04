
import { getProductsStore } from "@/lib/productStore";

// GET: Retrieve and filter products
export async function GET(request) {
  try {
    const products = getProductsStore();
    const { searchParams } = new URL(request.url);

    const search = searchParams.get("q")?.toLowerCase();
    const category = searchParams.get("category");
    const minPrice = searchParams.get("minPrice");
    const maxPrice = searchParams.get("maxPrice");
    const limit = searchParams.get("limit");

    let filteredProducts = [...products];

    // Search by product name or brand
    if (search) {
      filteredProducts = filteredProducts.filter((product) =>
        product.name.toLowerCase().includes(search) ||
        product.brand.toLowerCase().includes(search)
      );
    }

    // Filter by category
    if (category) {
      filteredProducts = filteredProducts.filter(
        (product) => product.category === category
      );
    }

    // Filter by minimum price
    if (minPrice !== null) {
      filteredProducts = filteredProducts.filter(
        (product) => product.price >= Number(minPrice)
      );
    }

    // Filter by maximum price
    if (maxPrice !== null) {
      filteredProducts = filteredProducts.filter(
        (product) => product.price <= Number(maxPrice)
      );
    }

    // Limit the number of products
    if (limit !== null) {
      const limitValue = Number(limit);

      if (!Number.isInteger(limitValue) || limitValue < 1) {
        return Response.json(
          { message: "Limit must be a positive integer" },
          { status: 400 }
        );
      }

      filteredProducts = filteredProducts.slice(0, limitValue);
    }

    return Response.json({
      success: true,
      count: filteredProducts.length,
      products: filteredProducts,
    });
  } catch (error) {
    return Response.json(
      { success: false, message: "Failed to retrieve products" },
      { status: 500 }
    );
  }
}

// POST: Add a new product
export async function POST(request) {
  try {
    const products = getProductsStore();

    const body = await request.json();

    const {
      name,
      brand,
      category,
      price,
      stock,
      description,
      image,
    } = body;

    const allowedCategories = [
      "Phones",
      "Laptops",
      "Audio",
      "Wearables",
      "Accessories",
    ];

    // Validate product name
    if (!name || typeof name !== "string" || !name.trim()) {
      return Response.json(
        { message: "Product name is required" },
        { status: 400 }
      );
    }

    // Validate category
    if (!allowedCategories.includes(category)) {
      return Response.json(
        { message: "Please select a valid category" },
        { status: 400 }
      );
    }

    // Validate price
    if (price === undefined || price === null || price === "" ||
        !Number.isFinite(Number(price)) || Number(price) <= 0) {
      return Response.json(
        { message: "Price must be greater than zero" },
        { status: 400 }
      );
    }

    // Validate stock
    if (stock === undefined || stock === null || stock === "" ||
        !Number.isInteger(Number(stock)) || Number(stock) < 0) {
      return Response.json(
        { message: "Stock must be zero or greater" },
        { status: 400 }
      );
    }

    // Create product
    const newProduct = {
      id: Math.max(0, ...products.map((product) => product.id)) + 1,
      name: name.trim(),
      brand: typeof brand === "string" ? brand.trim() : "",
      category,
      price: Number(price),
      stock: Number(stock),
      description: typeof description === "string" ? description.trim() : "",
      image: typeof image === "string" ? image.trim() : "",
      rating: 0,
      featured: false,
    };

    // Add product to the in-memory array
    products.push(newProduct);

    return Response.json(
      {
        success: true,
        message: "Product added successfully",
        product: newProduct,
      },
      { status: 201 }
    );
  } catch (error) {
    return Response.json(
      { success: false, message: "Invalid request or failed to add product" },
      { status: 400 }
    );
  }
}
