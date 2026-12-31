"use client";

import { useMemo, useState } from "react";
import {
  Search, ShoppingCart, MapPin, UserRound, Menu, X, ChevronDown,
  ArrowRight, Truck, ShieldCheck, Headphones, Leaf, Heart, Plus, Minus,
  Grid2X2, Home, PackageCheck, Languages, Sparkles
} from "lucide-react";

type Product = {
  id: number; name: string; ar: string; category: string; price: number;
  old?: number; weight: string; emoji: string; bg: string; discount?: string;
};

const products: Product[] = [
  { id: 1, name: "Premium Mixed Nuts", ar: "مكسرات مشكلة فاخرة", category: "Nuts", price: 32, old: 40, weight: "500g", emoji: "🥜", bg: "peach", discount: "20% OFF" },
  { id: 2, name: "Pistachio Salted", ar: "فستق مملح", category: "Nuts", price: 38.25, old: 45, weight: "500g", emoji: "🫘", bg: "mint", discount: "15% OFF" },
  { id: 3, name: "Royal Dates", ar: "تمر فاخر", category: "Dates", price: 27, old: 45, weight: "1kg", emoji: "🌰", bg: "lavender", discount: "40% OFF" },
  { id: 4, name: "Cashew Nuts", ar: "كاجو", category: "Nuts", price: 34, old: 40, weight: "500g", emoji: "🥜", bg: "cream", discount: "15% OFF" },
  { id: 5, name: "Premium Almonds", ar: "لوز فاخر", category: "Nuts", price: 36, old: 40, weight: "500g", emoji: "🌰", bg: "sand", discount: "10% OFF" },
  { id: 6, name: "Arabic Coffee", ar: "قهوة عربية", category: "Beverages", price: 29, weight: "250g", emoji: "☕", bg: "coffee" },
  { id: 7, name: "Saffron Spice", ar: "زعفران", category: "Spices", price: 55, weight: "10g", emoji: "🌺", bg: "rose" },
  { id: 8, name: "Roasted Pumpkin Seeds", ar: "بذور اليقطين المحمصة", category: "Snacks", price: 18, weight: "250g", emoji: "🌻", bg: "mint" }
];

const categories = [
  { name: "Nuts", ar: "مكسرات", emoji: "🥜", bg: "peach" },
  { name: "Dates", ar: "تمور", emoji: "🌴", bg: "lavender" },
  { name: "Spices", ar: "بهارات", emoji: "🌶️", bg: "cream" },
  { name: "Grains", ar: "حبوب", emoji: "🌾", bg: "sand" },
  { name: "Snacks", ar: "وجبات خفيفة", emoji: "🍪", bg: "rose" },
  { name: "Beverages", ar: "مشروبات", emoji: "☕", bg: "blue" }
];

const money = (n: number) => `QAR ${n.toFixed(2)}`;

