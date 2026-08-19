import { Header } from "@/components/store/Header";
import { ProductCard } from "@/components/store/ProductCard";
import { getProducts } from "@/lib/products";

export default async function Shop() {
  const products = await getProducts();
  return <><Header/><main className="section"><div className="container"><div className="sectionhead"><div><div className="eyebrow">STORE</div><h2>Shop All</h2></div></div><div className="grid">{products.map((p:any)=><ProductCard key={p.id} product={p}/>)}</div>{!products.length&&<div className="empty">No products yet. Add products from Admin.</div>}</div></main></>;
}