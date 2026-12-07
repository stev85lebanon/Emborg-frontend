import { useEffect, useState } from 'react';

const MARKETS = ['Singapore', 'Malaysia', 'South Korea', 'Philippines', 'Thailand', 'Other'];
const SEGMENTS = ['Restaurant', 'Bakery', 'QSR', 'Catering', 'Other foodservice'];
const INTERESTS = [['cheese', 'Cheese'], ['cream', 'Cream'], ['milk', 'Milk'], ['butter', 'Butter'], ['yoghurt', 'Yoghurt & sour cream']];
const API_BASE_URL = import.meta.env.PROD ? '' : (import.meta.env.VITE_API_BASE_URL || '').replace(/\/+$/, '');

async function api(path, options = {}) {
  const { headers = {}, ...requestOptions } = options;
  const response = await fetch(`${API_BASE_URL}/api${path}`, {
    credentials: 'include',
    headers: { 'Content-Type': 'application/json', ...headers },
    ...requestOptions,
  });
  const data = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(data.error || 'Something went wrong. Please try again.');
  return data;
}

function readCart() {
  try {
    const value = JSON.parse(localStorage.getItem('emborg-prototype-cart') || '[]');
    return Array.isArray(value) ? value.filter((item) => typeof item.productId === 'string' && Number.isInteger(item.quantity) && item.quantity >= 1 && item.quantity <= 99) : [];
  } catch { return []; }
}

function Brand() {
  return <a className="brand" href="/" aria-label="Emborg Professional home"><img src="/images/logo.png" alt="Emborg Professional" /></a>;
}

function Header({ customer, onLogout, cartCount }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [productsOpen, setProductsOpen] = useState(false);
  const [search, setSearch] = useState('');
  const pathname = window.location.pathname;
  const currentCategory = new URLSearchParams(window.location.search).get('category');
  const productsActive = pathname === '/products' || pathname.startsWith('/products/');
  const isCurrent = (route) => pathname === route || (route === '/dashboard' && pathname === '/profile');
  function submitSearch(event) {
    event.preventDefault();
    window.location.href = `/products?q=${encodeURIComponent(search)}`;
  }
  return (
    <header className="topbar">
      <div className="topbar-utility"><a className="topbar-utility-link" href="https://www.emborg.com/" target="_blank" rel="noreferrer"><svg aria-hidden="true" viewBox="0 0 32 32"><circle cx="16" cy="16" r="13"/><ellipse cx="16" cy="16" rx="6" ry="13"/><path d="M3 16h26M6 9h20M6 23h20"/></svg><span>Visit Emborg.com</span></a></div>
      <div className="topbar-main">
        <Brand />
        <button className="menu-toggle" aria-expanded={menuOpen} aria-controls="main-navigation" onClick={() => setMenuOpen((open) => !open)}>
          <span className="sr-only">{menuOpen ? 'Close' : 'Open'} navigation</span><span aria-hidden="true">☰</span>
        </button>
        <nav id="main-navigation" className={`nav ${menuOpen ? 'nav-open' : ''}`} aria-label="Main navigation">
        <div className="nav-dropdown" onMouseEnter={() => setProductsOpen(true)} onMouseLeave={() => setProductsOpen(false)}><button className={`nav-products-button ${productsActive ? 'is-current' : ''}`} aria-current={productsActive ? 'page' : undefined} aria-expanded={productsOpen} onClick={() => setProductsOpen((open) => !open)}>Products <span aria-hidden="true">⌄</span></button><div className={`nav-category-menu ${productsOpen ? 'is-open' : ''}`}><strong>Browse by category</strong><a href="/products" aria-current={productsActive && !currentCategory ? 'page' : undefined} onClick={() => { setProductsOpen(false); setMenuOpen(false); }}>All products</a>{[['cheese','Cheese'],['cream','Cream'],['butter','Butter'],['milk','Milk'],['yoghurt','Yoghurt & Sour Cream']].map(([key,label]) => <a key={key} href={`/products?category=${key}`} aria-current={currentCategory === key ? 'page' : undefined} onClick={() => { setProductsOpen(false); setMenuOpen(false); }}>{label}</a>)}</div></div>
        <a href="/solutions" aria-current={isCurrent('/solutions') ? 'page' : undefined}>Foodservice Solutions</a><a href="/team" aria-current={isCurrent('/team') ? 'page' : undefined}>Meet The Team</a><a href="/about" aria-current={isCurrent('/about') ? 'page' : undefined}>About Us</a><a className="nav-contact" href="/contact" aria-current={isCurrent('/contact') ? 'page' : undefined}>Contact Us</a><a className="nav-cart" href="/cart" aria-current={isCurrent('/cart') ? 'page' : undefined}>Cart <span aria-live="polite">({cartCount})</span></a>
        <form className="header-search" onSubmit={submitSearch}><button type="submit" aria-label="Search products">⌕</button><input aria-label="Search Emborg products" placeholder="Search" value={search} onChange={(event) => setSearch(event.target.value)} /></form>
        {customer ? <a className="nav-account" href="/dashboard" aria-current={isCurrent('/dashboard') ? 'page' : undefined}>My dashboard</a> : <a className="nav-account" href="/login" aria-current={isCurrent('/login') ? 'page' : undefined}>Sign in</a>}
        {customer && <button className="nav-logout" onClick={onLogout}>Sign out</button>}
        </nav>
      </div>
    </header>
  );
}

