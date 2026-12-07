"use client";

import { use } from "react";
import { cn } from "@/lib/utils";
import {
  PRODUCT_DETAILS,
  type FormType,
  type ProductImagesProps,
} from "./product-detail";

const GRID_COLS_MAP: Record<number, string> = {
  1: "lg:grid-cols-1",
  2: "lg:grid-cols-2",
  3: "lg:grid-cols-3",
};

type ProductDetailProps = {
  product?: Promise<any>;
  n?: number;
  className?: string;
};

export default function ProductDetailComponent({
  product,
  n = 2,
  className,
}: ProductDetailProps) {
  const fetchedProduct = product ? use(product) : null;

  const title: string = fetchedProduct?.title ?? PRODUCT_DETAILS.name;
  const description: string =
    fetchedProduct?.description ?? PRODUCT_DETAILS.description;
  const images: ProductImagesProps["images"] = Array.isArray(
    fetchedProduct?.images
  )
    ? fetchedProduct.images
    : PRODUCT_DETAILS.images.map((item) => item.src);

  const defaultSelection: FormType = {
    color: PRODUCT_DETAILS.color,
    size: PRODUCT_DETAILS.size,
    quantity: 1,
  };

  const lgColsClass = GRID_COLS_MAP[n] ?? "lg:grid-cols-2";

  return (
    <section className={cn("py-8 lg:py-32", className)}>
      <div className="container">
        <div className={cn("grid grid-cols-1 gap-8 lg:gap-12", lgColsClass)}>
          <div>
            {/* Pass `images` to <Productimages images={images} /> */}
            <p className="text-xs text-muted-foreground">
              Images ready: {images.length}
            </p>
          </div>
          <div className="space-y-4">
            <h1 className="text-2xl font-bold">{title}</h1>
            <p className="text-muted-foreground">{description}</p>
            <p className="text-sm">
              Price: {PRODUCT_DETAILS.price.currency}{" "}
              {PRODUCT_DETAILS.price.sale ?? PRODUCT_DETAILS.price.regular}
            </p>
            <p className="text-sm">
              Default selection: {defaultSelection.size.toUpperCase()} /{" "}
              {defaultSelection.color} (qty {defaultSelection.quantity})
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}