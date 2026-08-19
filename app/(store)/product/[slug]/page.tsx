import { notFound } from "next/navigation";
import { Header } from "@/components/store/Header";
import { getProductBySlug } from "@/lib/products";

export default async function ProductPage({params}:{params:Promise<{slug:string}>}) {
  const {slug}=await params; const p=await getProductBySlug(slug); if(!p) notFound();
  const image=p.product_images?.[0]?.image_url || "/placeholders/dress.svg";
  return <><Header/><main className="container"><section className="productdetail">
    <img src={image} alt={p.name}/>
    <div><div className="eyebrow">WOMEN'S FASHION</div><h1>{p.name}</h1>
    <div className="price">৳{Number(p.price).toLocaleString("en-BD")} {p.compare_price ? <span className="old">৳{Number(p.compare_price).toLocaleString("en-BD")}</span>:null}</div>
    <p>{p.description}</p><p><b>Stock:</b> {p.stock}</p>
    <div className="spacer"/><a className="btn" href={`/checkout?product=${encodeURIComponent(p.id)}`}>Buy Now</a></div>
  </section></main></>;
}