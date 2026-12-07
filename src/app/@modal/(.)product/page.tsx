import { Suspense } from "react";
import {
  AlertDialog,
  AlertDialogContent,
} from "@/components/ui/alert-dialog";
import ProductDetailComponent from "@/components/products/detail/ProductDetailComponent";
import type { ProductDetailResponse } from "@/components/products/detail/product-detail";

async function fetchProduct(id: string): Promise<ProductDetailResponse> {
  const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/products/${id}`, {
    cache: "no-store",
  });

  if (!res.ok) {
    throw new Error(`Failed to fetch product (${res.status})`);
  }

  return res.json();
}

export default async function ProductDetailModalPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const productPromise = fetchProduct(id);

  return (
    <Suspense fallback={<div className="p-6">Loading ...</div>}>
      <AlertDialog open>
        <AlertDialogContent className="max-w-4xl">
          <ProductDetailComponent product={productPromise} n={1} />
        </AlertDialogContent>
      </AlertDialog>
    </Suspense>
  );
}