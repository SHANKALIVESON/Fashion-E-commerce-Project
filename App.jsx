const PRODUCTS = [
  { id: 1, name: 'Classic White Tee',      price: 25,  category: 'Tops',        tag: 'Bestseller', image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600&q=80&fit=crop' },
  { id: 2, name: 'Striped Linen Shirt',    price: 45,  category: 'Tops',        tag: 'New',        image: 'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=600&q=80&fit=crop' },
  { id: 3, name: 'Vintage Denim Jacket',   price: 85,  category: 'Outerwear',   tag: null,         image: 'https://images.unsplash.com/photo-1551537482-f2075a1d41f2?w=600&q=80&fit=crop' },
  { id: 4, name: 'Cargo Trousers',         price: 60,  category: 'Bottoms',     tag: 'New',        image: 'https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=600&q=80&fit=crop' },
  { id: 5, name: 'High-Top Sneakers',      price: 120, category: 'Footwear',    tag: 'Hot',        image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&q=80&fit=crop' },
  { id: 6, name: 'Leather Ankle Boots',    price: 150, category: 'Footwear',    tag: null,         image: 'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=600&q=80&fit=crop' },
  { id: 7, name: 'Silk Summer Dress',      price: 75,  category: 'Dresses',     tag: 'Bestseller', image: 'https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?w=600&q=80&fit=crop' },
  { id: 8, name: 'Mini Floral Dress',      price: 65,  category: 'Dresses',     tag: 'New',        image: 'https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?w=600&q=80&fit=crop' },
  { id: 9, name: 'Ribbed Knit Beanie',     price: 20,  category: 'Accessories', tag: null,         image: 'https://images.unsplash.com/photo-1576871337632-b9aef4c17ab9?w=600&q=80&fit=crop' },
];

const CATEGORIES = ['All', 'Tops', 'Dresses', 'Outerwear', 'Bottoms', 'Footwear', 'Accessories'];

function App() {
  const [cart, setCart]           = React.useState([]);
  const [ckCart, setCkCart]       = React.useState([]);
  const [activeCat, setActiveCat] = React.useState('All');
  const [cartOpen, setCartOpen]   = React.useState(false);
  const [step, setStep]           = React.useState(0); // 0=none 1=review 2=shipping 3=payment 4=confirm
  const [orderRef]                = React.useState(() => `SHK-${Math.floor(100000 + Math.random() * 900000)}`);
  const [ship, setShip]           = React.useState({ fn:'', ln:'', email:'', addr:'', city:'', zip:'', country:'' });
  const [pay, setPay]             = React.useState({ name:'', card:'', exp:'', cvv:'' });

  const products  = activeCat === 'All' ? PRODUCTS : PRODUCTS.filter(p => p.category === activeCat);
  const cartCount = cart.reduce((a, i) => a + i.quantity, 0);
  const cartTotal = cart.reduce((a, i) => a + i.price * i.quantity, 0);
  const ckTotal   = ckCart.reduce((a, i) => a + i.price * i.quantity, 0);

  const addToCart = p => setCart(prev => {
    const ex = prev.find(i => i.id === p.id);
    return ex ? prev.map(i => i.id === p.id ? { ...i, quantity: i.quantity + 1 } : i)
               : [...prev, { ...p, quantity: 1 }];
  });
  const removeFromCart = id => setCart(c => c.filter(i => i.id !== id));
  const updateQty = (id, d) => setCart(prev =>
    prev.map(i => i.id === id ? { ...i, quantity: i.quantity + d } : i).filter(i => i.quantity > 0)
  );

  const goShop     = () => document.getElementById('shop')?.scrollIntoView({ behavior: 'smooth' });
  const navTo      = cat => { setActiveCat(cat); goShop(); };
  const openCk     = () => { setCkCart([...cart]); setCartOpen(false); setStep(1); };
  const placeOrder = () => { setCart([]); setStep(4); };

  const fmtCard = v => {
    const d = v.replace(/\D/g, '').slice(0, 16).padEnd(16, '•');
    return [d.slice(0,4), d.slice(4,8), d.slice(8,12), d.slice(12,16)].join(' ');
  };

  return (
    <>
      {/* ── NAV ── */}
      <nav className="nav">
        <div className="nav-logo" onClick={goShop}>SHANKA'S COUTURE</div>
        <ul className="nav-links">
          {CATEGORIES.filter(c => c !== 'All').map(c => (
            <li key={c}><a onClick={() => navTo(c)}>{c}</a></li>
          ))}
        </ul>
        <button className="nav-bag" onClick={() => setCartOpen(true)}>
          Bag {cartCount > 0 && <span className="bag-ct">{cartCount}</span>}
        </button>
      </nav>

      {/* ── HERO ── */}
      <section className="hero">
        <span className="hero-ghost">SHANKA'S COUTURE</span>
        <div className="hero-c">
          <p className="hero-eye">New Collection · 2026</p>
          <h1 className="hero-h1">DRESS<br />YOUR<br />TRUTH</h1>
          <p className="hero-sub">Curated pieces for every mood, every moment. Premium wardrobe essentials with an edge.</p>
          <button className="hero-cta" onClick={goShop}>Shop Now →</button>
        </div>
        <div className="hero-stats">
          <div><span className="sn">200+</span><span className="sl">Styles</span></div>
          <div><span className="sn">50K</span><span className="sl">Customers</span></div>
          <div><span className="sn">Free</span><span className="sl">Returns</span></div>
        </div>
      </section>

      {/* ── CATEGORY BAR ── */}
      <div className="catbar">
        {CATEGORIES.map(c => (
          <button key={c} className={`catbtn${activeCat === c ? ' on' : ''}`} onClick={() => setActiveCat(c)}>
            {c}
          </button>
        ))}
      </div>

      {/* ── PRODUCT GRID ── */}
      <section id="shop" className="shop">
        <div className="shop-hdr">
          <h2 className="shop-title">{activeCat === 'All' ? 'All Pieces' : activeCat}</h2>
          <span className="shop-ct">{products.length} item{products.length !== 1 ? 's' : ''}</span>
        </div>
        <div className="pgrid">
          {products.map(p => (
            <div key={p.id} className="pcard">
              <div className="pcard-notch" />
              <div className="pcard-img">
                <img src={p.image} alt={p.name} loading="lazy" />
                {p.tag && <span className="pcard-badge">{p.tag}</span>}
                <button className="pcard-quick" onClick={() => addToCart(p)}>+ Add to Bag</button>
              </div>
              <div className="pcard-info">
                <div>
                  <p className="pcard-cat">{p.category}</p>
                  <h3 className="pcard-name">{p.name}</h3>
                </div>
                <span className="pcard-price">${p.price}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer className="footer">
        <div>
          <span className="f-logo">SHANKA'S COUTURE</span>
          <p className="f-tag">Premium fashion for every body.<br />Curated with care, shipped with love.</p>
        </div>
        <div className="f-col">
          <h4>Shop</h4>
          <ul>{CATEGORIES.filter(c => c !== 'All').map(c => <li key={c}><a onClick={() => navTo(c)}>{c}</a></li>)}</ul>
        </div>
        <div className="f-col">
          <h4>Help</h4>
          <ul>{['Size Guide','Shipping','Returns','Contact'].map(l => <li key={l}><a>{l}</a></li>)}</ul>
        </div>
      </footer>
      <div className="fbar">© 2026 Shanka's Couture. Built by Tele, All rights reserved.</div>

      {/* ── CART SIDEBAR ── */}
      {cartOpen && (
        <>
          <div className="ov" onClick={() => setCartOpen(false)} />
          <div className="cart">
            <div className="cart-hdr">
              <h2 className="cart-title">YOUR BAG</h2>
              <button className="xbtn" onClick={() => setCartOpen(false)}>✕</button>
            </div>
            <div className="cart-body">
              {cart.length === 0 ? (
                <div className="cart-empty">
                  <span className="cart-empty-ico">🛍</span>
                  <p>Your bag is empty.<br />Time to treat yourself.</p>
                  <button className="cart-empty-btn" onClick={() => setCartOpen(false)}>Start Shopping</button>
                </div>
              ) : cart.map(item => (
                <div key={item.id} className="citem">
                  <img src={item.image} alt={item.name} className="ci-img" />
                  <div className="ci-info">
                    <p className="ci-cat">{item.category}</p>
                    <p className="ci-name">{item.name}</p>
                    <p className="ci-price">${item.price}</p>
                    <div className="ci-qty">
                      <button className="qbtn" onClick={() => updateQty(item.id, -1)}>−</button>
                      <span className="qn">{item.quantity}</span>
                      <button className="qbtn" onClick={() => updateQty(item.id, 1)}>+</button>
                    </div>
                  </div>
                  <button className="ci-rm" onClick={() => removeFromCart(item.id)}>Remove</button>
                </div>
              ))}
            </div>
            {cart.length > 0 && (
              <div className="cart-foot">
                <div className="cart-tr">
                  <span className="cart-tl">Subtotal</span>
                  <span className="cart-ta">${cartTotal}</span>
                </div>
                <p className="cart-note">Shipping &amp; taxes calculated at checkout</p>
                <button className="ck-btn" onClick={openCk}>Proceed to Checkout</button>
              </div>
            )}
          </div>
        </>
      )}

      {/* ── CHECKOUT MODAL ── */}
      {step > 0 && (
        <div className="mwrap">
          <div className="modal">
            <div className="mhdr">
              <span className="mhdr-t">{['','ORDER REVIEW','SHIPPING','PAYMENT','CONFIRMED'][step]}</span>
              <div className="mhdr-r">
                <div className="sdots">
                  {[1,2,3].map(n => <div key={n} className={`sdot${step >= n ? ' lit' : ''}`} />)}
                </div>
                <button className="mxbtn" onClick={() => setStep(0)}>✕</button>
              </div>
            </div>

            <div className="mbody">
              {step === 1 && (
                <>
                  <p className="ms-t">Your Order</p>
                  <p className="ms-s">Review your items before proceeding.</p>
                  {ckCart.map(item => (
                    <div key={item.id} className="rev-item">
                      <img src={item.image} alt={item.name} className="rev-img" />
                      <div>
                        <p className="rev-n">{item.name}</p>
                        <p className="rev-q">Qty: {item.quantity}</p>
                      </div>
                      <span className="rev-p">${item.price * item.quantity}</span>
                    </div>
                  ))}
                  <div className="rev-tot">
                    <span className="rev-tl">Order Total</span>
                    <span className="rev-ta">${ckTotal}</span>
                  </div>
                </>
              )}

              {step === 2 && (
                <>
                  <p className="ms-t">Shipping Details</p>
                  <p className="ms-s">Where should we send your order?</p>
                  <div className="fgrid">
                    <div className="ff"><label className="fl">First Name</label><input className="fi" placeholder="Jane" value={ship.fn} onChange={e => setShip({...ship, fn: e.target.value})} /></div>
                    <div className="ff"><label className="fl">Last Name</label><input className="fi" placeholder="Doe" value={ship.ln} onChange={e => setShip({...ship, ln: e.target.value})} /></div>
                    <div className="ff full"><label className="fl">Email</label><input className="fi" type="email" placeholder="jane@example.com" value={ship.email} onChange={e => setShip({...ship, email: e.target.value})} /></div>
                    <div className="ff full"><label className="fl">Street Address</label><input className="fi" placeholder="123 Fashion Avenue" value={ship.addr} onChange={e => setShip({...ship, addr: e.target.value})} /></div>
                    <div className="ff"><label className="fl">City</label><input className="fi" placeholder="New York" value={ship.city} onChange={e => setShip({...ship, city: e.target.value})} /></div>
                    <div className="ff"><label className="fl">Zip / Postal Code</label><input className="fi" placeholder="10001" value={ship.zip} onChange={e => setShip({...ship, zip: e.target.value})} /></div>
                    <div className="ff full"><label className="fl">Country</label><input className="fi" placeholder="United States" value={ship.country} onChange={e => setShip({...ship, country: e.target.value})} /></div>
                  </div>
                </>
              )}

              {step === 3 && (
                <>
                  <p className="ms-t">Payment</p>
                  <p className="ms-s">Your details are encrypted and secure.</p>
                  <div className="cprev">
                    <div className="cchip" />
                    <p className="cnum">{fmtCard(pay.card)}</p>
                    <div className="cmeta">
                      <div>Card Holder<span className="cval">{pay.name || 'YOUR NAME'}</span></div>
                      <div style={{ textAlign: 'right' }}>Expires<span className="cval">{pay.exp || 'MM / YY'}</span></div>
                    </div>
                  </div>
                  <div className="fgrid">
                    <div className="ff full"><label className="fl">Name on Card</label><input className="fi" placeholder="Jane Doe" value={pay.name} onChange={e => setPay({...pay, name: e.target.value})} /></div>
                    <div className="ff full"><label className="fl">Card Number</label><input className="fi" placeholder="1234 5678 9012 3456" value={pay.card.replace(/\D/g,'').replace(/(\d{4})(?=\d)/g,'$1 ')} onChange={e => setPay({...pay, card: e.target.value.replace(/\s/g,'')})} /></div>
                    <div className="ff"><label className="fl">Expiry</label><input className="fi" placeholder="MM / YY" value={pay.exp} onChange={e => setPay({...pay, exp: e.target.value})} /></div>
                    <div className="ff"><label className="fl">CVV</label><input className="fi" placeholder="•••" maxLength={3} type="password" value={pay.cvv} onChange={e => setPay({...pay, cvv: e.target.value})} /></div>
                  </div>
                  <div className="ptot">
                    <span className="ptot-l">Order Total</span>
                    <span className="ptot-a">${ckTotal}</span>
                  </div>
                </>
              )}

              {step === 4 && (
                <div className="cnf">
                  <div className="cnf-ico">✓</div>
                  <h3 className="cnf-t">ORDER PLACED!</h3>
                  <p className="cnf-s">
                    Thank you for shopping with Shanka's Store.
                    {ship.email ? ` A confirmation is heading to ${ship.email}.` : ' Check your inbox for a confirmation.'}{' '}
                    Your pieces arrive in 3–5 business days.
                  </p>
                  <div className="cnf-ref">Order Reference<span>{orderRef}</span></div>
                  <button className="cnf-cta" onClick={() => {
                    setStep(0);
                    setShip({ fn:'', ln:'', email:'', addr:'', city:'', zip:'', country:'' });
                    setPay({ name:'', card:'', exp:'', cvv:'' });
                  }}>Continue Shopping</button>
                </div>
              )}
            </div>

            {step < 4 && (
              <div className="mfoot">
                {step > 1 && <button className="btn-bk" onClick={() => setStep(s => s - 1)}>← Back</button>}
                <button className="btn-nx" onClick={() => step === 3 ? placeOrder() : setStep(s => s + 1)}>
                  {step === 1 && 'Continue to Shipping →'}
                  {step === 2 && 'Continue to Payment →'}
                  {step === 3 && 'Place Order'}
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
}

// Global invocation to render into the DOM element without Webpack/Vite build steps
const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<App />);