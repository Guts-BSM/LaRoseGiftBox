import React, { useEffect, useMemo, useState } from 'react';
import { ArrowRight, ArrowUpRight, Check, ChevronDown, ChevronLeft, ChevronRight, Gift, Heart, Instagram, Menu, Minus, Plus, Search, ShoppingBag, Sparkles, Truck, X } from 'lucide-react';

const products = [
  { id: 1, name: 'Grey & Gold Signature Box', category: 'Classic gift boxes', price: 0, tag: 'Signature', image: `${import.meta.env.BASE_URL}images/product-grey-gold.webp`, description: 'A refined grey keepsake box finished with a gold ribbon and a La Rose gift tag. Available in multiple sizes; contact us for wholesale pricing.' },
  { id: 2, name: 'Ruby Red Gift Box', category: 'Classic gift boxes', price: 0, tag: 'Bold & romantic', image: `${import.meta.env.BASE_URL}images/product-red-white.webp`, description: 'A rich red box with a crisp white lid and a statement red satin bow. Contact La Rose for available sizes and wholesale pricing.' },
  { id: 3, name: 'Noir & Silver Gift Box', category: 'Classic gift boxes', price: 0, image: `${import.meta.env.BASE_URL}images/product-charcoal-black.webp`, description: 'A modern charcoal gift box with a textured silver-grey lid and elegant black ribbon.' },
  { id: 4, name: 'Vintage Garden Gift Box', category: 'Classic gift boxes', price: 0, image: `${import.meta.env.BASE_URL}images/product-vintage-green.webp`, description: 'A vintage-inspired green and ivory finish, wrapped with a soft white satin bow.' },
  { id: 5, name: 'Pink Blush Gift Box', category: 'Classic gift boxes', price: 0, tag: 'Soft & romantic', image: `${import.meta.env.BASE_URL}images/product-pink-blush.webp`, description: 'A lovely pink and white gift box finished with a matching satin ribbon and La Rose tag.' },
];
const money = n => n ? new Intl.NumberFormat('fr-DZ').format(n) + ' DA' : 'Contact for price';

