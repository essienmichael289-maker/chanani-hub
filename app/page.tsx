const categories = ["All footwear", "Heels", "Shoes", "Slippers", "Sandals"];

const samples = [
  { name: "Classic Everyday Heels", category: "Heels", price: "GH₵ —", note: "Product photos and prices will be added in the admin dashboard." },
  { name: "Elegant Ladies' Shoes", category: "Shoes", price: "GH₵ —", note: "Available sizes and colours will appear here." },
  { name: "Comfort Slippers", category: "Slippers", price: "GH₵ —", note: "Stock will be tracked by size and colour." },
  { name: "Casual Sandals", category: "Sandals", price: "GH₵ —", note: "New arrivals will be published here." }
];

export default function Home() {
  return (
    <main>
      <header className="topbar">
        <a className="brand" href="/">CHANANI <span>HUB</span></a>
        <nav><a href="#shop">Shop</a><a href="#about">About</a><a href="#contact">Contact</a></nav>
        <a className="cart" href="#shop">Your bag</a>
      </header>
      <section className="hero">
        <div className="hero-copy">
          <p className="eyebrow">STEP OUT IN STYLE</p>
          <h1>Find your<br/><em>perfect pair.</em></h1>
          <p className="intro">A little confidence, a lot of style. Discover heels, shoes, slippers and sandals made for every moment.</p>
          <a className="primary" href="#shop">Explore the collection</a>
        </div>
        <div className="hero-art" aria-label="Chanani Hub footwear collection placeholder">
          <div className="art-circle"></div><div className="art-label">YOUR STYLE<br/>STARTS HERE</div>
          <div className="shoe-shape">CH</div>
        </div>
      </section>
      <section className="shop" id="shop">
        <div className="section-head"><div><p className="eyebrow">THE COLLECTION</p><h2>Shop footwear</h2></div><p>Fresh styles for every step.</p></div>
        <div className="categories">{categories.map(c => <span key={c}>{c}</span>)}</div>
        <div className="products">{samples.map((p, i) => <article className="product" key={p.name}>
          <div className={`product-image tone-${i+1}`}><span>CHANANI HUB</span></div>
          <div className="product-meta"><div><h3>{p.name}</h3><p>{p.category}</p></div><strong>{p.price}</strong></div>
          <small>{p.note}</small>
        </article>)}</div>
      </section>
      <section className="about" id="about"><p className="eyebrow">THE CHANANI PROMISE</p><h2>Style you can<br/><em>feel good in.</em></h2><p>We are getting our collection ready. Check back soon for product photos, sizes, colours and ordering.</p></section>
      <footer id="contact"><a className="brand" href="/">CHANANI <span>HUB</span></a><p>Women's footwear, made for your everyday.</p><small>© {new Date().getFullYear()} Chanani Hub. All rights reserved.</small></footer>
    </main>
  );
}
