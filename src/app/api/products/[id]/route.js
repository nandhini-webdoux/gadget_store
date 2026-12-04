
import products from "@/data/products";

export async function GET(request, { params }) {
  try {
    const { id } = await params;

    const product = products.find(
      (item) => item.id === Number(id)
    );

    if (!product) {
      return Response.json(
        {
          success: false,
          message: "Product not found",
        },
        { status: 404 }
      );
    }

    return Response.json({
      success: true,
      product,
    });
  } catch (error) {
    return Response.json(
      {
        success: false,
        message: "Failed to retrieve product",
      },
      { status: 500 }
    );
  }
}
