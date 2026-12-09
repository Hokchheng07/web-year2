"use server";

import { z } from "zod";

const idSchema = z.number().int().positive();

const updateSchema = z.object({
  title: z.string().trim().min(1),
  price: z.number().nonnegative(),
  stock: z.number().int().nonnegative(),
  category: z.string().min(1),
});

export type ProductUpdate = z.infer<typeof updateSchema>;

// DummyJSON only simulates writes. The server data does not change.
export async function updateProduct(id: number, values: ProductUpdate) {
  const response = await fetch(
    `${process.env.DUMMY_API}/products/${idSchema.parse(id)}`,
    {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(updateSchema.parse(values)),
    },
  );
  if (!response.ok) throw new Error("Failed to update product");
}

export async function deleteProducts(ids: number[]) {
  await Promise.all(
    z
      .array(idSchema)
      .parse(ids)
      .map(async (id) => {
        const response = await fetch(
          `${process.env.DUMMY_API}/products/${id}`,
          { method: "DELETE" },
        );
        if (!response.ok) throw new Error("Failed to delete product");
      }),
  );
}
