import { Price, PriceValue } from "@/components/Product/price";
import { AspectRatio } from "@/components/ui/aspect-ratio";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import Image from "next/image";

export interface Product {
  id: number;
  title: string;
  thumbnail: string;
  description: string;
  price: number;
  category:string;
}


const ProductCardComponent = ({ thumbnail, title, description, price }: Product) => {
  return (
      <Card className="h-full overflow-hidden p-0 transition-shadow hover:shadow-lg">
        <CardHeader className="relative block p-0">
          <AspectRatio ratio={1.268115942} className="overflow-hidden">
            {thumbnail ? (
              <Image
                src={thumbnail}
                alt={title || "Product image"}
                width={200}
                height={200}
                className="block size-full object-cover object-center"
              />
            ) : null}
          </AspectRatio>
        </CardHeader>
        <CardContent className="flex h-full flex-col gap-4 pb-6">
          <CardTitle className="text-xl font-semibold">
            {title}
          </CardTitle>
          <CardDescription className="font-medium text-muted-foreground">
            {description}
          </CardDescription>
          <div className="mt-auto">
            <Price onSale={false} className="text-lg font-semibold">
              <PriceValue
                price={price}
                currency="USD"
                variant="regular"
              />
            </Price>
          </div>
        </CardContent>
      </Card>
  );
};

export { ProductCardComponent };
