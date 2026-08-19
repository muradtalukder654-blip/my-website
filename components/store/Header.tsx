import Link from "next/link";

export function Header() {
  return <header className="topbar"><div className="container nav">
    <Link className="logo" href="/">LUMINA</Link>
    <nav className="navlinks">
      <Link href="/">Home</Link><Link href="/shop">Shop</Link><Link href="/category/new-arrivals">New Arrivals</Link><Link href="/about">About</Link>
    </nav>
    <div><Link className="btn secondary" href="/cart">Cart</Link></div>
  </div></header>;
}