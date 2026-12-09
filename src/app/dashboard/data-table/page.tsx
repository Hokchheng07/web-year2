import { type ProductTableType } from "./column";
import { DataTable } from "./data-table";

type ProductType = {
    products : ProductTableType[]
}


async function getData(): Promise<ProductTableType[]> {
  "use cache";

  const response = await fetch(`${process.env.DUMMY_API}/products?limit=0`);
  if (!response.ok) throw new Error("Failed to load products");
  const { products }: ProductType = await response.json();

  return products;
}

export default async function DemoPage() {
  const data = await getData();

  return (
    <div className="container mx-auto py-10">
      <DataTable data={data} />
    </div>
  );
}