function Footer() {
  return <footer className="footer"><Brand /><div className="footer-links"><a href="/products">Products</a><a href="/about">About us</a><a href="/contact">Contact us</a></div><p>UX prototype · Synthetic customer and order data</p></footer>;
}

function PageShell({ children }) { return <main className="page-shell">{children}</main>; }

const PRODUCT_IMAGE_BY_SLUG = {
  'cheddar-slices': '/images/products/cheddar%20slice.png',
  'burger-slices': '/images/products/burger%20slices.png',
  'danish-havarti-block': '/images/products/danish%20havarti%20block%202.25kg.png',
  'pizza-topping-block': '/images/products/pizza%20topping%20block%20.png',
  'chefs-selection-pastry-sheets': '/images/products/chef%27s%20selection%20butter%20pastry%20sheets.png',
  'cooking-cream-20': '/images/products/cooking%20cream%2020%25.png',
  'full-cream-milk-3-5': '/images/products/full%20cream%20milk%203,5%25.png',
  'whipping-cream-35-7': '/images/products/whipping%20cream%2035.7%25.png',
  'cook-and-whip-28': '/images/products/cook%20%26%20whip%2028%25.png',
  'whipped-cream-spray-29': '/images/products/whipped%20cream%20spray%2029%25.png',
  'unsalted-butter': '/images/products/unsalted%20butter.png',
  'unsalted-butter-portions': '/images/products/unsalted%20butter%20portion.png',
};

function ProductArtwork({ product, large = false }) {
  const image = PRODUCT_IMAGE_BY_SLUG[product.slug] || product.image;
  if (image) return <div className={`product-art ${large ? 'product-art-large' : ''}`}><img src={image} alt={`Full package image of ${product.name}`} /></div>;
  return <div className={`product-art product-placeholder ${large ? 'product-art-large' : ''}`} style={{ '--accent': product.accent || '#70258b' }} aria-hidden="true"><span className="placeholder-mark">{product.categoryKey?.slice(0, 1).toUpperCase() || 'E'}</span><span className="placeholder-label">EMBORG<br /><small>PROFESSIONAL</small></span></div>;
}

function FavoriteButton({ product, isFavorite, customer, onToggle }) {
  if (!customer) return <a className="favorite-button" href="/login" aria-label={`Sign in to save ${product.name} to favorites`}>♡ <span>Sign in to save</span></a>;
  return <button className={`favorite-button ${isFavorite ? 'is-favorite' : ''}`} onClick={() => onToggle(product)} aria-pressed={isFavorite} aria-label={`${isFavorite ? 'Remove' : 'Add'} ${product.name} ${isFavorite ? 'from' : 'to'} favorites`}>
    {isFavorite ? '♥' : '♡'} <span>{isFavorite ? 'Saved' : 'Save product'}</span>
  </button>;
}

function ProductCard({ product, customer, isFavorite, onToggle, onAddToCart }) {
  return <article className="product-card">
    <a className="product-card-main" href={`/products/${product.slug}`}>
      <ProductArtwork product={product} />
      <div className="product-card-copy"><p className="card-category">{product.category}</p><h3>{product.name}</h3><p className="product-pack">{product.packSize}</p><p className="card-summary">{product.summary}</p><span className="text-link">View product details <span aria-hidden="true">→</span></span></div>
    </a>
    <div className="product-card-actions"><FavoriteButton product={product} customer={customer} isFavorite={isFavorite} onToggle={onToggle} /><button className="product-order-button" onClick={() => onAddToCart(product)}>+ Add to order</button></div>
  </article>;
}

