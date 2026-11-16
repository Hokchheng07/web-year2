'use client'


import { use } from 'react'
import { Product, ProductCardComponent } from './ProductCardComponent'
import Link from 'next/link';


export default function ProductListComponentUSE (
    {product} : {product:Promise<Product[]>}
) {

    const Products = use(product);


    return (
      <section className="container grid grid-cols-1 sm: grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5 p-7 mx-auto">
        {Products.map((pro: Product) => (
          <Link key={pro.id} href={`/products/${pro.id}?category=${encodeURIComponent(pro.category)}`} className="block h-full">
            <ProductCardComponent
              id={pro?.id}
              title={pro?.title}
              description={pro?.description}
              thumbnail={pro?.thumbnail}
              price={pro?.price}
              category={pro?.category}
            />
          </Link>
        ))}
      </section>
    );


}
