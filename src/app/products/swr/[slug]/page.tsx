import ProductDetailUseSWRComponent from "@/components/Product/ProductDetailUseSWRComponent";
import { Suspense } from "react";

type ParamsType = {
  params: Promise<{ slug: string }>;
};

async function ProductDetailLoader({ params }: ParamsType) {
  const { slug } = await params;

  return <ProductDetailUseSWRComponent proId={Number(slug)} />;
}

export default function page({ params }: ParamsType) {
  return (
    <Suspense fallback={<div>loading...</div>}>
      <ProductDetailLoader params={params} />
    </Suspense>
  );
}