function PersonalizationPrompt() {
  return <section className="personalization-prompt"><div><p className="eyebrow">A more relevant visit</p><h2>Make this space yours</h2><p>Choose your market, foodservice segment, and product interests to shape your dashboard.</p></div><a className="button button-light" href="/register">Create a professional profile</a></section>;
}

function HomePage({ products, loading, productsError, customer, favoriteIds, onToggleFavorite, onAddToCart }) {
  const [category, setCategory] = useState('all');
  const [query, setQuery] = useState('');
  const categories = [['all', 'All products'], ['cheese', 'Cheese'], ['cream', 'Cream'], ['butter', 'Butter'], ['milk', 'Milk'], ['yoghurt', 'Yoghurt & Sour Cream']];
  const visibleProducts = products.filter((product) => {
    const matchesCategory = category === 'all' || product.categoryKey === category;
    const matchesQuery = `${product.name} ${product.category} ${product.summary}`.toLowerCase().includes(query.toLowerCase());
    return matchesCategory && matchesQuery;
  });
  return <>
    <section className="home-hero" aria-label="Emborg Professional dairy solutions"><img src="/images/home-hero.png" alt="Tailored dairy solutions for every need. See products." /><a className="home-hero-cta" href="/products"><span className="sr-only">See products</span></a><div className="home-hero-mobile-copy"><p>Emborg Professional</p><h1>Tailored dairy solutions for every need</h1><a className="button button-light" href="/products">See products</a></div></section>
    {customer && <section className="welcome-strip"><div><span className="welcome-icon">E</span><span>Welcome back, <strong>{customer.name.split(' ')[0]}</strong>. Your dashboard is ready.</span></div><a href="/dashboard">Open dashboard →</a></section>}
    <section className="catalog-section" id="products"><div className="section-heading"><div><p className="eyebrow">Professional range</p><h2>Explore our dairy products</h2><p>Browse the catalog and open a product to see its details.</p></div><label className="search-field"><span aria-hidden="true">⌕</span><span className="sr-only">Search products</span><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search products" /></label></div>
      <div className="category-tabs" aria-label="Filter product categories">{categories.map(([key, label]) => <button key={key} className={category === key ? 'active' : ''} aria-pressed={category === key} onClick={() => setCategory(key)}>{label}</button>)}</div>
      {loading ? <p className="muted">Loading the product catalog…</p> : products.length === 0 ? <div className="empty-state"><h3>Product catalog unavailable</h3><p>{productsError || 'Start the local API and seed its sample catalog to view products.'}</p></div> : visibleProducts.length ? <div className="product-grid">{visibleProducts.map((product) => <ProductCard key={product.id} product={product} customer={customer} isFavorite={favoriteIds.includes(product.id)} onToggle={onToggleFavorite} onAddToCart={onAddToCart} />)}</div> : <div className="empty-state"><h3>{category !== 'all' && !products.some((product) => product.categoryKey === category) ? 'No sample products in this category yet' : 'No products found'}</h3><p>{category !== 'all' && !products.some((product) => product.categoryKey === category) ? 'This category is shown in the navigation, but no matching product images were included in the supplied set.' : 'Try a different search or choose another category.'}</p></div>}
    </section>
    {!customer && <PersonalizationPrompt />}
    <section className="contact-band"><div><p className="eyebrow">Need a local contact?</p><h2>Let’s find the right solution for your needs.</h2></div><a href="/contact" className="button button-primary">Contact Emborg</a></section>
  </>;
}

