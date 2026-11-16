import Link from "next/link";
import { Product, ProductCardComponent } from "../Product/ProductCardComponent";

type CategoryResponse = {
  products?: Product[];
};

type RecommendationCategoryProps = {
  category: string;
  currentProductId: number;
};

export default async function RecommendationCategory({
  category,
  currentProductId,
}: RecommendationCategoryProps) {
  if (!category) return null;

  let products: Product[] = [];

  try {
    const response = await fetch(
      `${process.env.DUMMY_API}/products/category/${encodeURIComponent(category)}`,
      { cache: "no-store" },
    );

    if (response.ok) {
      const data = (await response.json()) as CategoryResponse;
      products = data.products ?? [];
    }
  } catch (error) {
    console.error("Unable to load category recommendations:", error);
  }

  const recommendations = products.filter(
    (product) => product.id !== currentProductId,
  );

  return (
    <section className="container mx-auto px-4 py-10">
      <h2 className="mb-6 text-2xl font-bold">More in {category}</h2>
      {recommendations.length > 0 ? (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {recommendations.map((product) => (
            <Link
              key={product.id}
              href={`/products/${product.id}?category=${encodeURIComponent(product.category)}`}
              className="block h-full"
            >
              <ProductCardComponent {...product} />
            </Link>
          ))}
        </div>
      ) : (
        <p className="text-muted-foreground">
          No other products are available in this category.
        </p>
      )}
    </section>
  );
}
