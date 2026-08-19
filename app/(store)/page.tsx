import Link from "next/link";
import { Header } from "@/components/store/Header";
import { ProductCard } from "@/components/store/ProductCard";
import { getFeaturedProducts } from "@/lib/products";

export default async function Home() {
  const products = await getFeaturedProducts();
  return <>
    <Header/>
    <main>
      <section className="hero"><div className="container hero-grid">
        <div><div className="eyebrow">NEW COLLECTION</div><h1>Style that feels beautiful.</h1>
        <p>Elegant women's dresses for everyday moments, parties and special days.</p>
        <Link className="btn" href="/shop">Shop Now</Link></div>
        <img src="https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=1100&q=85" alt="Women's fashion"/>
      </div></section>
      <section className="section"><div className="container"><div className="sectionhead"><div><div className="eyebrow">OUR COLLECTION</div><h2>Featured Dresses</h2></div><Link href="/shop">View all</Link></div>
        <div className="grid">{products.map((p:any)=><ProductCard key={p.id} product={p}/>)}</div>
      </div></section>
      <section className="about"><div className="container aboutgrid"><div><div className="eyebrow">SONDHA</div><h2>Simple shopping. Beautiful style.</h2></div><p>Easy ordering, quality women's fashion and a store you can manage yourself from the admin panel.</p></div></section>
    </main>
    <footer><div className="container footer"><span>© 2026 SONDHA</span><span>Women's Fashion Store</span></div></footer>
  </>;
}