"use client";

import { ProductDetailResponse, ProductDetailView } from "./product-detail1";
import useSWR from "swr";

const fetcher = async (url: string): Promise<ProductDetailResponse> => {
  const res = await fetch(url);
  if (!res.ok) throw new Error("Failed to fetch product");
  return res.json();
};

type ProductIdType = {
  proId: number;
  num?: number;
};

export default function ProductDetailUseSWRComponent({ proId, num = 2 }: ProductIdType) {
  const { data, error, isLoading } = useSWR(
    `/api/product/${proId}`,
    fetcher,
  );

  if (error) return <div>failed to load</div>;
  if (isLoading || !data) return <div>loading...</div>;

  return (
    <ProductDetailView
      title={data.title}
      description={data.description}
      thumbnail={data.thumbnail}
      price={data.price}
      rating={data.rating}
      num={num}
    />
  );
}