function ProductsPage({ products, loading, productsError, customer, favoriteIds, onToggleFavorite, onAddToCart }) {
  const params = new URLSearchParams(window.location.search);
  const [category, setCategory] = useState(params.get('category') || 'all');
  const [query, setQuery] = useState(params.get('q') || '');
  const categories = [['all', 'All products'], ['cheese', 'Cheese'], ['cream', 'Cream'], ['butter', 'Butter'], ['milk', 'Milk'], ['yoghurt', 'Yoghurt & Sour Cream']];
  const visibleProducts = products.filter((product) => {
    const matchesCategory = category === 'all' || product.categoryKey === category;
    const matchesQuery = `${product.name} ${product.category} ${product.summary}`.toLowerCase().includes(query.toLowerCase());
    return matchesCategory && matchesQuery;
  });
  return <>
    <section className="products-hero"><div className="products-hero-copy"><p className="eyebrow">Emborg Professional · Product range</p><h1>Find the right products for your kitchen</h1><p>Browse dairy products by category, explore their professional applications, and save the products you want to revisit.</p><a className="button button-light" href="#product-catalog">Browse the range</a></div></section>
    <section className="catalog-section products-catalog" id="product-catalog"><div className="section-heading"><div><p className="eyebrow">Browse the range</p><h2>Products for foodservice</h2><p>Choose a category or search by product name.</p></div><label className="search-field"><span aria-hidden="true">⌕</span><span className="sr-only">Search products</span><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search products" /></label></div>
      <div className="category-tabs" aria-label="Filter product categories">{categories.map(([key, label]) => <button key={key} className={category === key ? 'active' : ''} aria-pressed={category === key} onClick={() => setCategory(key)}>{label}</button>)}</div>
      {loading ? <p className="muted">Loading the product catalog…</p> : products.length === 0 ? <div className="empty-state"><h3>Product catalog unavailable</h3><p>{productsError || 'Start the local API and seed its sample catalog to view products.'}</p></div> : visibleProducts.length ? <div className="product-grid">{visibleProducts.map((product) => <ProductCard key={product.id} product={product} customer={customer} isFavorite={favoriteIds.includes(product.id)} onToggle={onToggleFavorite} onAddToCart={onAddToCart} />)}</div> : <div className="empty-state"><h3>No products found</h3><p>Try a different search or choose another category.</p></div>}
    </section>
  </>;
}

function ProductPage({ slug, products, customer, favoriteIds, onToggleFavorite, onAddToCart }) {
  const product = products.find((item) => item.slug === slug);
  if (!product) return <div className="empty-state"><h1>Product not found</h1><a href="/products" className="text-link">Return to products</a></div>;
  return <><div className="breadcrumbs"><a href="/">Home</a><span>›</span><a href="/products">Products</a><span>›</span><span>{product.category}</span><span>›</span><strong>{product.name}</strong></div>
    <section className="detail-layout"><ProductArtwork product={product} large /><div className="detail-copy"><p className="eyebrow">{product.category}</p><h1>{product.name}</h1><p className="detail-pack">{product.packSize}</p>
      <ul className="benefit-list">{product.benefits.map((benefit) => <li key={benefit}><span>✓</span>{benefit}</li>)}</ul><p className="detail-summary">{product.summary}</p>
      <section className="availability-card"><h2>Regional product information</h2><p>Product range and availability can vary by market. Contact a local Emborg representative to confirm details for your country.</p><span className="demo-note">This prototype does not check live stock or delivery.</span></section>
      <div className="detail-actions"><FavoriteButton product={product} customer={customer} isFavorite={favoriteIds.includes(product.id)} onToggle={onToggleFavorite} /><button className="button button-primary" onClick={() => onAddToCart(product)}>Add to order</button><a className="button button-outline" href="/contact">Enquire</a></div>
      <div className="applications"><h2>Applications</h2><div>{product.applications.map((application) => <span key={application}>{application}</span>)}</div></div>
    </div></section></>;
}

