import React, { useEffect, useMemo, useState } from 'react';
import { ArrowRight, ArrowUpRight, Check, Gift, Heart, Instagram, Menu, Minus, Plus, Search, ShoppingBag, Sparkles, Truck, X } from 'lucide-react';
import { translations, productCopy } from './i18n';

const base = import.meta.env.BASE_URL;
const WHATSAPP = 'https://wa.me/213556598945';

const products = [
  { id: 1, category: 'classic', tag: 'signature', image: `${base}images/product-grey-gold.webp` },
  { id: 2, category: 'romantic', tag: 'romantic', image: `${base}images/product-red-white.webp` },
  { id: 3, category: 'classic', image: `${base}images/product-charcoal-black.webp` },
  { id: 4, category: 'occasion', image: `${base}images/product-vintage-green.webp` },
  { id: 5, category: 'romantic', tag: 'signature', image: `${base}images/product-pink-blush.webp` }
];

export default function App() {
  const [language, setLanguage] = useState(() => localStorage.getItem('larose-language') || 'fr');
  const [theme, setTheme] = useState(() => localStorage.getItem('larose-theme') || 'light');
  const [cart, setCart] = useState(() => {
    try { return JSON.parse(localStorage.getItem('larose-cart') || '[]'); } catch { return []; }
  });
  const [page, setPage] = useState(() => location.hash.slice(1) || 'home');
  const [selectedId, setSelectedId] = useState(1);
  const [category, setCategory] = useState('all');
  const [query, setQuery] = useState('');
  const [sort, setSort] = useState('featured');
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [notice, setNotice] = useState('');

  const t = translations[language];
  const getProduct = p => ({ ...p, name: productCopy[language][p.id - 1][0], description: productCopy[language][p.id - 1][1] });

  useEffect(() => {
    localStorage.setItem('larose-language', language);
    document.documentElement.lang = language;
    document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr';
    document.title = `${t.brandName} — ${t.nav.home}`;
  }, [language, t.brandName, t.nav.home]);
  useEffect(() => {
    localStateTheme(theme);
  }, [theme]);
  const localStateTheme = value => {
    localStorage.setItem('larose-theme', value);
    document.documentElement.dataset.theme = value;
  };
  useEffect(() => { localStorage.setItem('larose-cart', JSON.stringify(cart)); }, [cart]);
  useEffect(() => {
    const onHash = () => { setPage(location.hash.slice(1) || 'home'); setMobileOpen(false); window.scrollTo({ top: 0 }); };
    addEventListener('hashchange', onHash);
    return () => removeEventListener('hashchange', onHash);
  }, []);

  const go = value => { location.hash = value; setPage(value); setMobileOpen(false); window.scrollTo({ top: 0, behavior: 'smooth' }); };
  const notify = message => { setNotice(message); setTimeout(() => setNotice(''), 2500); };
  const addToCart = (product, quantity = 1) => {
    setCart(old => {
      const found = old.find(item => item.id === product.id);
      return found
        ? old.map(item => item.id === product.id ? { ...item, qty: item.qty + quantity } : item)
        : [...old, { ...product, qty: quantity }];
    });
    notify(`${getProduct(product).name} — ${t.actions.addBag}`);
  };
  const changeQty = (id, delta) => setCart(old => old.map(item => item.id === id ? { ...item, qty: item.qty + delta } : item).filter(item => item.qty > 0));
  const openProduct = id => { setSelectedId(id); go('product'); };
  const count = cart.reduce((sum, item) => sum + item.qty, 0);
  const subtotal = 0;

  const visibleProducts = useMemo(() => {
    const found = products
      .map(getProduct)
      .filter(p => (category === 'all' || p.category === category))
      .filter(p => `${p.name} ${p.description}`.toLocaleLowerCase().includes(query.toLocaleLowerCase()));
    if (sort === 'nameAsc') found.sort((a, b) => a.name.localeCompare(b.name, language));
    if (sort === 'nameDesc') found.sort((a, b) => b.name.localeCompare(a.name, language));
    return found;
  }, [category, query, sort, language]);

  const Header = () => (
    <>
      <div className="announcement"><b>{t.header.announcement}</b><span>✦</span>{t.header.delivery}</div>
      <header className="header">
        <button className="icon-btn mobile-toggle" onClick={() => setMobileOpen(!mobileOpen)} aria-label={t.actions.menu}>{mobileOpen ? <X /> : <Menu />}</button>
        <button className="brand" onClick={() => go('home')} aria-label={t.brandName}>
          <img className="brand-logo" src={`${base}images/logo.webp`} alt={t.brandName} />
        </button>
        <nav className={mobileOpen ? 'nav nav-open' : 'nav'} aria-label={t.nav.home}>
          <button onClick={() => go('home')}>{t.nav.home}</button>
          <button onClick={() => { setCategory('all'); go('shop'); }}>{t.nav.shop}</button>
          <button onClick={() => go('about')}>{t.nav.story}</button>
          <button onClick={() => go('delivery')}>{t.nav.delivery}</button>
          <button onClick={() => go('faq')}>{t.nav.faq}</button>
          <button onClick={() => go('contact')}>{t.nav.contact}</button>
        </nav>
        <div className="header-actions">
          <select className="locale-select" value={language} onChange={e => setLanguage(e.target.value)} aria-label={t.actions.language}>
            <option value="fr">FR</option><option value="ar">عربي</option><option value="en">EN</option>
          </select>
          <button className="icon-btn theme-toggle" onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')} aria-label={t.actions.theme}>{theme === 'light' ? '☾' : '☀'}</button>
          <button className="icon-btn" onClick={() => setSearchOpen(!searchOpen)} aria-label={t.actions.search}><Search /></button>
          <button className="icon-btn bag-button" onClick={() => go('cart')} aria-label={t.actions.cart}><ShoppingBag />{count > 0 && <b>{count}</b>}</button>
        </div>
      </header>
      {searchOpen && (
        <div className="search-strip">
          <Search size={17} />
          <input autoFocus placeholder={t.shop.searchPlaceholder} value={query} onChange={e => { setQuery(e.target.value); if (page !== 'shop') go('shop'); }} />
          <button aria-label={t.actions.remove} onClick={() => { setQuery(''); setSearchOpen(false); }}><X size={17} /></button>
        </div>
      )}
    </>
  );

  const Footer = () => (
    <footer className="footer">
      <div className="footer-main">
        <div>
          <button className="brand footer-brand" onClick={() => go('home')}><img className="brand-logo" src={`${base}images/logo.webp`} alt={t.brandName} /></button>
          <p>{t.footer.text}<br />{t.footer.wholesale}</p>
          <a className="social" href="https://www.tiktok.com/@larose.gb" target="_blank" rel="noreferrer"><Instagram size={17} />{t.footer.follow}</a>
        </div>
        <div><h4>{t.footer.explore}</h4><button onClick={() => go('shop')}>{t.nav.shop}</button><button onClick={() => go('about')}>{t.nav.story}</button><button onClick={() => go('delivery')}>{t.nav.delivery}</button></div>
        <div><h4>{t.footer.help}</h4><a href={WHATSAPP} target="_blank" rel="noreferrer">WhatsApp: 0556 59 89 45</a><button onClick={() => go('faq')}>{t.nav.faq}</button><button onClick={() => go('contact')}>{t.nav.contact}</button></div>
        <div className="newsletter"><h4>{t.actions.subscribe}</h4><p>{t.footer.follow}</p><a className="primary-btn" href="https://www.tiktok.com/@larose.gb" target="_blank" rel="noreferrer"><Instagram size={16} />TikTok</a></div>
      </div>
      <div className="footer-bottom"><span>© 2026 {t.brandName}</span><span>{t.footer.made}</span><span>{t.footer.rights}</span></div>
    </footer>
  );

  const ProductCard = ({ p }) => (
    <article className="product-card">
      <button className="product-image" onClick={() => openProduct(p.id)}>
        <img src={p.image} alt={p.name} loading="lazy" />
        {p.tag && <span className="product-tag">{p.tag === 'signature' ? t.categories.signature : t.categories.romantic}</span>}
        <span className="quick-add" onClick={e => { e.stopPropagation(); addToCart(p); }}>{t.actions.quickAdd}<Plus size={14} /></span>
      </button>
      <div className="product-info"><div><button className="product-name" onClick={() => openProduct(p.id)}>{p.name}</button><span className="product-category">{t.categories[p.category]}</span></div><strong>{t.product.contactPrice}</strong></div>
    </article>
  );
  const ProductGrid = ({ items }) => <div className="product-grid">{items.map(p => <ProductCard key={p.id} p={p} />)}</div>;

  const Home = () => (
    <main>
      <section className="hero">
        <div className="hero-copy"><span className="eyebrow"><Sparkles size={14} />{t.home.eyebrow}</span><h1>{t.home.title1}<br /><em>{t.home.title2}</em></h1><p>{t.home.text}</p><button className="primary-btn" onClick={() => go('shop')}>{t.home.cta}<ArrowRight size={17} /></button><div className="hero-note"><span>♡</span>{t.home.note}</div></div>
        <div className="hero-visual"><img src={`${base}images/product-pink-blush.webp`} alt={getProduct(products[4]).name} /><div className="hero-sticker">♡<br />La Rose</div></div>
      </section>
      <section className="trust-row">
        <div><Gift /><span><b>{t.home.curated}</b><small>{t.home.curatedText}</small></span></div>
        <div><Truck /><span><b>{t.home.delivered}</b><small>{t.home.deliveredText}</small></span></div>
        <div><Heart /><span><b>{t.home.personal}</b><small>{t.home.personalText}</small></span></div>
      </section>
      <section className="section collection-section">
        <div className="section-heading"><div><span className="eyebrow">{t.home.categoryEyebrow}</span><h2>{t.home.categoryTitle}</h2></div><button className="text-link" onClick={() => go('shop')}>{t.home.categoryCta}<ArrowUpRight size={17} /></button></div>
        <div className="category-grid">
          <button className="category-tile" onClick={() => { setCategory('classic'); go('shop'); }}><img src={`${base}images/product-grey-gold.webp`} alt={t.home.boxes} loading="lazy" /><span>01</span><b>{t.home.boxes}<ArrowUpRight size={18} /></b></button>
          <button className="category-tile" onClick={() => { setCategory('romantic'); go('shop'); }}><img src={`${base}images/product-pink-blush.webp`} alt={t.home.pink} loading="lazy" /><span>02</span><b>{t.home.pink}<ArrowUpRight size={18} /></b></button>
        </div>
      </section>
      <section className="section best-section"><div className="section-heading"><div><span className="eyebrow">{t.home.favouritesEyebrow}</span><h2>{t.home.favouritesTitle}</h2></div><button className="text-link" onClick={() => go('shop')}>{t.home.favouritesCta}<ArrowUpRight size={17} /></button></div><ProductGrid items={products.slice(0, 4).map(getProduct)} /></section>
      <section className="story-banner"><div className="story-image"><img src={`${base}images/product-vintage-green.webp`} alt={getProduct(products[3]).name} loading="lazy" /></div><div className="story-copy"><span className="eyebrow">{t.home.storyEyebrow}</span><h2><em>{t.home.storyTitle}</em></h2><p>{t.home.storyText}</p><button className="primary-btn" onClick={() => go('about')}>{t.home.storyCta}<ArrowRight size={17} /></button></div></section>
      <section className="quote-section"><span>“</span><p>{t.home.promise}</p><small>{t.home.promiseLabel}</small></section>
    </main>
  );

  const Shop = () => (
    <main className="page-wrap">
      <div className="page-intro"><span className="eyebrow">{t.shop.eyebrow}</span><h1>{t.shop.title}</h1><p>{t.shop.text}</p></div>
      <div className="shop-toolbar">
        <div className="filter-pills">
          {['all', 'classic', 'romantic', 'occasion'].map(c => <button key={c} className={category === c ? 'active' : ''} onClick={() => setCategory(c)}>{c === 'all' ? t.shop.all : t.categories[c]}</button>)}
        </div>
        <label className="sort-control">{t.shop.sort}<select value={sort} onChange={e => setSort(e.target.value)}><option value="featured">{t.shop.featured}</option><option value="nameAsc">{t.shop.nameAsc}</option><option value="nameDesc">{t.shop.nameDesc}</option></select></label>
      </div>
      <div className="results-count">{t.shop.results.replace('{count}', visibleProducts.length)}</div>
      {visibleProducts.length ? <ProductGrid items={visibleProducts} /> : <div className="empty-state"><div className="empty-icon"><Search /></div><h2>{t.shop.emptyTitle}</h2><p>{t.shop.emptyText}</p></div>}
    </main>
  );

  const selected = getProduct(products.find(p => p.id === selectedId) || products[0]);
  const [detailQty, setDetailQty] = useState(1);
  const ProductPage = () => (
    <main className="page-wrap">
      <button className="back-link" onClick={() => go('shop')}>{language === 'ar' ? '›' : '‹'} {t.actions.backShop}</button>
      <div className="product-detail">
        <div className="detail-image"><img src={selected.image} alt={selected.name} /></div>
        <div className="detail-copy"><span className="eyebrow">{t.categories[selected.category]}</span><h1>{selected.name}</h1><strong className="detail-price">{t.product.contactPrice}</strong><p>{selected.description}</p><p className="detail-small">{t.product.wholesaleText}</p>
          <div className="detail-actions"><div className="qty-control"><button onClick={() => setDetailQty(q => Math.max(1, q - 1))} aria-label={t.actions.decrease}><Minus size={14} /></button><span>{detailQty}</span><button onClick={() => setDetailQty(q => q + 1)} aria-label={t.actions.increase}><Plus size={14} /></button></div><button className="primary-btn" onClick={() => addToCart(selected, detailQty)}>{t.actions.addBag}<ShoppingBag size={17} /></button></div>
          <a className="primary-btn whatsapp-outline" href={`${WHATSAPP}?text=${encodeURIComponent(`${t.checkout.hello}\n${selected.name} × ${detailQty}`)}`} target="_blank" rel="noreferrer">{t.actions.whatsappPrice}</a>
          <div className="detail-perks"><span><Gift size={17} />{t.product.giftReady}</span><span><Truck size={17} />{t.header.delivery}</span></div>
        </div>
      </div>
      <section className="section"><div className="section-heading"><div><span className="eyebrow">{t.actions.related}</span><h2>{t.actions.related}</h2></div></div><ProductGrid items={products.filter(p => p.id !== selected.id).slice(0, 3).map(getProduct)} /></section>
    </main>
  );

  const Cart = () => (
    <main className="page-wrap cart-page"><div className="page-intro compact"><span className="eyebrow">{t.cart.eyebrow}</span><h1>{t.cart.title}</h1></div>
      {cart.length === 0 ? <div className="empty-state"><div className="empty-icon"><ShoppingBag /></div><h2>{t.cart.emptyTitle}</h2><p>{t.cart.emptyText}</p><button className="primary-btn" onClick={() => go('shop')}>{t.nav.shop}<ArrowRight size={17} /></button></div> :
        <div className="cart-layout"><div className="cart-items">{cart.map(item => { const p = getProduct(item); return <div className="cart-item" key={item.id}><img src={p.image} alt={p.name} /><div className="cart-item-info"><span className="product-category">{t.categories[p.category]}</span><h3>{p.name}</h3><strong>{t.product.contactPrice}</strong><div className="qty-control"><button onClick={() => changeQty(item.id, -1)} aria-label={t.actions.decrease}><Minus size={14} /></button><span>{item.qty}</span><button onClick={() => changeQty(item.id, 1)} aria-label={t.actions.increase}><Plus size={14} /></button></div></div><button className="remove-btn" onClick={() => changeQty(item.id, -item.qty)} aria-label={t.actions.remove}><X size={17} /></button></div>; })}</div><aside className="order-summary"><h2>{t.cart.summary}</h2><div><span>{t.cart.delivery}</span><span>{t.cart.confirmed}</span></div><div className="summary-total"><span>{t.cart.total}</span><b>{t.product.contactPrice}</b></div><button className="primary-btn full-btn" onClick={() => go('checkout')}>{t.cart.checkout}<ArrowRight size={17} /></button><p><Heart size={14} />{t.cart.deliveryNote}</p></aside></div>}
    </main>
  );

  const Checkout = () => {
    const submit = e => {
      e.preventDefault();
      const data = new FormData(e.currentTarget);
      const lines = cart.map(item => { const p = getProduct(item); return `${p.name} × ${item.qty}`; }).join('\n');
      const msg = `${t.checkout.hello}\n${lines}\n\n${t.checkout.name}: ${data.get('fullName')}\n${t.checkout.email}: ${data.get('email')}\n${t.checkout.phone}: ${data.get('phone')}\n${t.checkout.city}: ${data.get('city')}\n${t.checkout.address}: ${data.get('address')}\n${t.checkout.note}: ${data.get('giftMessage') || '-'}`;
      window.open(`${WHATSAPP}?text=${encodeURIComponent(msg)}`, '_blank', 'noopener,noreferrer');
      notify(t.checkout.successText);
    };
    return (
      <main className="page-wrap checkout-page">
        <button className="back-link" onClick={() => go('cart')}>{language === 'ar' ? '›' : '‹'} {t.actions.backShop}</button>
        {cart.length === 0 ? <div className="empty-state"><h2>{t.cart.emptyTitle}</h2><button className="primary-btn" onClick={() => go('shop')}>{t.nav.shop}</button></div> :
          <><div className="page-intro compact"><span className="eyebrow">{t.checkout.eyebrow}</span><h1>{t.checkout.title}</h1><p>{t.checkout.text}</p></div><div className="checkout-layout">
            <form className="checkout-form" onSubmit={submit}>
              <section><h2>{t.checkout.details}</h2><div className="form-grid">
                <label>{t.checkout.name}<input name="fullName" required placeholder={t.checkout.namePlaceholder} /></label>
                <label>{t.checkout.email}<input name="email" type="email" required placeholder={t.checkout.emailPlaceholder} /></label>
                <label>{t.checkout.phone}<input name="phone" required type="tel" placeholder={t.checkout.phonePlaceholder} /></label>
                <label>{t.checkout.city}<input name="city" required placeholder={t.checkout.cityPlaceholder} /></label>
                <label className="wide">{t.checkout.address}<input name="address" required placeholder={t.checkout.addressPlaceholder} /></label>
              </div></section>
              <section><h2>{t.checkout.message}</h2><label>{t.checkout.note}<textarea name="giftMessage" placeholder={t.checkout.notePlaceholder} rows="4" /></label></section>
              <section><h2>{t.checkout.payment}</h2><div className="payment-note"><span>♡</span><p>{t.checkout.paymentText}</p></div></section>
              <button className="primary-btn full-btn" type="submit">{t.checkout.sendRequest}<ArrowRight size={17} /></button>
            </form>
            <aside className="order-summary"><h2>{t.cart.summary}</h2>{cart.map(item => { const p = getProduct(item); return <div className="checkout-line" key={item.id}><span>{p.name} × {item.qty}</span><b>{t.product.contactPrice}</b></div>; })}<div className="summary-total"><span>{t.checkout.total}</span><b>{t.product.contactPrice}</b></div></aside>
          </div></>}
      </main>
    );
  };

  const InfoPage = ({ kind }) => {
    if (kind === 'delivery') return <main className="page-wrap"><div className="page-intro"><span className="eyebrow">{t.delivery.eyebrow}</span><h1>{t.delivery.title}</h1><p>{t.delivery.text}</p></div><div className="info-grid"><article><Truck /><h2>{t.delivery.oneTitle}</h2><p>{t.delivery.oneText}</p></article><article><Gift /><h2>{t.delivery.twoTitle}</h2><p>{t.delivery.twoText}</p></article></div><a className="primary-btn" href={WHATSAPP} target="_blank" rel="noreferrer">{t.delivery.cta}<ArrowRight size={17} /></a></main>;
    if (kind === 'faq') return <main className="page-wrap"><div className="page-intro"><span className="eyebrow">{t.faq.eyebrow}</span><h1>{t.faq.title}</h1></div><div className="faq-list">{t.faq.items.map(([question, answer]) => <details key={question}><summary>{question}</summary><p>{answer}</p></details>)}</div></main>;
    if (kind === 'contact') return <main className="page-wrap"><div className="page-intro"><span className="eyebrow">{t.contact.eyebrow}</span><h1>{t.contact.title}</h1><p>{t.contact.text}</p></div><div className="contact-actions"><a className="primary-btn" href={WHATSAPP} target="_blank" rel="noreferrer">{t.contact.whatsapp}<ArrowRight size={17} /></a><a className="primary-btn secondary-btn" href="https://www.tiktok.com/@larose.gb" target="_blank" rel="noreferrer">{t.contact.tiktok}<ArrowUpRight size={17} /></a></div></main>;
    return <main className="page-wrap"><section className="about-hero"><div><span className="eyebrow">{t.about.eyebrow}</span><h1>{t.about.title}</h1><p>{t.about.text1}</p><p>{t.about.text2}</p><button className="primary-btn" onClick={() => go('shop')}>{t.about.cta}<ArrowRight size={17} /></button></div><img src={`${base}images/product-pink-blush.webp`} alt={getProduct(products[4]).name} /></section><section className="quote-section"><span>♡</span><p>{t.about.quote}</p></section></main>;
  };

  return (
    <>
      <Header />
      {page === 'home' && <Home />}
      {page === 'shop' && <Shop />}
      {page === 'product' && <ProductPage />}
      {page === 'cart' && <Cart />}
      {page === 'checkout' && <Checkout />}
      {['about', 'delivery', 'faq', 'contact'].includes(page) && <InfoPage kind={page === 'about' ? 'about' : page} />}
      {!['home', 'shop', 'product', 'cart', 'checkout', 'about', 'delivery', 'faq', 'contact'].includes(page) && <main className="page-wrap"><div className="empty-state"><h1>{t.notFound}</h1><button className="primary-btn" onClick={() => go('home')}>{t.actions.backHome}</button></div></main>}
      <Footer />
      {notice && <div className="toast"><Check size={17} />{notice}</div>}
    </>
  );
}
