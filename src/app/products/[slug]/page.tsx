import { ProductDetail, ProductDetailResponse } from '@/components/Product/product-detail1';
import RecommendationCategory from '@/components/recommendation/RecommendationCategory';
import { Suspense } from 'react';

type ProductDetailPageProps = {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ category?: string | string[] }>;
};

async function ProductDetailContent({
  params,
  searchParams,
}: ProductDetailPageProps) {
  const [{ slug }, query] = await Promise.all([params, searchParams]);
  let product: (ProductDetailResponse & { id: number; category: string }) | null = null;

  try {
    const response = await fetch(`${process.env.DUMMY_API}/products/${slug}`, {
      cache: "no-store",
    });
    if (response.ok) {
      product = await response.json();
    }
  } catch (error) {
    console.error("Unable to load product details:", error);
  }

  const queryCategory = Array.isArray(query.category)
    ? query.category[0]
    : query.category;
  // Use the URL category when present; fall back to the fetched product so
  // recommendations still work when someone opens /products/:id directly.
  const category = queryCategory || product?.category || "";

  return (
    <main>
      {product ? (
        <ProductDetail product={Promise.resolve(product)} />
      ) : (
        <p className="container mx-auto px-4 py-8" role="alert">
          Product details could not be loaded. Please try again.
        </p>
      )}
      {product && (
        <RecommendationCategory
          category={category}
          currentProductId={product.id}
        />
      )}
    </main>
  );
}

export default function ProductDetailPage(props: ProductDetailPageProps) {
  return (
    <Suspense fallback={<div>loading...</div>}>
      <ProductDetailContent {...props} />
    </Suspense>
  );
}
