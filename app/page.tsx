
import { createClient } from "@/lib/supabase/server";

const categories = [
  "All footwear",
  "Heels",
  "Shoes",
  "Slippers",
  "Sandals",
];

export default async function Home() {
  const supabase = createClient();

  const { data: products, error } = await supabase
    .from("products")
    .select(
      "id, name, slug, description, category, price_pesewas, image_urls"
    )
    .eq("is_published", true)
    .order("created_at", { ascending: false });

  const formatPrice = (pesewas: number) =>
    new Intl.NumberFormat("en-GH", {
      style: "currency",
      currency: "GHS",
    }).format(pesewas / 100);

  return (
    <main>
      <header className="topbar">
        <a className="brand" href="/">
          CHANANI <span>HUB</span>
        </a>

        <nav>
          <a href="#shop">Shop</a>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
        </nav>

        <a className="cart" href="#shop">
          Your bag
        </a>
      </header>

      <section className="hero">
        <div className="hero-copy">
          <p className="eyebrow">STEP OUT IN STYLE</p>
          <h1>
            Find your
            <br />
            <em>perfect pair.</em>
          </h1>
          <p className="intro">
            A little confidence, a lot of style. Discover heels,
            shoes, slippers and sandals made for every moment.
          </p>
          <a className="primary" href="#shop">
            Explore the collection
          </a>
        </div>

        <div
          className="hero-art"
          aria-label="Chanani Hub footwear collection"
        >
          <div className="art-circle"></div>
          <div className="art-label">
            YOUR STYLE
            <br />
            STARTS HERE
          </div>
          <div className="shoe-shape">CH</div>
        </div>
      </section>

      <section className="shop" id="shop">
        <div className="section-head">
          <div>
            <p className="eyebrow">THE COLLECTION</p>
            <h2>Shop footwear</h2>
          </div>
          <p>Fresh styles for every step.</p>
        </div>

        <div className="categories">
          {categories.map((category) => (
            <span key={category}>{category}</span>
          ))}
        </div>

        {error ? (
          <p>We couldn't load the collection. Please try again later.</p>
        ) : products && products.length > 0 ? (
          <div className="products">
            {products.map((product, i) => (
              <article className="product" key={product.id}>
                <div className={`product-image tone-${(i % 4) + 1}`}>
                  {product.image_urls?.[0] ? (
                    <img
                      src={product.image_urls[0]}
                      alt={product.name}
                      style={{
                        width: "100%",
                        height: "100%",
                        objectFit: "cover",
                      }}
                    />
                  ) : (
                    <span>CHANANI HUB</span>
                  )}
                </div>

                <div className="product-meta">
                  <div>
                    <h3>{product.name}</h3>
                    <p>{product.category}</p>
                  </div>
                  <strong>
                    {formatPrice(product.price_pesewas)}
                  </strong>
                </div>

                {product.description && (
                  <small>{product.description}</small>
                )}
              </article>
            ))}
          </div>
        ) : (
          <p>
            Our footwear collection is being prepared.
            Please check back soon for new arrivals.
          </p>
        )}
      </section>

      <section className="about" id="about">
        <p className="eyebrow">THE CHANANI PROMISE</p>
        <h2>
          Style you can
          <br />
          <em>feel good in.</em>
        </h2>
        <p>
          We are getting our collection ready. Check back soon
          for stylish footwear to complement your everyday look.
        </p>
      </section>

      <footer id="contact">
        <a className="brand" href="/">
          CHANANI <span>HUB</span>
        </a>

        <p>
          Women's footwear, made for your everyday style.
        </p>

        <p>
          Tarkwa, Ghana | Supplying across Ghana
        </p>

        <p>
          <a href="tel:+233556474044">+233 55 647 4044</a>
          {" | "}
          <a href="tel:+233272235884">+233 27 223 5884</a>
        </p>

        <p>
          <a href="mailto:nanaamaakwei2@gmail.com">
            nanaamaakwei2@gmail.com
          </a>
        </p>

        <small>
          © {new Date().getFullYear()} Chanani Hub. All rights reserved.
        </small>
      </footer>
    </main>
  );
}
