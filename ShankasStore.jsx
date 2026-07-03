import { useState } from "react";

const PRODUCTS = [
  { id: 1, name: "Classic White Tee",      price: 25,  category: "Tops",        tag: "Bestseller", image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600&q=80&fit=crop" },
  { id: 2, name: "Striped Linen Shirt",    price: 45,  category: "Tops",        tag: "New",        image: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=600&q=80&fit=crop" },
  { id: 3, name: "Vintage Denim Jacket",   price: 85,  category: "Outerwear",   tag: null,         image: "https://images.unsplash.com/photo-1551537482-f2075a1d41f2?w=600&q=80&fit=crop" },
  { id: 4, name: "Cargo Trousers",         price: 60,  category: "Bottoms",     tag: "New",        image: "https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=600&q=80&fit=crop" },
  { id: 5, name: "High-Top Sneakers",      price: 120, category: "Footwear",    tag: "Hot",        image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&q=80&fit=crop" },
  { id: 6, name: "Leather Ankle Boots",    price: 150, category: "Footwear",    tag: null,         image: "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=600&q=80&fit=crop" },
  { id: 7, name: "Silk Summer Dress",      price: 75,  category: "Dresses",     tag: "Bestseller", image: "https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?w=600&q=80&fit=crop" },
  { id: 8, name: "Mini Floral Dress",      price: 65,  category: "Dresses",     tag: "New",        image: "https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?w=600&q=80&fit=crop" },
  { id: 9, name: "Ribbed Knit Beanie",     price: 20,  category: "Accessories", tag: null,         image: "https://images.unsplash.com/photo-1576871337632-b9aef4c17ab9?w=600&q=80&fit=crop" },
];

const CATEGORIES = ["All", "Tops", "Dresses", "Outerwear", "Bottoms", "Footwear", "Accessories"];

const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Bebas+Neue&family=DM+Sans:opsz,wght@9..40,300;9..40,400;9..40,500;9..40,600;9..40,700&display=swap');

*,*::before,*::after{box-sizing:border-box;margin:0;padding:0;}
:root{
  --burg:#7C1D2A;--burg2:#96232F;--stone:#F4EFE6;--stone2:#E2D8CB;
  --camel:#C4A882;--ink:#0E0E0E;--gray:#7A7570;--white:#FFFFFF;
  --dp:'Bebas Neue',sans-serif;--bd:'DM Sans',sans-serif;
}
html{scroll-behavior:smooth;}
body{background:var(--stone);color:var(--ink);font-family:var(--bd);}

.nav{position:sticky;top:0;z-index:100;background:var(--ink);height:68px;
  padding:0 2.5rem;display:flex;align-items:center;justify-content:space-between;gap:1rem;}
.nav-logo{font-family:var(--dp);font-size:1.75rem;color:var(--camel);
  letter-spacing:3px;cursor:pointer;user-select:none;flex-shrink:0;}
.nav-links{display:flex;list-style:none;flex:1;justify-content:center;}
.nav-links a{display:block;padding:0 1rem;line-height:68px;font-size:0.72rem;font-weight:500;
  letter-spacing:0.16em;text-transform:uppercase;color:rgba(255,255,255,0.5);
  text-decoration:none;cursor:pointer;transition:color 0.2s;}
.nav-links a:hover{color:var(--camel);}
.nav-bag{display:flex;align-items:center;gap:0.5rem;background:var(--burg);color:white;
  border:none;border-radius:2px;padding:0.5rem 1.1rem;font-family:var(--bd);font-size:0.75rem;
  font-weight:700;letter-spacing:0.12em;text-transform:uppercase;cursor:pointer;
  transition:background 0.2s;flex-shrink:0;}
.nav-bag:hover{background:var(--burg2);}
.bag-ct{background:var(--camel);color:var(--ink);border-radius:50%;width:19px;height:19px;
  display:flex;align-items:center;justify-content:center;font-size:0.68rem;font-weight:800;}

.hero{background:var(--ink);padding:5.5rem 2.5rem;display:flex;align-items:center;
  justify-content:space-between;gap:3rem;position:relative;overflow:hidden;min-height:460px;}
.hero-ghost{position:absolute;right:0;bottom:-8%;font-family:var(--dp);font-size:22vw;
  line-height:1;color:rgba(255,255,255,0.025);pointer-events:none;user-select:none;letter-spacing:-4px;}
.hero-c{position:relative;z-index:1;}
.hero-eye{font-size:0.7rem;letter-spacing:0.32em;text-transform:uppercase;color:var(--camel);margin-bottom:1.25rem;}
.hero-h1{font-family:var(--dp);font-size:clamp(4.5rem,9vw,8.5rem);line-height:0.87;
  letter-spacing:2px;color:white;margin-bottom:1.5rem;}
.hero-sub{font-size:0.93rem;color:rgba(255,255,255,0.45);font-weight:300;line-height:1.8;
  max-width:340px;margin-bottom:2.5rem;}
.hero-cta{display:inline-flex;align-items:center;gap:0.75rem;background:var(--burg);color:white;
  border:none;border-radius:2px;padding:0.9rem 1.75rem;font-family:var(--bd);font-size:0.78rem;
  font-weight:700;letter-spacing:0.15em;text-transform:uppercase;cursor:pointer;
  transition:background 0.2s,gap 0.25s;}
.hero-cta:hover{background:var(--burg2);gap:1.2rem;}
.hero-stats{position:relative;z-index:1;display:flex;flex-direction:column;gap:2rem;}
.sn{font-family:var(--dp);font-size:2.8rem;display:block;color:var(--camel);letter-spacing:1px;}
.sl{font-size:0.68rem;letter-spacing:0.15em;text-transform:uppercase;color:rgba(255,255,255,0.3);}

.catbar{background:var(--white);border-bottom:1px solid var(--stone2);padding:0 2.5rem;
  display:flex;align-items:center;overflow-x:auto;scrollbar-width:none;}
.catbar::-webkit-scrollbar{display:none;}
.catbtn{background:none;border:none;border-bottom:2px solid transparent;padding:0.95rem 1.1rem;
  font-family:var(--bd);font-size:0.72rem;font-weight:500;letter-spacing:0.12em;
  text-transform:uppercase;color:var(--gray);cursor:pointer;transition:all 0.2s;white-space:nowrap;}
.catbtn:hover{color:var(--ink);}
.catbtn.on{color:var(--burg);border-bottom-color:var(--burg);font-weight:600;}

.shop{padding:2.5rem;max-width:1440px;margin:0 auto;width:100%;}
.shop-hdr{display:flex;align-items:baseline;justify-content:space-between;margin-bottom:1.75rem;}
.shop-title{font-family:var(--dp);font-size:2.5rem;letter-spacing:1px;}
.shop-ct{font-size:0.75rem;color:var(--gray);}

.pgrid{display:grid;grid-template-columns:repeat(auto-fill,minmax(285px,1fr));gap:1.2rem;}

.pcard{background:var(--white);border-radius:3px;overflow:hidden;position:relative;
  display:flex;flex-direction:column;cursor:pointer;
  transition:transform 0.3s,box-shadow 0.3s;box-shadow:0 2px 8px rgba(0,0,0,0.05);}
.pcard:hover{transform:translateY(-5px);box-shadow:0 14px 30px rgba(0,0,0,0.1);}
.pcard-notch{position:absolute;top:0;left:50%;transform:translateX(-50%);
  width:26px;height:11px;background:var(--stone);border-radius:0 0 13px 13px;z-index:5;}
.pcard-img{width:100%;aspect-ratio:3/4;overflow:hidden;position:relative;background:var(--stone2);}
.pcard-img img{width:100%;height:100%;object-fit:cover;transition:transform 0.55s ease;}
.pcard:hover .pcard-img img{transform:scale(1.06);}
.pcard-badge{position:absolute;top:0.9rem;left:0.9rem;background:var(--burg);color:white;
  font-size:0.62rem;font-weight:700;letter-spacing:0.1em;text-transform:uppercase;
  padding:0.26rem 0.55rem;border-radius:2px;z-index:3;}
.pcard-quick{position:absolute;bottom:0.9rem;left:0.9rem;right:0.9rem;
  background:var(--ink);color:white;border:none;border-radius:2px;padding:0.7rem;
  font-family:var(--bd);font-size:0.73rem;font-weight:700;letter-spacing:0.1em;
  text-transform:uppercase;cursor:pointer;opacity:0;transform:translateY(8px);
  transition:opacity 0.22s,transform 0.22s,background 0.2s;z-index:3;}
.pcard:hover .pcard-quick{opacity:1;transform:translateY(0);}
.pcard-quick:hover{background:var(--burg);}
.pcard-info{padding:1rem 1.2rem 1.25rem;border-top:1px solid var(--stone);
  display:flex;justify-content:space-between;align-items:flex-end;}
.pcard-cat{font-size:0.66rem;letter-spacing:0.13em;text-transform:uppercase;color:var(--gray);margin-bottom:0.22rem;}
.pcard-name{font-size:0.9rem;font-weight:500;line-height:1.3;color:var(--ink);}
.pcard-price{font-family:var(--dp);font-size:1.45rem;color:var(--burg);}

.ov{position:fixed;inset:0;background:rgba(0,0,0,0.5);z-index:200;cursor:pointer;backdrop-filter:blur(3px);}

.cart{position:fixed;top:0;right:0;width:420px;height:100vh;background:var(--white);
  z-index:300;display:flex;flex-direction:column;
  animation:slr 0.3s cubic-bezier(0.16,1,0.3,1);}
@keyframes slr{from{transform:translateX(100%)}to{transform:translateX(0)}}
.cart-hdr{display:flex;align-items:center;justify-content:space-between;
  padding:1.4rem 1.75rem;border-bottom:1px solid var(--stone2);}
.cart-title{font-family:var(--dp);font-size:1.5rem;letter-spacing:3px;}
.xbtn{background:none;border:none;width:32px;height:32px;border-radius:50%;
  display:flex;align-items:center;justify-content:center;cursor:pointer;
  color:var(--gray);font-size:1rem;transition:all 0.2s;}
.xbtn:hover{background:var(--stone);color:var(--ink);}
.cart-body{flex:1;overflow-y:auto;padding:1.25rem 1.75rem;}
.cart-empty{display:flex;flex-direction:column;align-items:center;text-align:center;padding:4rem 0;gap:0.85rem;}
.cart-empty-ico{font-size:2.75rem;opacity:0.35;}
.cart-empty p{font-size:0.88rem;color:var(--gray);line-height:1.7;}
.cart-empty-btn{background:var(--ink);color:white;border:none;border-radius:2px;
  padding:0.65rem 1.35rem;font-family:var(--bd);font-size:0.75rem;font-weight:700;
  letter-spacing:0.12em;text-transform:uppercase;cursor:pointer;transition:background 0.2s;}
.cart-empty-btn:hover{background:var(--burg);}
.citem{display:flex;gap:1rem;padding:1rem 0;border-bottom:1px solid var(--stone);}
.ci-img{width:74px;height:93px;object-fit:cover;border-radius:2px;background:var(--stone2);flex-shrink:0;}
.ci-info{flex:1;min-width:0;}
.ci-cat{font-size:0.64rem;letter-spacing:0.12em;text-transform:uppercase;color:var(--gray);margin-bottom:0.18rem;}
.ci-name{font-size:0.88rem;font-weight:500;margin-bottom:0.35rem;line-height:1.3;}
.ci-price{font-family:var(--dp);font-size:1.05rem;color:var(--burg);}
.ci-qty{display:flex;align-items:center;gap:0.45rem;margin-top:0.55rem;}
.qbtn{width:25px;height:25px;background:var(--stone);border:none;border-radius:2px;
  font-size:0.85rem;cursor:pointer;display:flex;align-items:center;justify-content:center;transition:background 0.15s;}
.qbtn:hover{background:var(--stone2);}
.qn{font-size:0.85rem;font-weight:600;min-width:1.1rem;text-align:center;}
.ci-rm{background:none;border:none;align-self:flex-start;font-size:0.68rem;font-family:var(--bd);
  text-transform:uppercase;letter-spacing:0.06em;text-decoration:underline;color:var(--gray);
  cursor:pointer;transition:color 0.2s;flex-shrink:0;}
.ci-rm:hover{color:var(--burg);}
.cart-foot{padding:1.2rem 1.75rem;border-top:1px solid var(--stone2);background:var(--stone);}
.cart-tr{display:flex;justify-content:space-between;align-items:center;margin-bottom:0.3rem;}
.cart-tl{font-size:0.7rem;text-transform:uppercase;letter-spacing:0.1em;color:var(--gray);}
.cart-ta{font-family:var(--dp);font-size:1.9rem;}
.cart-note{font-size:0.7rem;color:var(--gray);margin-bottom:1.1rem;}
.ck-btn{width:100%;background:var(--burg);color:white;border:none;border-radius:2px;padding:0.95rem;
  font-family:var(--bd);font-size:0.78rem;font-weight:700;letter-spacing:0.18em;
  text-transform:uppercase;cursor:pointer;transition:background 0.2s;}
.ck-btn:hover{background:var(--burg2);}

.mwrap{position:fixed;inset:0;background:rgba(0,0,0,0.7);z-index:400;
  display:flex;align-items:center;justify-content:center;padding:1rem;backdrop-filter:blur(5px);}
.modal{background:var(--white);width:100%;max-width:580px;max-height:90vh;border-radius:3px;
  display:flex;flex-direction:column;overflow:hidden;
  animation:popin 0.32s cubic-bezier(0.16,1,0.3,1);}
@keyframes popin{from{opacity:0;transform:scale(0.96) translateY(12px)}to{opacity:1;transform:scale(1) translateY(0)}}
.mhdr{background:var(--ink);color:white;padding:1.25rem 1.75rem;
  display:flex;align-items:center;justify-content:space-between;flex-shrink:0;}
.mhdr-t{font-family:var(--dp);font-size:1.3rem;letter-spacing:3px;}
.mhdr-r{display:flex;align-items:center;gap:1rem;}
.sdots{display:flex;gap:0.35rem;}
.sdot{width:7px;height:7px;border-radius:50%;background:rgba(255,255,255,0.2);transition:background 0.3s;}
.sdot.lit{background:var(--camel);}
.mxbtn{background:none;border:none;color:rgba(255,255,255,0.45);font-size:0.95rem;cursor:pointer;transition:color 0.2s;}
.mxbtn:hover{color:white;}
.mbody{flex:1;overflow-y:auto;padding:1.75rem;}
.ms-t{font-family:var(--dp);font-size:2rem;letter-spacing:1px;margin-bottom:0.3rem;}
.ms-s{font-size:0.8rem;color:var(--gray);margin-bottom:1.75rem;}

.rev-item{display:flex;align-items:center;gap:1rem;padding:0.8rem 0;border-bottom:1px solid var(--stone);}
.rev-item:last-child{border-bottom:none;}
.rev-img{width:54px;height:68px;object-fit:cover;border-radius:2px;background:var(--stone2);flex-shrink:0;}
.rev-n{font-size:0.86rem;font-weight:500;margin-bottom:0.18rem;}
.rev-q{font-size:0.73rem;color:var(--gray);}
.rev-p{font-family:var(--dp);font-size:1.2rem;color:var(--burg);margin-left:auto;flex-shrink:0;}
.rev-tot{display:flex;justify-content:space-between;align-items:center;
  margin-top:1.2rem;padding-top:1rem;border-top:2px solid var(--stone2);}
.rev-tl{font-size:0.7rem;text-transform:uppercase;letter-spacing:0.1em;color:var(--gray);}
.rev-ta{font-family:var(--dp);font-size:2.2rem;}

.fgrid{display:grid;grid-template-columns:1fr 1fr;gap:0.9rem;}
.ff{display:flex;flex-direction:column;gap:0.3rem;}
.ff.full{grid-column:1/-1;}
.fl{font-size:0.66rem;font-weight:600;letter-spacing:0.14em;text-transform:uppercase;color:var(--gray);}
.fi{padding:0.78rem 0.95rem;border:1.5px solid var(--stone2);border-radius:2px;
  font-family:var(--bd);font-size:0.9rem;color:var(--ink);background:var(--white);
  outline:none;transition:border-color 0.2s;}
.fi:focus{border-color:var(--burg);}

.cprev{background:linear-gradient(135deg,#1a1a2e 0%,#16213e 60%,#2d1b4e 100%);
  border-radius:10px;padding:1.5rem;margin-bottom:1.5rem;color:white;position:relative;overflow:hidden;}
.cprev::before{content:'';position:absolute;width:180px;height:180px;border-radius:50%;
  background:rgba(196,168,130,0.08);top:-50px;right:-30px;}
.cprev::after{content:'';position:absolute;width:110px;height:110px;border-radius:50%;
  background:rgba(124,29,42,0.2);bottom:-25px;left:30px;}
.cchip{width:36px;height:27px;background:var(--camel);border-radius:4px;margin-bottom:1.25rem;position:relative;z-index:1;}
.cnum{font-size:0.88rem;letter-spacing:0.28em;margin-bottom:1rem;position:relative;z-index:1;opacity:0.85;font-family:monospace;}
.cmeta{display:flex;justify-content:space-between;font-size:0.66rem;letter-spacing:0.08em;
  text-transform:uppercase;color:rgba(255,255,255,0.45);position:relative;z-index:1;}
.cval{color:white;font-size:0.78rem;font-weight:500;display:block;margin-top:0.2rem;}
.ptot{display:flex;justify-content:space-between;align-items:center;
  background:var(--stone);border-radius:2px;padding:0.9rem 1.1rem;margin-top:1.25rem;}
.ptot-l{font-size:0.7rem;text-transform:uppercase;letter-spacing:0.1em;color:var(--gray);}
.ptot-a{font-family:var(--dp);font-size:1.85rem;}

.mfoot{padding:1.1rem 1.75rem;border-top:1px solid var(--stone2);
  display:flex;gap:0.7rem;background:var(--white);flex-shrink:0;}
.btn-bk{background:none;border:1.5px solid var(--stone2);color:var(--gray);border-radius:2px;
  padding:0.8rem 1.2rem;font-family:var(--bd);font-size:0.72rem;font-weight:600;
  letter-spacing:0.1em;text-transform:uppercase;cursor:pointer;transition:all 0.2s;}
.btn-bk:hover{border-color:var(--ink);color:var(--ink);}
.btn-nx{flex:1;background:var(--burg);color:white;border:none;border-radius:2px;padding:0.8rem;
  font-family:var(--bd);font-size:0.78rem;font-weight:700;letter-spacing:0.14em;
  text-transform:uppercase;cursor:pointer;transition:background 0.2s;}
.btn-nx:hover{background:var(--burg2);}

.cnf{display:flex;flex-direction:column;align-items:center;text-align:center;padding:0.75rem 0;}
.cnf-ico{width:68px;height:68px;border-radius:50%;background:var(--burg);
  display:flex;align-items:center;justify-content:center;font-size:1.65rem;color:white;margin-bottom:1.25rem;}
.cnf-t{font-family:var(--dp);font-size:2.75rem;letter-spacing:2px;margin-bottom:0.65rem;}
.cnf-s{color:var(--gray);font-size:0.88rem;line-height:1.85;max-width:320px;margin-bottom:1.5rem;}
.cnf-ref{background:var(--stone);border-radius:2px;padding:0.8rem 1.5rem;font-size:0.72rem;
  text-transform:uppercase;letter-spacing:0.1em;color:var(--gray);margin-bottom:1.75rem;}
.cnf-ref span{font-family:var(--dp);font-size:1.1rem;color:var(--burg);display:block;margin-top:0.2rem;letter-spacing:2px;}
.cnf-cta{background:var(--burg);color:white;border:none;border-radius:2px;
  padding:0.85rem 2rem;font-family:var(--bd);font-size:0.78rem;font-weight:700;
  letter-spacing:0.14em;text-transform:uppercase;cursor:pointer;transition:background 0.2s;}
.cnf-cta:hover{background:var(--burg2);}

.footer{background:var(--ink);color:rgba(255,255,255,0.45);padding:3rem 2.5rem;margin-top:4rem;
  display:grid;grid-template-columns:2fr 1fr 1fr;gap:2.5rem;}
.f-logo{font-family:var(--dp);font-size:2.2rem;color:var(--camel);display:block;margin-bottom:0.65rem;letter-spacing:3px;}
.f-tag{font-size:0.82rem;line-height:1.7;}
.f-col h4{font-size:0.68rem;letter-spacing:0.2em;text-transform:uppercase;color:white;font-weight:600;margin-bottom:0.9rem;}
.f-col ul{list-style:none;}
.f-col li{margin-bottom:0.5rem;}
.f-col a{font-size:0.82rem;color:rgba(255,255,255,0.4);text-decoration:none;cursor:pointer;transition:color 0.2s;}
.f-col a:hover{color:var(--camel);}
.fbar{background:var(--ink);border-top:1px solid rgba(255,255,255,0.07);
  padding:0.9rem 2.5rem;text-align:center;font-size:0.7rem;color:rgba(255,255,255,0.22);}

@media(max-width:768px){
  .nav{padding:0 1.25rem;}.nav-links{display:none;}
  .hero{padding:3.5rem 1.25rem;flex-direction:column;}
  .hero-stats{flex-direction:row;}
  .shop{padding:1.5rem 1.25rem;}
  .pgrid{grid-template-columns:repeat(auto-fill,minmax(155px,1fr));gap:0.8rem;}
  .cart{width:100%;}
  .modal{max-height:100vh;border-radius:0;max-width:100%;}
  .fgrid{grid-template-columns:1fr;}
  .footer{grid-template-columns:1fr;}
}
`;

export default function App() {
  const [cart, setCart]         = useState([]);
  const [ckCart, setCkCart]     = useState([]);
  const [activeCat, setActiveCat] = useState("All");
  const [cartOpen, setCartOpen] = useState(false);
  const [step, setStep]         = useState(0); // 0=none 1=review 2=shipping 3=payment 4=confirm
  const [orderRef]              = useState(() => `SHK-${Math.floor(100000 + Math.random() * 900000)}`);
  const [ship, setShip]         = useState({ fn:"", ln:"", email:"", addr:"", city:"", zip:"", country:"" });
  const [pay, setPay]           = useState({ name:"", card:"", exp:"", cvv:"" });

  const products   = activeCat === "All" ? PRODUCTS : PRODUCTS.filter(p => p.category === activeCat);
  const cartCount  = cart.reduce((a, i) => a + i.quantity, 0);
  const cartTotal  = cart.reduce((a, i) => a + i.price * i.quantity, 0);
  const ckTotal    = ckCart.reduce((a, i) => a + i.price * i.quantity, 0);

  const addToCart = p => setCart(prev => {
    const ex = prev.find(i => i.id === p.id);
    return ex ? prev.map(i => i.id === p.id ? { ...i, quantity: i.quantity + 1 } : i)
               : [...prev, { ...p, quantity: 1 }];
  });
  const removeFromCart = id => setCart(c => c.filter(i => i.id !== id));
  const updateQty = (id, d) => setCart(prev =>
    prev.map(i => i.id === id ? { ...i, quantity: i.quantity + d } : i).filter(i => i.quantity > 0)
  );

  const goShop   = () => document.getElementById("shop")?.scrollIntoView({ behavior: "smooth" });
  const navTo    = cat => { setActiveCat(cat); goShop(); };
  const openCk   = () => { setCkCart([...cart]); setCartOpen(false); setStep(1); };
  const placeOrder = () => { setCart([]); setStep(4); };

  const fmtCard = v => {
    const d = v.replace(/\D/g, "").slice(0, 16).padEnd(16, "•");
    return [d.slice(0,4), d.slice(4,8), d.slice(8,12), d.slice(12,16)].join(" ");
  };

  return (
    <>
      <style>{CSS}</style>

      {/* ── NAV ── */}
      <nav className="nav">
        <div className="nav-logo" onClick={goShop}>SHANKA'S</div>
        <ul className="nav-links">
          {CATEGORIES.filter(c => c !== "All").map(c => (
            <li key={c}><a onClick={() => navTo(c)}>{c}</a></li>
          ))}
        </ul>
        <button className="nav-bag" onClick={() => setCartOpen(true)}>
          Bag {cartCount > 0 && <span className="bag-ct">{cartCount}</span>}
        </button>
      </nav>

      {/* ── HERO ── */}
      <section className="hero">
        <span className="hero-ghost">SHANKA</span>
        <div className="hero-c">
          <p className="hero-eye">New Collection · 2025</p>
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
          <button key={c} className={`catbtn${activeCat === c ? " on" : ""}`} onClick={() => setActiveCat(c)}>
            {c}
          </button>
        ))}
      </div>

      {/* ── PRODUCT GRID ── */}
      <section id="shop" className="shop">
        <div className="shop-hdr">
          <h2 className="shop-title">{activeCat === "All" ? "All Pieces" : activeCat}</h2>
          <span className="shop-ct">{products.length} item{products.length !== 1 ? "s" : ""}</span>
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
          <span className="f-logo">SHANKA'S</span>
          <p className="f-tag">Premium fashion for every body.<br />Curated with care, shipped with love.</p>
        </div>
        <div className="f-col">
          <h4>Shop</h4>
          <ul>{CATEGORIES.filter(c => c !== "All").map(c => <li key={c}><a onClick={() => navTo(c)}>{c}</a></li>)}</ul>
        </div>
        <div className="f-col">
          <h4>Help</h4>
          <ul>{["Size Guide", "Shipping", "Returns", "Contact"].map(l => <li key={l}><a>{l}</a></li>)}</ul>
        </div>
      </footer>
      <div className="fbar">© 2025 Shanka's Store. All rights reserved.</div>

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

            {/* Header */}
            <div className="mhdr">
              <span className="mhdr-t">{["","ORDER REVIEW","SHIPPING","PAYMENT","CONFIRMED"][step]}</span>
              <div className="mhdr-r">
                <div className="sdots">
                  {[1,2,3].map(n => <div key={n} className={`sdot${step >= n ? " lit" : ""}`} />)}
                </div>
                <button className="mxbtn" onClick={() => setStep(0)}>✕</button>
              </div>
            </div>

            {/* Body */}
            <div className="mbody">

              {/* Step 1 — Order Review */}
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

              {/* Step 2 — Shipping */}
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

              {/* Step 3 — Payment */}
              {step === 3 && (
                <>
                  <p className="ms-t">Payment</p>
                  <p className="ms-s">Your details are encrypted and secure.</p>
                  <div className="cprev">
                    <div className="cchip" />
                    <p className="cnum">{fmtCard(pay.card)}</p>
                    <div className="cmeta">
                      <div>Card Holder<span className="cval">{pay.name || "YOUR NAME"}</span></div>
                      <div style={{ textAlign: "right" }}>Expires<span className="cval">{pay.exp || "MM / YY"}</span></div>
                    </div>
                  </div>
                  <div className="fgrid">
                    <div className="ff full"><label className="fl">Name on Card</label><input className="fi" placeholder="Jane Doe" value={pay.name} onChange={e => setPay({...pay, name: e.target.value})} /></div>
                    <div className="ff full"><label className="fl">Card Number</label><input className="fi" placeholder="1234 5678 9012 3456" value={pay.card.replace(/\D/g,"").replace(/(\d{4})(?=\d)/g,"$1 ")} onChange={e => setPay({...pay, card: e.target.value.replace(/\s/g,"")})} /></div>
                    <div className="ff"><label className="fl">Expiry</label><input className="fi" placeholder="MM / YY" value={pay.exp} onChange={e => setPay({...pay, exp: e.target.value})} /></div>
                    <div className="ff"><label className="fl">CVV</label><input className="fi" placeholder="•••" maxLength={3} type="password" value={pay.cvv} onChange={e => setPay({...pay, cvv: e.target.value})} /></div>
                  </div>
                  <div className="ptot">
                    <span className="ptot-l">Order Total</span>
                    <span className="ptot-a">${ckTotal}</span>
                  </div>
                </>
              )}

              {/* Step 4 — Confirmation */}
              {step === 4 && (
                <div className="cnf">
                  <div className="cnf-ico">✓</div>
                  <h3 className="cnf-t">ORDER PLACED!</h3>
                  <p className="cnf-s">
                    Thank you for shopping with Shanka's Store.
                    {ship.email ? ` A confirmation is heading to ${ship.email}.` : " Check your inbox for a confirmation."}{" "}
                    Your pieces arrive in 3–5 business days.
                  </p>
                  <div className="cnf-ref">Order Reference<span>{orderRef}</span></div>
                  <button className="cnf-cta" onClick={() => {
                    setStep(0);
                    setShip({ fn:"", ln:"", email:"", addr:"", city:"", zip:"", country:"" });
                    setPay({ name:"", card:"", exp:"", cvv:"" });
                  }}>Continue Shopping</button>
                </div>
              )}
            </div>

            {/* Footer */}
            {step < 4 && (
              <div className="mfoot">
                {step > 1 && <button className="btn-bk" onClick={() => setStep(s => s - 1)}>← Back</button>}
                <button className="btn-nx" onClick={() => step === 3 ? placeOrder() : setStep(s => s + 1)}>
                  {step === 1 && "Continue to Shipping →"}
                  {step === 2 && "Continue to Payment →"}
                  {step === 3 && "Place Order"}
                </button>
              </div>
            )}

          </div>
        </div>
      )}
    </>
  );
}