function AuthCard({ mode, onAuth }) {
  const isRegister = mode === 'register';
  const [form, setForm] = useState({ name: '', email: '', password: '', company: '', role: '', market: '', segment: '', interests: ['cheese'] });
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  function update(key, value) { setForm((current) => ({ ...current, [key]: value })); }
  function toggleInterest(value) { setForm((current) => ({ ...current, interests: current.interests.includes(value) ? current.interests.filter((item) => item !== value) : [...current.interests, value] })); }
  async function submit(event) {
    event.preventDefault(); setError(''); setBusy(true);
    try {
      const data = await api(isRegister ? '/auth/register' : '/auth/login', { method: 'POST', body: JSON.stringify(isRegister ? form : { email: form.email, password: form.password }) });
      onAuth(data.customer);
      const requestedReturn = new URLSearchParams(window.location.search).get('return');
      window.location.href = requestedReturn?.startsWith('/') && !requestedReturn.startsWith('//') ? requestedReturn : '/dashboard';
    } catch (requestError) { setError(requestError.message); }
    finally { setBusy(false); }
  }
  return <section className="auth-layout"><div className="auth-intro"><p className="eyebrow">Emborg Professional</p><h1>{isRegister ? 'Create your professional profile' : 'Welcome back'}</h1><p>{isRegister ? 'Choose the details that help us make your product experience more relevant.' : 'Sign in to see your profile, saved products, and sample order history.'}</p><div className="auth-visual"><span className="auth-initial">E</span><span>Professional dairy solutions<br />since 1947</span></div></div>
    <form className="form-card" onSubmit={submit}>
      {error && <div className="form-error" role="alert">{error}</div>}
      {isRegister && <><div className="form-row"><label>Full name<input required minLength="2" maxLength="100" autoComplete="name" value={form.name} onChange={(event) => update('name', event.target.value)} /></label><label>Company<input maxLength="120" autoComplete="organization" value={form.company} onChange={(event) => update('company', event.target.value)} /></label></div>
        <div className="form-row"><label>Your role<input maxLength="80" autoComplete="organization-title" value={form.role} onChange={(event) => update('role', event.target.value)} placeholder="e.g. Purchaser, chef" /></label><label>Market<select required value={form.market} onChange={(event) => update('market', event.target.value)}><option value="">Choose market</option>{MARKETS.map((market) => <option key={market}>{market}</option>)}</select></label></div>
        <label>Foodservice segment<select required value={form.segment} onChange={(event) => update('segment', event.target.value)}><option value="">Choose a segment</option>{SEGMENTS.map((segment) => <option key={segment}>{segment}</option>)}</select></label>
        <fieldset className="interest-fieldset"><legend>Product interests</legend><p>Choose what you work with. You can change this later.</p><div className="interest-options">{INTERESTS.map(([key, label]) => <label className="check-option" key={key}><input type="checkbox" checked={form.interests.includes(key)} onChange={() => toggleInterest(key)} />{label}</label>)}</div></fieldset>
      </>}
      <label>Business email<input type="email" required autoComplete="email" value={form.email} onChange={(event) => update('email', event.target.value)} /></label>
      <label>Password<input type="password" required minLength="8" maxLength="128" autoComplete={isRegister ? 'new-password' : 'current-password'} value={form.password} onChange={(event) => update('password', event.target.value)} /><span className="field-help">{isRegister ? 'Use at least 8 characters.' : 'Use the password for your prototype account.'}</span></label>
      <button className="button button-primary button-wide" type="submit" disabled={busy}>{busy ? 'Please wait…' : isRegister ? 'Create profile' : 'Sign in'}</button>
      <p className="form-switch">{isRegister ? 'Already have an account?' : 'New to Emborg Professional?'} <a href={`${isRegister ? '/login' : '/register'}${new URLSearchParams(window.location.search).get('return') ? `?return=${encodeURIComponent(new URLSearchParams(window.location.search).get('return'))}` : ''}`}>{isRegister ? 'Sign in' : 'Create a profile'}</a></p>
      <p className="demo-note">Prototype only. Do not enter real business or customer data.</p>
    </form></section>;
}

function ProductRow({ product, onToggle }) {
  return <div className="mini-product"><a href={`/products/${product.slug}`}><ProductArtwork product={product} /><span><strong>{product.name}</strong><small>{product.packSize} · {product.category}</small></span></a><button className="icon-button" aria-label={`Remove ${product.name} from favorites`} onClick={() => onToggle(product)}>♥</button></div>;
}

function OrderCard({ order }) {
  const date = new Date(order.orderDate).toLocaleDateString(undefined, { day: 'numeric', month: 'short', year: 'numeric' });
  return <article className="order-card"><div className="order-top"><div><span className="sample-tag">SAMPLE</span><strong>{order.orderNumber}</strong></div><span className={`order-status status-${order.status.toLowerCase().replaceAll(' ', '-')}`}>{order.status}</span></div><p className="order-date">{date} · Synthetic order record</p><ul>{order.items.map((item, index) => <li key={`${item.name}-${index}`}>{item.quantity} × {item.name} <span>{item.packSize}</span></li>)}</ul></article>;
}

