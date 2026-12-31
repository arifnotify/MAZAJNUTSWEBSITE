
'use client';

import { useEffect, useMemo, useState } from 'react';
import { dict } from '@/lib/translations';

type Product = {
  _id: string;
  nameEn: string;
  nameAr: string;
  descriptionEn?: string;
  descriptionAr?: string;
  category: string;
  image: string;
  price: number;
  compareAtPrice?: number;
  unit: string;
  saleType: string;
  stock: number;
  featured: boolean;
  active?: boolean;
};

type CartItem = {
  product: Product;
  qty: number;
};

const demo: Product[] = [
  {
    _id: 'd1',
    nameEn: 'Premium Roasted Almonds',
    nameAr: 'لوز محمص فاخر',
    category: 'Almonds',
    image: '',
    price: 32,
    unit: '500g',
    saleType: 'weight',
    stock: 30,
    featured: true,
    active: true,
  },
  {
    _id: 'd2',
    nameEn: 'Salted Cashews',
    nameAr: 'كاجو مملح',
    category: 'Cashews',
    image: '',
    price: 38,
    unit: '500g',
    saleType: 'weight',
    stock: 25,
    featured: true,
    active: true,
  },
  {
    _id: 'd3',
    nameEn: 'Pistachio Kernels',
    nameAr: 'فستق حلبي مقشر',
    category: 'Pistachios',
    image: '',
    price: 49,
    unit: '250g',
    saleType: 'weight',
    stock: 20,
    featured: true,
    active: true,
  },
  {
    _id: 'd4',
    nameEn: 'Medjool Dates',
    nameAr: 'تمر المجهول',
    category: 'Dates',
    image: '',
    price: 45,
    unit: '1kg',
    saleType: 'weight',
    stock: 18,
    featured: true,
    active: true,
  },
  {
    _id: 'd5',
    nameEn: 'Walnut Halves',
    nameAr: 'أنصاف الجوز',
    category: 'Walnuts',
    image: '',
    price: 35,
    unit: '500g',
    saleType: 'weight',
    stock: 16,
    featured: false,
    active: true,
  },
  {
    _id: 'd6',
    nameEn: 'Mixed Nuts Gift Box',
    nameAr: 'علبة مكسرات مشكلة',
    category: 'Gift Boxes',
    image: '',
    price: 75,
    unit: 'piece',
    saleType: 'single',
    stock: 12,
    featured: true,
    active: true,
  },
  {
    _id: 'd7',
    nameEn: 'Dried Apricots',
    nameAr: 'مشمش مجفف',
    category: 'Dried Fruits',
    image: '',
    price: 28,
    unit: '500g',
    saleType: 'weight',
    stock: 22,
    featured: false,
    active: true,
  },
  {
    _id: 'd8',
    nameEn: 'Premium Saffron',
    nameAr: 'زعفران فاخر',
    category: 'Specialty',
    image: '',
    price: 65,
    unit: 'pack',
    saleType: 'single',
    stock: 9,
    featured: false,
    active: true,
  },
];