function App() {
  const [page, setPage] = useState(() => location.hash.slice(1) || 'home');
  const [cart, setCart] = useState(() => { try { return JSON.parse(localStorage.getItem('larose-cart') || '[]'); } catch { return []; } });
  const [selected, setSelected] = useState(products[0]);
  const [category, setCategory] = useState('All gifts');
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [notice, setNotice] = useState('');
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [language,setLanguage]=useState(()=>localStorage.getItem('larose-language')||'fr');
  const [theme,setTheme]=useState(()=>localStorage.getItem('larose-theme')||'light');
  useEffect(() => {
    localStorage.setItem('larose-language', language);
    document.documentElement.lang = language;
    document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr';

    // Translate from the original English copy on every render. This avoids the
    // old one-way text replacement bug, where switching languages again did nothing.
    const translations = {
      fr: {
        'Home':'Accueil','Shop all':'Tout voir','Classic boxes':'Boîtes classiques','Our story':'Notre histoire',
        'Wholesale gift boxes':'Boîtes cadeaux en gros','Delivery available to all 58 wilayas':'Livraison dans les 58 wilayas',
        'THE ART OF GIVING':'L’ART D’OFFRIR','Explore the collection':'Découvrir la collection',
        'Made to make someone smile':'Conçu pour faire sourire','Thoughtfully curated':'Choisi avec soin',
        'Every detail has a story':'Chaque détail a son histoire','Delivered with care':'Livré avec soin',
        'A lovely surprise, at their door':'Une jolie surprise à leur porte','Made personal':'Une touche personnelle',
        'Add your own little note':'Ajoutez votre petit mot','A LITTLE SOMETHING FOR EVERYONE':'UN PETIT CADEAU POUR CHACUN',
        'Find your kind of':'Trouvez votre','lovely.':'bonheur.','View everything':'Tout découvrir',
        'THE THOUGHTFUL ONE':'LE CADEAU ATTENTIONNÉ','Gift boxes':'Boîtes cadeaux','Pink gift boxes':'Boîtes cadeaux roses',
        'THE PINK BLUSH COLLECTION':'LA COLLECTION ROSE','THE ONES YOU LOVE MOST':'VOS COUPS DE CŒUR',
        'Little favourites.':'Petits favoris.','Explore gift boxes':'Découvrir les boîtes','A LITTLE LOVE IN EVERY DETAIL':'UN PEU D’AMOUR DANS CHAQUE DÉTAIL',
        'Because the':'Parce que les','best gifts say':'meilleurs cadeaux disent','“I thought of you.”':'« J’ai pensé à toi. »',
        'Get to know us':'En savoir plus','It’s not just a gift. It’s a moment they’ll remember.':'Ce n’est pas qu’un cadeau. C’est un moment inoubliable.',
        'A THOUGHTFUL LITTLE SOMETHING':'UNE PETITE ATTENTION','Shop the':'Découvrez la','collection.':'collection.',
        'Discover our signature gift boxes and transparent Love boxes.':'Découvrez nos boîtes cadeaux signature et nos boîtes Love transparentes.',
        'All gifts':'Toutes les boîtes','lovely finds':'jolies trouvailles','Nothing found just yet. Try another search.':'Aucun résultat. Essayez une autre recherche.',
        'Back to the collection':'Retour à la collection','A FEW MORE TO LOVE':'ENCORE QUELQUES COUPS DE CŒUR',
        'You might also like.':'Vous aimerez aussi.','OUR LITTLE STORY':'NOTRE PETITE HISTOIRE',
        'Giving is a love':'Offrir est un','language.':'langage d’amour.','Find a little lovely':'Trouver un joli cadeau',
        'YOUR LITTLE BOX OF JOY':'VOTRE PETITE BOÎTE DE BONHEUR','Your shopping':'Votre','bag.':'panier.',
        'Nothing in here just yet.':'Votre panier est vide pour le moment.','There’s a little lovely waiting to be found.':'Un joli cadeau vous attend.',
        'Explore gifts':'Découvrir les cadeaux','A little summary':'Récapitulatif','Subtotal':'Sous-total','Delivery':'Livraison',
        'Confirmed by WhatsApp':'Confirmée sur WhatsApp','Total':'Total','Continue to checkout':'Continuer vers la commande',
        'Delivery details are confirmed with you':'Les détails de livraison seront confirmés avec vous',
        'Back to your bag':'Retour au panier','Thank you, lovely.':'Merci beaucoup !','Back to La Rose':'Retour à La Rose',
        'THE LOVELY PART':'LA TOUCHE FINALE','Make it':'Rendez-le','personal.':'personnel.','Send your wholesale request directly to our team on WhatsApp.':'Envoyez votre demande de commande en gros directement sur WhatsApp.',
        'Send request on WhatsApp':'Envoyer la demande sur WhatsApp','Need a hand?':'Besoin d’aide ?','Explore':'Découvrir',
        'Shop all gifts':'Voir tous les cadeaux','Delivery & orders':'Livraison et commandes','A note from us':'Un mot de notre part',
        'New drops, thoughtful ideas and a little inspiration.':'Nouveautés, idées cadeaux et inspiration.',
        'Your email address':'Votre adresse e-mail','Follow @larose.gb on TikTok':'Suivre @larose.gb sur TikTok',
        'Gift boxes made to make every occasion feel special.':'Des boîtes cadeaux pour rendre chaque occasion spéciale.',
        'Wholesale orders · Delivery across Algeria.':'Commandes en gros · Livraison dans toute l’Algérie.',
        'Made with love, always ♡':'Fait avec amour, toujours ♡','Algeria · DA':'Algérie · DA',
        'Quick add':'Ajout rapide','Contact for price':'Prix sur demande','A gift':'Un cadeau','from the':'du','heart':'cœur',
        'A LITTLE SOMETHING FOR EVERYONE':'UN PETIT CADEAU POUR CHACUN'
      },
      ar: {
        'Home':'الرئيسية','Shop all':'تصفح الكل','Classic boxes':'الصناديق الكلاسيكية','Our story':'قصتنا',
        'Wholesale gift boxes':'علب هدايا بالجملة','Delivery available to all 58 wilayas':'التوصيل متوفر إلى الولايات الـ58',
        'THE ART OF GIVING':'فن الإهداء','Explore the collection':'اكتشف المجموعة','Made to make someone smile':'صُممت لترسم الابتسامة',
        'Thoughtfully curated':'مختارة بعناية','Every detail has a story':'لكل تفصيل حكاية','Delivered with care':'توصيل بعناية',
        'A lovely surprise, at their door':'مفاجأة جميلة حتى باب المنزل','Made personal':'لمسة شخصية','Add your own little note':'أضف رسالتك الخاصة',
        'A LITTLE SOMETHING FOR EVERYONE':'هدية صغيرة لكل شخص','Find your kind of':'اعثر على ما','lovely.':'تحبه.','View everything':'عرض الكل',
        'THE THOUGHTFUL ONE':'هدية باهتمام','Gift boxes':'علب الهدايا','Pink gift boxes':'علب هدايا وردية',
        'THE PINK BLUSH COLLECTION':'المجموعة الوردية','THE ONES YOU LOVE MOST':'الأكثر محبة','Little favourites.':'اختياراتنا المفضلة',
        'Explore gift boxes':'اكتشف علب الهدايا','A LITTLE LOVE IN EVERY DETAIL':'قليل من الحب في كل تفصيل',
        'Because the':'لأن','best gifts say':'أجمل الهدايا تقول','“I thought of you.”':'«لقد فكرت بك»',
        'Get to know us':'تعرف علينا','It’s not just a gift. It’s a moment they’ll remember.':'ليست مجرد هدية، بل لحظة لا تُنسى.',
        'A THOUGHTFUL LITTLE SOMETHING':'هدية صغيرة بعناية','Shop the':'تسوق','collection.':'المجموعة.',
        'Discover our signature gift boxes and transparent Love boxes.':'اكتشف علب الهدايا المميزة وعلب الحب الشفافة.',
        'All gifts':'كل العلب','lovely finds':'منتجات جميلة','Nothing found just yet. Try another search.':'لم يتم العثور على نتائج. جرّب بحثاً آخر.',
        'Back to the collection':'العودة إلى المجموعة','A FEW MORE TO LOVE':'المزيد من الخيارات','You might also like.':'قد يعجبك أيضاً.',
        'OUR LITTLE STORY':'قصتنا الصغيرة','Giving is a love':'الإهداء هو','language.':'لغة الحب.','Find a little lovely':'اكتشف هدية جميلة',
        'YOUR LITTLE BOX OF JOY':'صندوق سعادتك الصغير','Your shopping':'سلة','bag.':'التسوق.',
        'Nothing in here just yet.':'سلتك فارغة حالياً.','There’s a little lovely waiting to be found.':'هناك هدية جميلة بانتظارك.',
        'Explore gifts':'اكتشف الهدايا','A little summary':'ملخص الطلب','Subtotal':'المجموع الفرعي','Delivery':'التوصيل',
        'Confirmed by WhatsApp':'يتم التأكيد عبر واتساب','Total':'الإجمالي','Continue to checkout':'متابعة الطلب',
        'Delivery details are confirmed with you':'يتم تأكيد تفاصيل التوصيل معك','Back to your bag':'العودة إلى السلة',
        'Thank you, lovely.':'شكراً لك!','Back to La Rose':'العودة إلى لا روز','THE LOVELY PART':'الخطوة الجميلة',
        'Make it':'اجعلها','personal.':'شخصية.','Send your wholesale request directly to our team on WhatsApp.':'أرسل طلب الجملة مباشرة إلى فريقنا عبر واتساب.',
        'Send request on WhatsApp':'إرسال الطلب عبر واتساب','Need a hand?':'هل تحتاج إلى مساعدة؟','Explore':'استكشف',
        'Shop all gifts':'تصفح كل الهدايا','Delivery & orders':'التوصيل والطلبات','A note from us':'رسالة منا',
        'New drops, thoughtful ideas and a little inspiration.':'منتجات جديدة وأفكار هدايا مميزة.',
        'Your email address':'بريدك الإلكتروني','Follow @larose.gb on TikTok':'تابع @larose.gb على تيك توك',
        'Gift boxes made to make every occasion feel special.':'علب هدايا تجعل كل مناسبة مميزة.',
        'Wholesale orders · Delivery across Algeria.':'طلبات بالجملة · التوصيل إلى جميع أنحاء الجزائر.',
        'Made with love, always ♡':'صُنع بكل حب دائماً ♡','Algeria · DA':'الجزائر · دج',
        'Quick add':'إضافة سريعة','Contact for price':'السعر عند التواصل','A gift':'هدية','from the':'من','heart':'القلب'
      }
    };

    const originals = new WeakMap();
    const rendered = new WeakMap();
    const translateNode = node => {
      if (node.nodeType !== Node.TEXT_NODE) return;
      if (!originals.has(node)) originals.set(node, node.nodeValue);
      const source = originals.get(node);
      const key = source.trim();
      const translated = translations[language]?.[key] || source;
      if (node.nodeValue !== translated) {
        rendered.set(node, translated);
        node.nodeValue = translated;
      }
    };
    const translateAttributes = root => {
      const elements = [root, ...(root.querySelectorAll ? root.querySelectorAll('[placeholder],[aria-label],[title]') : [])];
      elements.forEach(el => {
        if (!el || !el.getAttribute) return;
        ['placeholder','aria-label','title'].forEach(attr => {
          const value = el.getAttribute(attr);
          if (value) {
            const key = 'attr:' + attr;
            const source = el.dataset[key] || value;
            el.dataset[key] = source;
            const translated = translations[language]?.[source] || source;
            if (value !== translated) el.setAttribute(attr, translated);
          }
        });
      });
    };
    const scan = root => {
      const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
      let node;
      while ((node = walker.nextNode())) translateNode(node);
      translateAttributes(root.nodeType === Node.ELEMENT_NODE ? root : document.body);
    };
    scan(document.body);
    const observer = new MutationObserver(records => {
      records.forEach(record => {
        if (record.type === 'characterData') {
          const node = record.target;
          if (rendered.get(node) === node.nodeValue) return;
          originals.set(node, node.nodeValue);
          translateNode(node);
        }
        record.addedNodes?.forEach(node => {
          if (node.nodeType === Node.TEXT_NODE) translateNode(node);
          else if (node.nodeType === Node.ELEMENT_NODE) scan(node);
        });
      });
    });
    observer.observe(document.body, {subtree:true,childList:true,characterData:true});
    return () => observer.disconnect();
  }, [language]);
  useEffect(()=>{localStorage.setItem('larose-theme',theme);document.documentElement.dataset.theme=theme;},[theme]);

  useEffect(() => { localStorage.setItem('larose-cart', JSON.stringify(cart)); }, [cart]);
  useEffect(() => { const onHash = () => setPage(location.hash.slice(1) || 'home'); addEventListener('hashchange', onHash); return () => removeEventListener('hashchange', onHash); }, []);
  const go = p => { location.hash = p; setPage(p); setMobileOpen(false); window.scrollTo({ top: 0, behavior: 'smooth' }); };
  const count = cart.reduce((n, item) => n + item.qty, 0);
  const subtotal = cart.reduce((n, item) => n + item.price * item.qty, 0);
  const visibleProducts = useMemo(() => products.filter(p => (category === 'All gifts' || p.category === category) && (p.name.toLowerCase().includes(query.toLowerCase()) || p.category.toLowerCase().includes(query.toLowerCase()))), [category, query]);
  const add = (product, qty = 1) => { setCart(old => { const found = old.find(i => i.id === product.id); return found ? old.map(i => i.id === product.id ? { ...i, qty: i.qty + qty } : i) : [...old, { ...product, qty }]; }); setNotice(product.name + ' added to your bag'); setTimeout(() => setNotice(''), 2400); };
  const changeQty = (id, delta) => setCart(old => old.map(i => i.id === id ? { ...i, qty: i.qty + delta } : i).filter(i => i.qty > 0));
  const openProduct = p => { setSelected(p); go('product'); };

  const Header = () => <><div className="announcement">Wholesale gift boxes <span>✦</span> Delivery available to all 58 wilayas</div><header className="header"><button className="icon-btn mobile-toggle" onClick={() => setMobileOpen(!mobileOpen)} aria-label="Open menu">{mobileOpen ? <X/> : <Menu/>}</button><button className="brand" onClick={() => go('home')}><img className="brand-logo" src={`${import.meta.env.BASE_URL}images/logo.webp`} alt="La Rose Gift Box"/><small>G I F T B O X</small></button><nav className={mobileOpen ? 'nav nav-open' : 'nav'}><button onClick={() => go('home')}>Home</button><button onClick={() => { setCategory('All gifts'); go('shop'); }}>Shop all</button><button onClick={() => { setCategory('Classic gift boxes'); go('shop'); }}>Classic boxes</button><button onClick={() => go('about')}>Our story</button></nav><div className="header-actions"><select className="locale-select" value={language} onChange={e=>setLanguage(e.target.value)} aria-label="Language"><option value="fr">FR</option><option value="ar">عربي</option><option value="en">EN</option></select><button className="icon-btn theme-toggle" onClick={()=>setTheme(theme==="light"?"dark":"light")} aria-label="Dark or light mode">{theme==="light"?"☾":"☀"}</button><button className="icon-btn" onClick={() => setSearchOpen(!searchOpen)} aria-label="Search"><Search/></button><button className="icon-btn bag-button" onClick={() => go('cart')} aria-label="Shopping bag"><ShoppingBag/>{count > 0 && <b>{count}</b>}</button></div></header>{searchOpen && <div className="search-strip"><Search size={17}/><input autoFocus placeholder="Find something lovely…" value={query} onChange={e => { setQuery(e.target.value); if (page !== 'shop') go('shop'); }}/><button onClick={() => { setQuery(''); setSearchOpen(false); }}><X size={17}/></button></div>}</>;
  const Footer = () => <footer className="footer"><div className="footer-main"><div><button className="brand footer-brand" onClick={() => go('home')}><img className="brand-logo" src={`${import.meta.env.BASE_URL}images/logo.webp`} alt="La Rose Gift Box"/><small>G I F T B O X</small></button><p>Gift boxes made to make every occasion feel special.<br/>Wholesale orders · Delivery across Algeria.</p><a className="social" href="https://www.tiktok.com/@larose.gb" target="_blank" rel="noreferrer"><Instagram size={17}/> Follow @larose.gb on TikTok</a></div><div><h4>Explore</h4><button onClick={() => go('shop')}>Shop all gifts</button><button onClick={() => {setCategory('Classic gift boxes');go('shop');}}>Gift boxes</button><button onClick={() => {setCategory('Classic gift boxes');go('shop');}}>Gift boxes</button><button onClick={() => go('about')}>Our story</button></div><div><h4>Need a hand?</h4><a href="https://wa.me/213556598945" target="_blank" rel="noreferrer">WhatsApp: 0556 59 89 45</a><button onClick={() => go('cart')}>Delivery & orders</button><a href="https://www.tiktok.com/@larose.gb" target="_blank" rel="noreferrer">TikTok · @larose.gb</a></div><div className="newsletter"><h4>A note from us</h4><p>New drops, thoughtful ideas and a little inspiration.</p><form onSubmit={e => {e.preventDefault();setNotice('You’re on the list — thank you!');setTimeout(()=>setNotice(''),2500);}}><input type="email" required placeholder="Your email address"/><button aria-label="Subscribe"><ArrowRight size={18}/></button></form></div></div><div className="footer-bottom"><span>© 2026 La Rose Giftbox</span><span>Made with love, always ♡</span><span>Algeria · DA</span></div></footer>;
  const ProductCard = ({p}) => <article className="product-card"><button className="product-image" onClick={() => openProduct(p)}><img src={p.image} alt={p.name}/>{p.tag && <span className="product-tag">{p.tag}</span>}<span className="quick-add" onClick={e => {e.stopPropagation();add(p);}}>Quick add <Plus size={14}/></span></button><div className="product-info"><div><button className="product-name" onClick={() => openProduct(p)}>{p.name}</button><span className="product-category">{p.category}</span></div><strong>{p.oldPrice && <del>{money(p.oldPrice)}</del>} {money(p.price)}</strong></div></article>;
  const ProductGrid = ({items}) => <div className="product-grid">{items.map(p => <ProductCard key={p.id} p={p}/>)}</div>;

  return <><Header/>{page === 'home' && <><main><section className="hero"><div className="hero-copy"><span className="eyebrow"><Sparkles size={14}/> THE ART OF GIVING</span><h1>Make their day<br/><em>a little more</em> lovely.</h1><p>Signature gift boxes and keepsakes, carefully finished with beautiful ribbons and a personal touch.</p><button className="primary-btn" onClick={() => go('shop')}>Explore the collection <ArrowRight size={17}/></button><div className="hero-note"><span>♡</span> Made to make someone smile</div></div><div className="hero-visual"><img src={`${import.meta.env.BASE_URL}images/product-pink-blush.webp`} alt="A beautifully wrapped gift"/><div className="hero-sticker">a gift<br/>from the<br/><i>heart</i> ♡</div></div></section><section className="trust-row"><div><Gift/><span><b>Thoughtfully curated</b><small>Every detail has a story</small></span></div><div><Truck/><span><b>Delivered with care</b><small>A lovely surprise, at their door</small></span></div><div><Heart/><span><b>Made personal</b><small>Add your own little note</small></span></div></section><section className="section collection-section"><div className="section-heading"><div><span className="eyebrow">A LITTLE SOMETHING FOR EVERYONE</span><h2>Find your kind of <em>lovely.</em></h2></div><button className="text-link" onClick={() => go('shop')}>View everything <ArrowUpRight size={17}/></button></div><div className="category-grid"><button className="category-tile" onClick={() => {setCategory('Classic gift boxes');go('shop');}}><img src={`${import.meta.env.BASE_URL}images/product-grey-gold.webp`} alt="Gift boxes"/><span>01 / THE THOUGHTFUL ONE</span><b>Gift boxes <ArrowUpRight size={18}/></b></button><button className="category-tile" onClick={() => {setCategory('Classic gift boxes');go('shop');}}><img src={`${import.meta.env.BASE_URL}images/product-pink-blush.webp`} alt="Flowers"/><span>02 / THE PINK BLUSH COLLECTION</span><b>Pink gift boxes <ArrowUpRight size={18}/></b></button></div></section><section className="section best-section"><div className="section-heading"><div><span className="eyebrow">THE ONES YOU LOVE MOST</span><h2>Little favourites.</h2></div><button className="text-link" onClick={() => go('shop')}>Explore gift boxes <ArrowUpRight size={17}/></button></div><ProductGrid items={products.slice(0,4)}/></section><section className="story-banner"><div className="story-image"><img src={`${import.meta.env.BASE_URL}images/product-vintage-green.webp`} alt="Flowers and thoughtful gifts"/></div><div className="story-copy"><span className="eyebrow">A LITTLE LOVE IN EVERY DETAIL</span><h2>Because the<br/>best gifts say<br/><em>“I thought of you.”</em></h2><p>La Rose is a gift-box workshop offering wholesale gift packaging, with delivery available across Algeria.</p><button className="primary-btn" onClick={() => go('about')}>Get to know us <ArrowRight size={17}/></button></div></section><section className="quote-section"><span>“</span><p>It’s not just a gift. It’s a moment they’ll remember.</p><small>THE LA ROSE PROMISE</small></section></main></>}
  {page === 'shop' && <main className="page-wrap"><div className="page-intro"><span className="eyebrow">A THOUGHTFUL LITTLE SOMETHING</span><h1>Shop the <em>collection.</em></h1><p>Discover our signature gift boxes and transparent Love boxes.</p></div><div className="shop-toolbar"><div className="filter-pills">{['All gifts','Classic gift boxes'].map(c=><button className={category===c?'active':''} onClick={()=>setCategory(c)} key={c}>{c}</button>)}</div><span>{visibleProducts.length} lovely finds</span></div>{visibleProducts.length ? <ProductGrid items={visibleProducts}/> : <div className="empty-state">Nothing found just yet. Try another search.</div>}</main>}
  {page === 'product' && <main className="page-wrap"><button className="back-link" onClick={() => go('shop')}><ChevronLeft size={16}/> Back to the collection</button><div className="product-detail"><div className="detail-image"><img src={selected.image} alt={selected.name}/></div><div className="detail-copy"><span className="eyebrow">{selected.category.toUpperCase()} · LA ROSE EDIT</span><h1>{selected.name}</h1><strong className="detail-price">{selected.oldPrice && <del>{money(selected.oldPrice)}</del>} {money(selected.price)}</strong><p>{selected.description}</p><p className="detail-small">Wholesale orders are welcome. Ask us about available sizes, quantities and delivery.</p><div className="detail-actions"><button className="primary-btn" onClick={() => add(selected)}>Add to bag <ShoppingBag size={17}/></button><button className="round-btn" aria-label="Save favourite"><Heart/></button></div><div className="detail-perks"><span><Gift size={17}/> Gift-ready packaging</span><span><Truck size={17}/> Carefully delivered</span></div></div></div><section className="section"><div className="section-heading"><div><span className="eyebrow">A FEW MORE TO LOVE</span><h2>You might also like.</h2></div></div><ProductGrid items={products.filter(p=>p.id!==selected.id).slice(0,3)}/></section></main>}
  {page === 'about' && <main className="page-wrap"><section className="about-hero"><div><span className="eyebrow">OUR LITTLE STORY</span><h1>Giving is a love <em>language.</em></h1><p>La Rose began with one simple thought: a gift should feel as special as the person receiving it.</p><p>We bring together thoughtful pieces, delicate wrapping and personal touches to turn everyday gestures into memories worth keeping.</p><button className="primary-btn" onClick={()=>go('shop')}>Find a little lovely <ArrowRight size={17}/></button></div><img src={`${import.meta.env.BASE_URL}images/product-pink-blush.webp`} alt="La Rose pink gift box"/></section><section className="quote-section"><span>♡</span><p>Chosen with care. Wrapped with love. Sent to make someone smile.</p><small>THAT’S THE LA ROSE WAY</small></section></main>}
  {page === 'cart' && <main className="page-wrap cart-page"><div className="page-intro compact"><span className="eyebrow">YOUR LITTLE BOX OF JOY</span><h1>Your shopping <em>bag.</em></h1></div>{cart.length===0 ? <div className="empty-state"><div className="empty-icon"><ShoppingBag/></div><h2>Nothing in here just yet.</h2><p>There’s a little lovely waiting to be found.</p><button className="primary-btn" onClick={()=>go('shop')}>Explore gifts <ArrowRight size={17}/></button></div> : <div className="cart-layout"><div className="cart-items">{cart.map(item=><div className="cart-item" key={item.id}><img src={item.image} alt={item.name}/><div className="cart-item-info"><span className="product-category">{item.category}</span><h3>{item.name}</h3><strong>{money(item.price)}</strong><div className="qty-control"><button onClick={()=>changeQty(item.id,-1)} aria-label="Decrease quantity"><Minus size={14}/></button><span>{item.qty}</span><button onClick={()=>changeQty(item.id,1)} aria-label="Increase quantity"><Plus size={14}/></button></div></div><button className="remove-btn" onClick={()=>changeQty(item.id,-item.qty)} aria-label="Remove item"><X size={17}/></button></div>)}</div><aside className="order-summary"><h2>A little summary</h2><div><span>Subtotal</span><b>{money(subtotal)}</b></div><div><span>Delivery</span><span>Confirmed by WhatsApp</span></div><div className="summary-total"><span>Total</span><b>{money(subtotal)}</b></div><button className="primary-btn full-btn" onClick={()=>go('checkout')}>Continue to checkout <ArrowRight size={17}/></button><p><Heart size={14}/> Delivery details are confirmed with you</p></aside></div>}</main>}
  {page === 'checkout' && <main className="page-wrap checkout-page"><button className="back-link" onClick={()=>go('cart')}><ChevronLeft size={16}/> Back to your bag</button>{orderPlaced ? <div className="empty-state success-state"><div className="empty-icon"><Check/></div><h1>Thank you, lovely.</h1><p>Your request is ready. Please contact our team on WhatsApp to confirm wholesale pricing, quantities and delivery.</p><button className="primary-btn" onClick={()=>{setCart([]);setOrderPlaced(false);go('home');}}>Back to La Rose <ArrowRight size={17}/></button></div> : <><div className="page-intro compact"><span className="eyebrow">THE LOVELY PART</span><h1>Make it <em>personal.</em></h1><p>Send your wholesale request directly to our team on WhatsApp.</p></div><div className="checkout-layout"><form className="checkout-form" onSubmit={e=>{e.preventDefault();const d=new FormData(e.currentTarget);const lines=cart.map(i=>`${i.name} x ${i.qty}`).join("\n");const msg=`Hello La Rose! I would like to request a wholesale order.\n${lines}\nName: ${d.get("fullName")}\nPhone: ${d.get("phone")}\nCity: ${d.get("city")}\nAddress: ${d.get("address")}\nGift note: ${d.get("giftMessage")||"None"}`;window.open(`https://wa.me/213556598945?text=${encodeURIComponent(msg)}`,"_blank","noopener,noreferrer");}}><section><h2>01 / Your details</h2><div className="form-grid"><label>Full name<input name="fullName" required placeholder="Your name"/></label><label>Email address<input type="email" required placeholder="you@example.com"/></label><label>Phone number<input name="phone" required type="tel" placeholder="+213"/></label><label>City<input name="city" required placeholder="Your city"/></label><label className="wide">Delivery address<input name="address" required placeholder="Street, building, apartment…"/></label></div></section><section><h2>02 / A little note</h2><label className="wide">Gift message <textarea name="giftMessage" placeholder="Write something from the heart…" rows="4"/></label></section><section><h2>03 / Payment</h2><div className="payment-note"><span>♡</span><p>La Rose sells wholesale. Our team will confirm pricing, quantities and delivery with you on WhatsApp.</p></div></section><button className="primary-btn full-btn" type="submit">Send request on WhatsApp <ArrowRight size={17}/></button></form><aside className="order-summary"><h2>Your lovely picks</h2>{cart.map(i=><div className="checkout-line" key={i.id}><span>{i.name} × {i.qty}</span><b>{money(i.price*i.qty)}</b></div>)}<div className="summary-total"><span>Total</span><b>{money(subtotal)}</b></div></aside></div></>}</main>}
  <Footer/>{notice && <div className="toast"><Check size={17}/>{notice}</div>}</>;
}
export default App;