function CartPage({ cart, products, customer, onSetQuantity, onRemove, onPlaceOrder }) {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const cartProducts = cart.map((item) => ({ ...item, product: products.find((product) => product.id === item.productId) })).filter((item) => item.product);
  const totalItems = cartProducts.reduce((total, item) => total + item.quantity, 0);
  async function submitOrder() {
    setError(''); setBusy(true);
    try { await onPlaceOrder(); }
    catch (requestError) { setError(requestError.message); }
    finally { setBusy(false); }
  }
  if (!cartProducts.length) return <section className="cart-page"><p className="eyebrow">Your order</p><h1>There are no products in your cart yet</h1><p>Add products from the catalog and they’ll appear here.</p><a href="/products" className="button button-primary">Browse products</a></section>;
  return <section className="cart-page"><div className="cart-heading"><div><p className="eyebrow">Your order</p><h1>Review your products</h1><p>{totalItems} {totalItems === 1 ? 'item' : 'items'} · quantities can be changed before placing the sample order</p></div><a href="/products" className="button button-outline">Continue browsing</a></div>
    <div className="cart-layout"><div className="cart-items">{cartProducts.map(({ product, quantity }) => <article className="cart-item" key={product.id}><a className="cart-item-art" href={`/products/${product.slug}`}><ProductArtwork product={product} /></a><div className="cart-item-info"><p className="card-category">{product.category}</p><a href={`/products/${product.slug}`}><h2>{product.name}</h2></a><p>{product.packSize}</p><button className="cart-remove" onClick={() => onRemove(product.id)}>Remove</button></div><div className="quantity-control" aria-label={`Quantity for ${product.name}`}><button aria-label={`Decrease ${product.name} quantity`} disabled={quantity <= 1} onClick={() => onSetQuantity(product.id, quantity - 1)}>−</button><span>{quantity}</span><button aria-label={`Increase ${product.name} quantity`} disabled={quantity >= 99} onClick={() => onSetQuantity(product.id, quantity + 1)}>+</button></div></article>)}</div>
      <aside className="sample-checkout"><p className="eyebrow">Prototype checkout</p><h2>Sample order</h2><p>Your item list will be saved to this profile’s order history.</p>{error && <div className="form-error" role="alert">{error}</div>}
        {customer ? <button className="button button-primary button-wide" disabled={busy} onClick={submitOrder}>{busy ? 'Saving sample order…' : 'Place sample order'}</button> : <a className="button button-primary button-wide" href="/login?return=%2Fcart">Sign in to save order</a>}
        <p className="demo-note">Demo only: no payment, live stock check, delivery, or order sent to Emborg.</p>
      </aside></div>
  </section>;
}

function DashboardPage({ customer, favoriteIds, onToggleFavorite, onAddToCart }) {
  const [data, setData] = useState(null);
  const [error, setError] = useState('');
  useEffect(() => { api('/dashboard').then(setData).catch((requestError) => setError(requestError.message)); }, []);
  if (error) return <div className="empty-state"><h1>Dashboard unavailable</h1><p>{error}</p><a className="button button-primary" href="/login">Sign in</a></div>;
  if (!data) return <p className="muted">Loading your dashboard…</p>;
  const orderPlaced = new URLSearchParams(window.location.search).get('order') === 'placed';
  return <>{orderPlaced && <div className="form-success order-success" role="status">Your sample order was saved to your order history. It was not sent to Emborg.</div>}<section className="dashboard-hero"><div><p className="eyebrow">Your professional space</p><h1>Welcome back, {customer?.name.split(' ')[0] || data.customer.name.split(' ')[0]}</h1><p>Your dashboard brings together products and account information relevant to your profile.</p></div><a className="button button-light" href="/profile">Edit profile & preferences</a></section>
    <div className="personalization-explainer"><span className="sparkle">✦</span><div><strong>Why this content?</strong><p>{data.personalizationReason} Change your preferences any time.</p></div><a href="/profile">Manage personalization</a></div>
    <div className="dashboard-grid"><section className="dashboard-section recommendations"><div className="section-title"><div><p className="eyebrow">Selected for you</p><h2>Recommended products</h2></div><a href="/products">Browse all</a></div><div className="recommendation-grid">{data.recommendations.map((product) => <ProductCard key={product.id} product={product} customer={customer} isFavorite={favoriteIds.includes(product.id)} onToggle={onToggleFavorite} onAddToCart={onAddToCart} />)}</div></section>
      <section className="dashboard-section favorites"><div className="section-title"><div><p className="eyebrow">Your shortlist</p><h2>Favorite products</h2></div><span className="count-pill">{data.favorites.length}</span></div>{data.favorites.length ? <div className="mini-list">{data.favorites.map((product) => <ProductRow key={product.id} product={product} onToggle={onToggleFavorite} />)}</div> : <div className="empty-inline"><p>No saved products yet.</p><a href="/products">Explore the product range</a></div>}</section>
      <section className="dashboard-section orders"><div className="section-title"><div><p className="eyebrow">Demo account</p><h2>Order history</h2></div><span className="sample-tag">SAMPLE DATA</span></div><div className="order-disclaimer">All entries are synthetic demo records. Sample orders placed here are not sent to Emborg.</div>{data.orders.length ? <div className="orders-list">{data.orders.map((order) => <OrderCard order={order} key={order.id} />)}</div> : <div className="empty-inline"><p>No sample orders found for this profile.</p></div>}</section>
    </div></>;
}

