import { Suspense } from "react";
import ProductDetailUseSWRComponent from "@/components/Product/ProductDetailUseSWRComponent";

import { Dialog, DialogContent } from "@/components/ui/dialog";

async function ModalProductContent({
  params,
}: {
  params: Promise<{ id: number }>;
}) {
  const { id } = await params;

  return (
    <Dialog open>
      <DialogContent className="max-h-[90dvh] w-[min(96vw,72rem)] max-w-none overflow-y-auto rounded-2xl p-5 sm:p-8">
        <ProductDetailUseSWRComponent proId={id} num={2} />
      </DialogContent>
    </Dialog>
  );
}

export default function ModalProduct({
  params,
}: {
  params: Promise<{ id: number }>;
}) {
  return (
    <Suspense fallback={null}>
      <ModalProductContent params={params} />
    </Suspense>
  );
}