export default function HomePage() {
  const [lang, setLang] = useState<"en" | "ar">("en");
  const [cart, setCart] = useState<Record<number, number>>({});
  const [activeCategory, setActiveCategory] = useState("All");
  const [search, setSearch] = useState("");
  const [cartOpen, setCartOpen] = useState(false);
  const [mobileMenu, setMobileMenu] = useState(false);
  const ar = lang === "ar";
  const totalCount = Object.values(cart).reduce((a, b) => a + b, 0);
  const total = products.reduce((sum, p) => sum + p.price * (cart[p.id] || 0), 0);

  const visibleProducts = useMemo(() => products.filter(p =>
    (activeCategory === "All" || p.category === activeCategory) &&
    (p.name.toLowerCase().includes(search.toLowerCase()) || p.ar.includes(search))
  ), [activeCategory, search]);

  const add = (id: number) => setCart(c => ({ ...c, [id]: (c[id] || 0) + 1 }));
  const subtract = (id: number) => setCart(c => {
    const next = { ...c };
    if ((next[id] || 0) <= 1) delete next[id]; else next[id]--;
    return next;
  });

  return (
    <main className={ar ? "site rtl" : "site"} dir={ar ? "rtl" : "ltr"}>
      <div className="topline">
        <div className="top-inner">
          <span><Truck size={15} /> {ar ? "توصيل مجاني في قطر للطلبات فوق 100 ر.ق" : "Free delivery in Qatar on orders above QAR 100"}</span>
          <button className="language" onClick={() => setLang(ar ? "en" : "ar")}><Languages size={15} /> {ar ? "English" : "العربية"}</button>
        </div>
      </div>

      <header className="header">
        <div className="header-main">
          <button className="icon-btn mobile-only" aria-label="Open menu" onClick={() => setMobileMenu(!mobileMenu)}>{mobileMenu ? <X /> : <Menu />}</button>
          <a className="brand" href="#"><span className="brand-mark">🥜</span><span><b>Mazaj<span>Nuts</span></b><small>{ar ? "اختيارات صحية • حياة أفضل" : "Healthy Choices • Better Life"}</small></span></a>
          <div className="searchbox"><Search size={19}/><input value={search} onChange={e => setSearch(e.target.value)} placeholder={ar ? "ابحث عن المنتجات..." : "Search for products..."}/><button aria-label="Search"><Search size={18}/></button></div>
          <button className="location"><MapPin size={19}/><span>{ar ? "الدوحة، قطر" : "Doha, Qatar"}</span><ChevronDown size={15}/></button>
          <button className="cart-head" onClick={() => setCartOpen(true)}><ShoppingCart/><span className="cart-label">{ar ? "السلة" : "Cart"}</span>{totalCount > 0 && <i>{totalCount}</i>}</button>
          <button className="login"><UserRound size={17}/>{ar ? "دخول / تسجيل" : "Login / Sign Up"}</button>
        </div>
        <nav className="nav">
          <a className="nav-active" href="#"><Home size={16}/>{ar ? "الرئيسية" : "Home"}</a>
          <a href="#categories">{ar ? "الفئات" : "Categories"} <ChevronDown size={14}/></a>
          <a href="#products">{ar ? "عروض فلاش" : "Flash Sale"} <span className="bolt">⚡</span></a>
          <a href="#products">{ar ? "الأكثر رواجاً" : "Popular"}</a>
          <a href="#products">{ar ? "العروض" : "Offers"}</a>
          <a href="#footer">{ar ? "من نحن" : "About Us"}</a>
          <a href="#footer">{ar ? "اتصل بنا" : "Contact"}</a>
        </nav>
        {mobileMenu && <div className="mobile-menu"><a href="#categories" onClick={() => setMobileMenu(false)}>{ar ? "الفئات" : "Categories"}</a><a href="#products" onClick={() => setMobileMenu(false)}>{ar ? "المنتجات" : "Products"}</a><a href="#footer" onClick={() => setMobileMenu(false)}>{ar ? "اتصل بنا" : "Contact"}</a></div>}
      </header>

      <div className="page">
        <section className="hero">
          <div className="hero-copy">
            <div className="eyebrow"><Sparkles size={15}/> {ar ? "جودة مختارة بعناية" : "QUALITY YOU CAN TASTE"}</div>
            <h1>{ar ? <>مكسرات فاخرة<br/><em>ومذاق رائع كل يوم</em></> : <>Premium Nuts<br/><em>& Fresh Grocery</em></>}</h1>
            <p>{ar ? "اختيارات صحية، جودة ممتازة وتوصيل سريع في جميع أنحاء قطر." : "Healthy choices, premium quality and fast delivery across Qatar."}</p>
            <div className="hero-points"><span><Leaf size={17}/> {ar ? "طبيعي 100%" : "100% Natural"}</span><span><ShieldCheck size={17}/> {ar ? "جودة ممتازة" : "Premium Quality"}</span></div>
            <a className="primary-btn" href="#products">{ar ? "تسوق الآن" : "Shop Now"} <ArrowRight size={18}/></a>
          </div>
          <div className="hero-art"><div className="sun"></div><div className="hero-bowl">🥜</div><div className="hero-nuts">🌰 🥜 🌰</div><div className="qatar-flag">🇶🇦</div><div className="hero-stamp">FRESH<br/> & NATURAL</div></div>
        </section>

        <section className="category-section" id="categories">
          <div className="section-heading"><div><span className="kicker">{ar ? "تسوق حسب الفئة" : "FIND YOUR FAVOURITES"}</span><h2>{ar ? "تسوق الفئات" : "Shop by Category"}</h2></div><a href="#products">{ar ? "عرض الكل" : "View all"} <ArrowRight size={16}/></a></div>
          <div className="category-grid">
            {categories.map(c => <button key={c.name} onClick={() => setActiveCategory(c.name)} className={`category-card ${c.bg} ${activeCategory === c.name ? "selected" : ""}`}><span className="category-emoji">{c.emoji}</span><b>{ar ? c.ar : c.name}</b><small>{ar ? "اكتشف المجموعة" : "Explore collection"}</small></button>)}
          </div>
        </section>

        <section className="product-section" id="products">
          <div className="section-heading"><div><span className="kicker">{ar ? "اختيارات مميزة" : "HANDPICKED FOR YOU"}</span><h2>{ar ? "عروض مميزة" : "Flash Sale & Popular Picks"} <span className="fire">✦</span></h2></div><span className="deal-note">{ar ? "عروض لفترة محدودة" : "Limited-time deals"}</span></div>
          <div className="filter-row">
            {["All", "Nuts", "Dates", "Spices", "Snacks", "Beverages"].map(c => <button key={c} className={activeCategory === c ? "filter active" : "filter"} onClick={() => setActiveCategory(c)}>{c === "All" ? (ar ? "الكل" : "All") : c}</button>)}
          </div>
          <div className="product-grid">
            {visibleProducts.map(p => <article className="product-card" key={p.id}>
              <div className={`product-picture ${p.bg}`}><button className="heart" aria-label="Add to wishlist"><Heart size={17}/></button>{p.discount && <span className="discount">{p.discount}</span>}<span className="product-emoji">{p.emoji}</span></div>
              <div className="product-info"><div className="product-name">{ar ? p.ar : p.name}</div><div className="weight">{p.weight}</div><div className="price-line"><b>{money(p.price)}</b>{p.old && <del>{money(p.old)}</del>}</div>
                {cart[p.id] ? <div className="quantity"><button onClick={() => subtract(p.id)} aria-label="Decrease"><Minus size={15}/></button><b>{cart[p.id]}</b><button onClick={() => add(p.id)} aria-label="Increase"><Plus size={15}/></button></div> : <button className="add-btn" onClick={() => add(p.id)}><Plus size={16}/>{ar ? "أضف إلى السلة" : "Add to Cart"}</button>}
              </div>
            </article>)}
          </div>
          {visibleProducts.length === 0 && <div className="empty">No products found. Try another search.</div>}
        </section>

        <section className="benefits">
          <div><ShieldCheck/><span><b>{ar ? "دفع آمن" : "Secure Shopping"}</b><small>{ar ? "بياناتك محمية" : "Your data is protected"}</small></span></div>
          <div><Headphones/><span><b>{ar ? "دعم متواصل" : "Friendly Support"}</b><small>{ar ? "نحن هنا لمساعدتك" : "We are here to help"}</small></span></div>
          <div><Truck/><span><b>{ar ? "توصيل سريع" : "Fast Delivery"}</b><small>{ar ? "في جميع أنحاء قطر" : "Across Qatar"}</small></span></div>
          <div><PackageCheck/><span><b>{ar ? "تتبع طلبك" : "Track Your Order"}</b><small>{ar ? "تابع طلبك بسهولة" : "Stay up to date"}</small></span></div>
        </section>
      </div>

      <footer id="footer"><div className="footer-brand">🥜 Mazaj<span>Nuts</span></div><p>{ar ? "اختيارات صحية، حياة أفضل. نخدمكم في جميع أنحاء قطر." : "Healthy choices, better life. Serving customers across Qatar."}</p><small>© 2026 MazajNuts. All rights reserved.</small></footer>

      <div className="mobile-bottom"><a href="#"><Home/><span>{ar ? "الرئيسية" : "Home"}</span></a><a href="#categories"><Grid2X2/><span>{ar ? "الفئات" : "Categories"}</span></a><button onClick={() => setCartOpen(true)}><ShoppingCart/><span>{ar ? "السلة" : "Cart"}</span>{totalCount > 0 && <i>{totalCount}</i>}</button><a href="#footer"><UserRound/><span>{ar ? "حسابي" : "Account"}</span></a></div>

      {cartOpen && <div className="drawer-backdrop" onClick={() => setCartOpen(false)}><aside className="cart-drawer" onClick={e => e.stopPropagation()}><div className="drawer-head"><h2>{ar ? "سلة التسوق" : "Your Cart"}</h2><button onClick={() => setCartOpen(false)}><X/></button></div>
        {totalCount === 0 ? <div className="cart-empty"><span>🛒</span><b>{ar ? "سلتك فارغة" : "Your cart is empty"}</b><p>{ar ? "أضف بعض المنتجات للبدء." : "Add a few favourites to get started."}</p></div> : <><div className="drawer-items">{products.filter(p => cart[p.id]).map(p => <div className="drawer-item" key={p.id}><span className={`mini-product ${p.bg}`}>{p.emoji}</span><div className="drawer-product"><b>{ar ? p.ar : p.name}</b><small>{p.weight} · {money(p.price)}</small><div className="quantity compact"><button onClick={() => subtract(p.id)}><Minus size={13}/></button><b>{cart[p.id]}</b><button onClick={() => add(p.id)}><Plus size={13}/></button></div></div><strong>{money(p.price * cart[p.id])}</strong></div>)}</div><div className="cart-total"><span>{ar ? "المجموع" : "Subtotal"}</span><b>{money(total)}</b></div><button className="checkout-btn" onClick={() => alert(ar ? "يرجى ربط بوابة الدفع لإكمال الطلب." : "Connect your checkout and payment backend to place an order.")}>{ar ? "متابعة الدفع" : "Proceed to Checkout"} <ArrowRight size={17}/></button></>}
      </aside></div>}
    </main>
  );
}
