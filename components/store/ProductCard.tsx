import Link from "next/link";
import type { Product } from "@/types/store";

export function ProductCard({product}:{product:Product}) {
  const image = product.product_images?.[0]?.image_url || "/placeholders/dress.svg";
  return <Link className="card" href={`/product/${product.slug}`}>
    <img src={image} alt={product.name}/>
    <div className="cardbody"><div className="muted">{product.bestseller ? "BESTSELLER" : "WOMEN'S WEAR"}</div><h3>{product.name}</h3>
      <div className="price">৳{Number(product.price).toLocaleString("en-BD")} {product.compare_price ? <span className="old">৳{Number(product.compare_price).toLocaleString("en-BD")}</span> : null}</div>
    </div>
  </Link>;
}