function ProfilePage({ customer, onCustomerUpdated }) {
  const [form, setForm] = useState(null); const [error, setError] = useState(''); const [saved, setSaved] = useState(false); const [busy, setBusy] = useState(false);
  useEffect(() => { api('/profile').then(({ customer: profile }) => setForm(profile)).catch((requestError) => setError(requestError.message)); }, []);
  function set(key, value) { setForm((current) => ({ ...current, [key]: value })); setSaved(false); }
  function toggleInterest(value) { set('interests', form.interests.includes(value) ? form.interests.filter((item) => item !== value) : [...form.interests, value]); }
  async function submit(event) { event.preventDefault(); setError(''); setSaved(false); setBusy(true); try { const result = await api('/profile', { method: 'PATCH', body: JSON.stringify(form) }); setForm(result.customer); onCustomerUpdated(result.customer); setSaved(true); } catch (requestError) { setError(requestError.message); } finally { setBusy(false); } }
  if (!customer) return <div className="empty-state"><h1>Sign in to view your profile</h1><a href="/login" className="button button-primary">Sign in</a></div>;
  if (!form) return <p className="muted">Loading your profile…</p>;
  return <section className="profile-layout"><div className="profile-intro"><p className="eyebrow">Your account</p><h1>Profile & preferences</h1><p>Update your business details and choose what makes the product experience more relevant to you.</p><div className="profile-summary"><span className="profile-avatar">{customer.name.slice(0, 1).toUpperCase()}</span><div><strong>{customer.name}</strong><small>{customer.email}</small><small>Member profile · prototype</small></div></div></div>
    <form className="form-card profile-form" onSubmit={submit}>{error && <div className="form-error" role="alert">{error}</div>}{saved && <div className="form-success" role="status">Your profile preferences have been saved.</div>}
      <h2>Business profile</h2><div className="form-row"><label>Full name<input required minLength="2" maxLength="100" autoComplete="name" value={form.name} onChange={(event) => set('name', event.target.value)} /></label><label>Company<input maxLength="120" autoComplete="organization" value={form.company || ''} onChange={(event) => set('company', event.target.value)} /></label></div>
      <div className="form-row"><label>Your role<input maxLength="80" value={form.role || ''} onChange={(event) => set('role', event.target.value)} /></label><label>Market<select required value={form.market} onChange={(event) => set('market', event.target.value)}>{MARKETS.map((market) => <option key={market}>{market}</option>)}</select></label></div>
      <label>Foodservice segment<select required value={form.segment} onChange={(event) => set('segment', event.target.value)}>{SEGMENTS.map((segment) => <option key={segment}>{segment}</option>)}</select></label>
      <fieldset className="interest-fieldset"><legend>Product interests</legend><p>Your selections shape recommendations. They do not affect inventory or pricing.</p><div className="interest-options">{INTERESTS.map(([key, label]) => <label className="check-option" key={key}><input type="checkbox" checked={(form.interests || []).includes(key)} onChange={() => toggleInterest(key)} />{label}</label>)}</div></fieldset>
      <div className="form-actions"><a className="button button-outline" href="/dashboard">Cancel</a><button className="button button-primary" type="submit" disabled={busy}>{busy ? 'Saving…' : 'Save preferences'}</button></div>
    </form></section>;
}

function StaticPage({ title, text }) { return <section className="static-page"><p className="eyebrow">Emborg Professional</p><h1>{title}</h1><p>{text}</p><a href="/" className="text-link">Return to products →</a></section>; }

