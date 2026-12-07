"use client";

import { use } from "react";
import { cn } from "@/lib/utils";
import type { ProductDetailResponse } from "./product-detail";

const GRID_COLS_MAP: Record<number, string> = {
  1: "lg:grid-cols-1",
  2: "lg:grid-cols-2",
  3: "lg:grid-cols-3",
};

type ProductDetailComponentProps = {
  product: Promise<ProductDetailResponse>;
  n: number;
};

export default function ProductDetailComponent({
  product,
  n,
}: ProductDetailComponentProps) {
  const singleProduct = use(product);
  const { title, description, price, rating, images, reviews } = singleProduct;
  const lgColsClass = GRID_COLS_MAP[n] ?? "lg:grid-cols-2";

  return (
    <section className={cn("py-8 lg:py-32")}>
      <div className="container">
        <div className={cn("grid grid-cols-1 gap-8 lg:gap-12", lgColsClass)}>
          <div>
            {/* Images / gallery goes here */}
            <h2>{title}</h2>
            <p>{description}</p>
            <p>${price}</p>
          </div>
          <div>
            {/* Rating, reviews, form, etc. go here */}
            <span>Rating: {rating}</span>
            <span>Reviews: {reviews?.length ?? 0}</span>
          </div>
        </div>
      </div>
    </section>
  );
}