export default function Store() {
  const [lang, setLang] = useState<'en' | 'ar'>('en');
  const [products, setProducts] = useState<Product[]>(demo);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');
  const [loading, setLoading] = useState(false);

  const t = dict[lang];
  const rtl = lang === 'ar';

  useEffect(() => {
    fetch('/api/products')
      .then((r) => (r.ok ? r.json() : []))
      .then((x) => {
        if (Array.isArray(x) && x.length) {
          setProducts(x);
        }
      })
      .catch((error) => {
        console.error('Unable to load products:', error);
      });
  }, []);

  const categories = [
    'All',
    ...Array.from(
      new Set(products.map((p) => p.category).filter(Boolean))
    ),
  ];

  const visible = useMemo(
    () =>
      products.filter(
        (p) =>
          p.active !== false &&
          (category === 'All' || p.category === category) &&
          `${p.nameEn} ${p.nameAr} ${p.category}`
            .toLowerCase()
            .includes(search.toLowerCase())
      ),
    [products, category, search]
  );

  const count = cart.reduce((n, x) => n + x.qty, 0);

  const subtotal = cart.reduce(
    (n, x) => n + x.qty * x.product.price,
    0
  );

  function add(p: Product) {
    setCart((old) => {
      const found = old.find((x) => x.product._id === p._id);

      return found
        ? old.map((x) =>
            x.product._id === p._id
              ? { ...x, qty: x.qty + 1 }
              : x
          )
        : [...old, { product: p, qty: 1 }];
    });
  }

  function change(id: string, delta: number) {
    setCart((old) =>
      old
        .map((x) =>
          x.product._id === id
            ? { ...x, qty: x.qty + delta }
            : x
        )
        .filter((x) => x.qty > 0)
    );
  }

  return (
    <main dir={rtl ? 'rtl' : 'ltr'}>
      <div className="topbar">
        ✦ Free delivery on qualifying orders across Qatar ·
        أسعارنا بالريال القطري
      </div>

      <header className="container nav">
        <a className="brand" href="/">
          MAZAJ<span>NUTS</span>
        </a>

        <nav className="navlinks">
          <a href="#home">{t.home}</a>
          <a href="#shop">{t.shop}</a>
          <a href="#categories">{t.categories}</a>
          <a href="#footer">{t.contact}</a>
        </nav>

        <div className="navright">
          <button
            className="pill"
            onClick={() => setLang(rtl ? 'en' : 'ar')}
          >
            {t.language}
          </button>

          <a className="btn" href="#basket">
            {t.cart} · {count}
          </a>
        </div>
      </header>

      <section className="container hero" id="home">
        <div>
          <div className="eyebrow">{t.heroTag}</div>
          <h1>{t.heroTitle}</h1>
          <p>{t.heroText}</p>
          <a className="btn" href="#shop">
            {t.shopNow} →
          </a>
        </div>

        <div className="heroart" aria-label="Nuts and dates">
          🥜🌰
          <br />
          🌴✨
        </div>
      </section>

      <section className="container" id="categories">
        <div className="sectionhead">
          <h2>{t.categories}</h2>
        </div>

        <div className="categories">
          {categories.slice(1, 9).map((c, i) => (
            <button
              className="category"
              key={c}
              onClick={() => {
                setCategory(c);
                document
                  .getElementById('shop')
                  ?.scrollIntoView({ behavior: 'smooth' });
              }}
            >
              <span>{c}</span>
              <b>
                {['🥜', '🌰', '💚', '🌴', '🍯', '🎁', '🍑', '✨'][i]}
              </b>
            </button>
          ))}
        </div>
      </section>

      <section className="container" id="shop">
        <div className="sectionhead">
          <h2>{t.allProducts}</h2>

          <input
            aria-label="Search"
            placeholder={t.search}
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            style={{
              padding: 12,
              border: '1px solid #e4e8df',
              borderRadius: 30,
              minWidth: 190,
            }}
          />
        </div>

        <div
          style={{
            display: 'flex',
            gap: 8,
            overflowX: 'auto',
            paddingBottom: 16,
          }}
        >
          {categories.map((c) => (
            <button
              key={c}
              className="pill"
              style={{
                background:
                  category === c ? 'var(--green)' : '#f2f5ed',
                color: category === c ? 'white' : 'var(--green)',
              }}
              onClick={() => setCategory(c)}
            >
              {c}
            </button>
          ))}
        </div>

        <div className="products">
          {visible.map((p) => (
            <article className="product" key={p._id}>
              <div className="productimg">
                {p.image ? (
                  <img
                    src={p.image}
                    alt={rtl ? p.nameAr : p.nameEn}
                  />
                ) : (
                  <span className="productemoji">🥜</span>
                )}
              </div>

              <h3>{rtl ? p.nameAr : p.nameEn}</h3>

              <div className="productmeta">
                {p.category} · {p.unit}
              </div>

              <div className="productfoot">
                <span className="price">
                  {p.price.toFixed(2)} QAR
                </span>

                <button
                  className="addbtn"
                  onClick={() => add(p)}
                  aria-label="Add to basket"
                >
                  +
                </button>
              </div>
            </article>
          ))}
        </div>

        {visible.length === 0 && (
          <p className="muted">No products found.</p>
        )}
      </section>

      <section className="container" id="basket">
        <div className="sectionhead">
          <h2>
            {t.cart} ({count})
          </h2>
        </div>

        <div className="panel">
          {!cart.length ? (
            <p className="muted">{t.empty}</p>
          ) : (
            <>
              {cart.map((x) => (
                <div
                  key={x.product._id}
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    padding: '9px 0',
                    borderBottom: '1px solid var(--line)',
                    gap: 12,
                  }}
                >
                  <div>
                    <b>
                      {rtl
                        ? x.product.nameAr
                        : x.product.nameEn}
                    </b>

                    <div className="productmeta">
                      {x.product.price.toFixed(2)} QAR ·{' '}
                      {x.product.unit}
                    </div>
                  </div>

                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 12,
                    }}
                  >
                    <button
                      className="pill"
                      onClick={() => change(x.product._id, -1)}
                    >
                      −
                    </button>

                    <b>{x.qty}</b>

                    <button
                      className="pill"
                      onClick={() => change(x.product._id, 1)}
                    >
                      +
                    </button>
                  </div>
                </div>
              ))}

              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  paddingTop: 18,
                  fontSize: 19,
                }}
              >
                <b>{t.subtotal}</b>
                <b>{subtotal.toFixed(2)} QAR</b>
              </div>

              <a
                className="btn"
                style={{ display: 'inline-block', marginTop: 16 }}
                href={`/checkout?items=${encodeURIComponent(
                  JSON.stringify(
                    cart.map((x) => ({
                      id: x.product._id,
                      qty: x.qty,
                    }))
                  )
                )}`}
              >
                {t.checkout}
              </a>

              <button
                className="pill"
                style={{ marginInlineStart: 10 }}
                onClick={() => setCart([])}
              >
                Clear
              </button>
            </>
          )}
        </div>
      </section>

      <footer className="footer" id="footer">
        <div className="container footergrid">
          <div>
            <div className="brand" style={{ color: 'white' }}>
              MAZAJ<span>NUTS</span>
            </div>

            <p>
              Premium nuts, dates and delicious bites,
              thoughtfully selected for your everyday moments
              in Qatar.
            </p>
          </div>

          <div>
            <b>Customer care</b>

            <p>
              Qatar · Prices in QAR
              <br />
              Cash on delivery
              <br />
              Contact: add your store phone number
            </p>

            <a href="/admin">{t.admin}</a>
          </div>
        </div>
      </footer>
    </main>
  );
}