export default function App() {
  const path = window.location.pathname;
  const [customer, setCustomer] = useState(null); const [authReady, setAuthReady] = useState(false); const [products, setProducts] = useState([]); const [productsError, setProductsError] = useState(''); const [productsReady, setProductsReady] = useState(false); const [favoriteIds, setFavoriteIds] = useState([]);
  const [cart, setCart] = useState(readCart);
  const [cartNotice, setCartNotice] = useState('');
  const cartCount = cart.reduce((total, item) => total + item.quantity, 0);
  const isProductPage = path.startsWith('/products/') && path !== '/products/';
  const slug = isProductPage ? path.split('/').filter(Boolean).at(-1) : '';
  useEffect(() => {
    api('/auth/me').then(({ customer: current }) => { setCustomer(current); setFavoriteIds(current?.favoriteProductIds || []); }).catch(() => {}).finally(() => setAuthReady(true));
    api('/products').then((items) => { if (!Array.isArray(items)) throw new Error('The API did not return a product list.'); setProducts(items); }).catch((error) => setProductsError(error.message)).finally(() => setProductsReady(true));
  }, []);
  useEffect(() => { localStorage.setItem('emborg-prototype-cart', JSON.stringify(cart)); }, [cart]);
  async function logout() { try { await api('/auth/logout', { method: 'POST' }); } finally { setCustomer(null); setFavoriteIds([]); window.location.href = '/'; } }
  async function toggleFavorite(product) {
    if (!customer) { window.location.href = '/login'; return; }
    try { const { favoriteProductIds: nextIds } = await api(`/favorites/${product.id}`, { method: 'PUT' }); setFavoriteIds(nextIds); }
    catch (error) { window.alert(error.message); }
  }
  function addToCart(product) {
    setCart((current) => {
      const existing = current.find((item) => item.productId === product.id);
      if (existing) return current.map((item) => item.productId === product.id ? { ...item, quantity: Math.min(99, item.quantity + 1) } : item);
      return [...current, { productId: product.id, quantity: 1 }];
    });
    setCartNotice(`${product.name} added to your order.`);
  }
  function setCartQuantity(productId, quantity) {
    setCart((current) => current.map((item) => item.productId === productId ? { ...item, quantity: Math.max(1, Math.min(99, quantity)) } : item));
  }
  function removeFromCart(productId) { setCart((current) => current.filter((item) => item.productId !== productId)); }
  async function placeSampleOrder() {
    if (!customer) { window.location.href = '/login?return=%2Fcart'; return; }
    await api('/orders/sample', { method: 'POST', body: JSON.stringify({ items: cart }) });
    setCart([]);
    window.location.href = '/dashboard?order=placed';
  }
  function renderPage() {
    if (!authReady) return <div className="loading-state" role="status">Loading your Emborg experience…</div>;
    if (path === '/login') return <AuthCard mode="login" onAuth={setCustomer} />;
    if (path === '/register') return <AuthCard mode="register" onAuth={setCustomer} />;
    if (path === '/dashboard') return customer ? <DashboardPage customer={customer} favoriteIds={favoriteIds} onToggleFavorite={toggleFavorite} onAddToCart={addToCart} /> : <div className="empty-state"><h1>Sign in to see your dashboard</h1><p>Your favorites and sample order history are available after sign-in.</p><a className="button button-primary" href="/login">Sign in</a><a className="text-link" href="/register">Create a profile</a></div>;
    if (path === '/profile') return customer ? <ProfilePage customer={customer} onCustomerUpdated={(updated) => { setCustomer(updated); setFavoriteIds(updated.favoriteProductIds); }} /> : <div className="empty-state"><h1>Sign in to manage your profile</h1><a className="button button-primary" href="/login">Sign in</a></div>;
    if (path === '/cart') return productsReady ? <CartPage cart={cart} products={products} customer={customer} onSetQuantity={setCartQuantity} onRemove={removeFromCart} onPlaceOrder={placeSampleOrder} /> : <div className="loading-state" role="status">Loading your cart…</div>;
    if (path === '/products') return <ProductsPage products={products} loading={!productsReady} productsError={productsError} customer={customer} favoriteIds={favoriteIds} onToggleFavorite={toggleFavorite} onAddToCart={addToCart} />;
    if (isProductPage) return productsReady ? <ProductPage slug={slug} products={products} customer={customer} favoriteIds={favoriteIds} onToggleFavorite={toggleFavorite} onAddToCart={addToCart} /> : <div className="loading-state" role="status">Loading product details…</div>;
    if (path === '/contact') return <StaticPage title="Let’s get in touch" text="For product questions or local market details, contact your Emborg Professional representative. This prototype does not submit enquiries." />;
    if (path === '/solutions') return <StaticPage title="Solutions for professional kitchens" text="Explore product ideas for professional foodservice. The solution pages in this prototype are illustrative." />;
    if (path === '/team') return <StaticPage title="Meet the team" text="Contact your local representative for support with Emborg Professional products." />;
    if (path === '/about') return <StaticPage title="About Emborg Professional" text="A prototype experience inspired by the public Emborg Professional website." />;
    return <HomePage products={products} loading={!productsReady} productsError={productsError} customer={customer} favoriteIds={favoriteIds} onToggleFavorite={toggleFavorite} onAddToCart={addToCart} />;
  }
  return <div className="app"><Header customer={customer} onLogout={logout} cartCount={cartCount} />{cartNotice && <div className="cart-toast" role="status"><span>{cartNotice}</span><a href="/cart">View cart</a><button aria-label="Dismiss message" onClick={() => setCartNotice('')}>×</button></div>}<PageShell>{renderPage()}</PageShell><Footer /></div>;
}
