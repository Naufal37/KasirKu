import { useEffect, useMemo, useState } from 'react'
import productSheet from './assets/kasirku-products.png'

type Screen =
  | 'splash'
  | 'login'
  | 'register'
  | 'dashboard'
  | 'transactions'
  | 'product'
  | 'cart'
  | 'payment'
  | 'receipt'
  | 'reports'
  | 'settings'

type IconName =
  | 'grid'
  | 'sale'
  | 'box'
  | 'chart'
  | 'settings'
  | 'search'
  | 'bell'
  | 'plus'
  | 'minus'
  | 'trash'
  | 'arrow'
  | 'cart'
  | 'logout'
  | 'download'
  | 'check'
  | 'chevron'
  | 'store'
  | 'user'
  | 'users'
  | 'sliders'
  | 'menu'
  | 'close'
  | 'printer'
  | 'wallet'
  | 'bank'
  | 'qr'
  | 'eye'

const paths: Record<IconName, React.ReactNode> = {
  grid: <><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/></>,
  sale: <><path d="M4 5h16v12H4z"/><path d="M8 21h8M8 9h8M8 13h4"/></>,
  box: <><path d="m12 3 8 4.5v9L12 21l-8-4.5v-9z"/><path d="m4.5 7.8 7.5 4.3 7.5-4.3M12 12v9"/></>,
  chart: <><path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/></>,
  settings: <><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.9l.1.1-2.8 2.8-.1-.1a1.7 1.7 0 0 0-1.9-.3 1.7 1.7 0 0 0-1 1.6v.2h-4V21a1.7 1.7 0 0 0-1-1.6 1.7 1.7 0 0 0-1.9.3l-.1.1L4.2 17l.1-.1a1.7 1.7 0 0 0 .3-1.9A1.7 1.7 0 0 0 3 14H2.8v-4H3a1.7 1.7 0 0 0 1.6-1 1.7 1.7 0 0 0-.3-1.9L4.2 7 7 4.2l.1.1a1.7 1.7 0 0 0 1.9.3A1.7 1.7 0 0 0 10 3v-.2h4V3a1.7 1.7 0 0 0 1 1.6 1.7 1.7 0 0 0 1.9-.3l.1-.1L19.8 7l-.1.1a1.7 1.7 0 0 0-.3 1.9 1.7 1.7 0 0 0 1.6 1h.2v4H21a1.7 1.7 0 0 0-1.6 1Z"/></>,
  search: <><circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/></>,
  bell: <><path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9M10 21h4"/></>,
  plus: <path d="M12 5v14M5 12h14"/>, minus: <path d="M5 12h14"/>,
  trash: <><path d="M4 7h16M9 7V4h6v3M7 7l1 14h8l1-14M10 11v6M14 11v6"/></>,
  arrow: <><path d="m15 18-6-6 6-6"/></>,
  cart: <><path d="M3 4h2l2.5 11h10l2-7H6"/><circle cx="9" cy="20" r="1"/><circle cx="17" cy="20" r="1"/></>,
  logout: <><path d="M10 17l5-5-5-5M15 12H3M15 4h5v16h-5"/></>,
  download: <><path d="M12 3v12m0 0 4-4m-4 4-4-4M4 20h16"/></>,
  check: <path d="m5 12 4 4L19 6"/>, chevron: <path d="m9 18 6-6-6-6"/>,
  store: <><path d="M4 10v11h16V10M3 10l2-7h14l2 7M8 21v-6h8v6"/><path d="M3 10c1 2 4 2 5 0 1 2 4 2 5 0 1 2 4 2 5 0 1 2 3 2 3 0"/></>,
  user: <><circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/></>,
  users: <><circle cx="9" cy="8" r="3"/><path d="M3 19a6 6 0 0 1 12 0M16 5a3 3 0 0 1 0 6M18 13a5 5 0 0 1 4 5"/></>,
  sliders: <><path d="M4 6h16M4 12h16M4 18h16"/><circle cx="9" cy="6" r="2"/><circle cx="15" cy="12" r="2"/><circle cx="7" cy="18" r="2"/></>,
  menu: <path d="M4 7h16M4 12h16M4 17h16"/>, close: <path d="m6 6 12 12M18 6 6 18"/>,
  printer: <><path d="M7 9V3h10v6M7 17H4V9h16v8h-3M7 14h10v7H7z"/></>,
  wallet: <><path d="M3 6h17v14H3zM3 6l13-3v3M15 12h5v4h-5z"/></>,
  bank: <><path d="m3 9 9-6 9 6M5 10v8M10 10v8M14 10v8M19 10v8M3 21h18"/></>,
  qr: <><path d="M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h3v3h-3zM18 18h3v3h-3zM18 14h3M14 19v2"/></>,
  eye: <><path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/></>,
}

function Icon({ name, size = 20 }: { name: IconName; size?: number }) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{paths[name]}</svg>
}

const money = (n: number) => `Rp ${n.toLocaleString('id-ID')}`

const products = [
  { id: 1, name: 'Kopi Susu Gula Aren', category: 'Minuman', price: 18000, stock: 24, pos: '0% 0%', sku: 'MNM-KSGA-01', description: 'Perpaduan espresso pilihan, susu segar, dan gula aren asli dengan rasa lembut dan seimbang.' },
  { id: 2, name: 'Matcha Latte', category: 'Minuman', price: 22000, stock: 12, pos: '50% 0%', sku: 'MNM-MTLA-02', description: 'Matcha premium dengan susu segar, disajikan creamy dengan tingkat manis yang pas.' },
  { id: 3, name: 'Teh Melati', category: 'Minuman', price: 10000, stock: 32, pos: '100% 0%', sku: 'MNM-TMLT-03', description: 'Seduhan teh melati aromatik yang ringan dan menyegarkan.' },
  { id: 4, name: 'Butter Croissant', category: 'Makanan', price: 16000, stock: 8, pos: '0% 100%', sku: 'MKN-CRST-04', description: 'Croissant renyah berlapis dengan aroma mentega premium, dipanggang setiap pagi.' },
  { id: 5, name: 'Donat Cokelat', category: 'Makanan', price: 14000, stock: 5, pos: '50% 100%', sku: 'MKN-DNCK-05', description: 'Donat lembut dengan lapisan cokelat pekat dan taburan gula halus.' },
  { id: 6, name: 'Air Mineral', category: 'Minuman', price: 6000, stock: 40, pos: '100% 100%', sku: 'MNM-AIRM-06', description: 'Air mineral murni dalam kemasan praktis 600 ml.' },
]

const recent = [
  { id: '#KK-1028', time: '10:42', items: '3 item', method: 'QRIS', total: 54000, status: 'Berhasil' },
  { id: '#KK-1027', time: '10:18', items: '2 item', method: 'Tunai', total: 38000, status: 'Berhasil' },
  { id: '#KK-1026', time: '09:54', items: '5 item', method: 'Transfer', total: 87000, status: 'Berhasil' },
  { id: '#KK-1025', time: '09:31', items: '1 item', method: 'Tunai', total: 22000, status: 'Berhasil' },
]

function Logo({ light = false }: { light?: boolean }) {
  return <div className={`logo ${light ? 'logo-light' : ''}`}><span className="logo-mark"><Icon name="sale" size={20}/></span><span>KasirKu</span></div>
}

function Button({ children, onClick, variant = 'primary', icon, className = '', type = 'button' }: { children: React.ReactNode; onClick?: () => void; variant?: 'primary' | 'secondary' | 'ghost' | 'danger'; icon?: IconName; className?: string; type?: 'button' | 'submit' }) {
  return <button type={type} className={`button button-${variant} ${className}`} onClick={onClick}>{icon && <Icon name={icon} size={18}/>}<span>{children}</span></button>
}

function ProductImage({ product, large = false }: { product: typeof products[number]; large?: boolean }) {
  return <div className={`product-image ${large ? 'product-image-large' : ''}`} style={{ backgroundImage: `url(${productSheet})`, backgroundPosition: product.pos }} role="img" aria-label={product.name}/>;
}

function Header({ title, subtitle, cartCount, onCart, onMenu }: { title: string; subtitle?: string; cartCount: number; onCart: () => void; onMenu: () => void }) {
  return <header className="topbar">
    <button className="icon-button mobile-menu" onClick={onMenu} aria-label="Buka menu"><Icon name="menu"/></button>
    <div className="top-title"><h1>{title}</h1>{subtitle && <p>{subtitle}</p>}</div>
    <div className="header-actions">
      <button className="icon-button hide-mobile" aria-label="Notifikasi"><Icon name="bell"/></button>
      <button className="cart-button" onClick={onCart}><Icon name="cart"/><span className="hide-mobile">Keranjang</span>{cartCount > 0 && <b>{cartCount}</b>}</button>
      <div className="avatar hide-mobile">AR</div>
    </div>
  </header>
}

function Shell({ screen, setScreen, children, title, subtitle, cartCount }: { screen: Screen; setScreen: (s: Screen) => void; children: React.ReactNode; title: string; subtitle?: string; cartCount: number }) {
  const [mobileOpen, setMobileOpen] = useState(false)
  const nav = [
    { key: 'dashboard' as Screen, label: 'Dashboard', icon: 'grid' as IconName },
    { key: 'transactions' as Screen, label: 'Transaksi', icon: 'sale' as IconName },
    { key: 'product' as Screen, label: 'Produk', icon: 'box' as IconName },
    { key: 'reports' as Screen, label: 'Laporan', icon: 'chart' as IconName },
    { key: 'settings' as Screen, label: 'Pengaturan', icon: 'settings' as IconName },
  ]
  const active = screen === 'cart' || screen === 'payment' || screen === 'receipt' ? 'transactions' : screen
  return <div className="app-shell">
    <aside className={`sidebar ${mobileOpen ? 'sidebar-open' : ''}`}>
      <div className="sidebar-head"><Logo light/><button className="icon-button close-menu" onClick={() => setMobileOpen(false)}><Icon name="close"/></button></div>
      <nav>{nav.map(n => <button key={n.key} className={active === n.key ? 'active' : ''} onClick={() => { setScreen(n.key); setMobileOpen(false) }}><Icon name={n.icon}/><span>{n.label}</span></button>)}</nav>
      <div className="sidebar-foot">
        <div className="store-chip"><span><Icon name="store" size={17}/></span><div><b>Kopi Senja</b><small>Cabang Utama</small></div></div>
        <button onClick={() => setScreen('login')}><Icon name="logout"/><span>Keluar</span></button>
      </div>
    </aside>
    {mobileOpen && <button className="backdrop" aria-label="Tutup menu" onClick={() => setMobileOpen(false)}/>}
    <div className="main-area">
      <Header title={title} subtitle={subtitle} cartCount={cartCount} onCart={() => setScreen('cart')} onMenu={() => setMobileOpen(true)}/>
      <main>{children}</main>
      <nav className="bottom-nav">{nav.slice(0, 4).map(n => <button key={n.key} className={active === n.key ? 'active' : ''} onClick={() => setScreen(n.key)}><Icon name={n.icon}/><span>{n.label}</span></button>)}</nav>
    </div>
  </div>
}

function Splash({ onDone }: { onDone: () => void }) {
  useEffect(() => { const t = setTimeout(onDone, 1600); return () => clearTimeout(t) }, [onDone])
  return <div className="splash" onClick={onDone}><div className="splash-brand"><Logo/><p>Kelola Bisnis Lebih Mudah</p></div><div className="loader"><span/><span/><span/></div><small>Solusi kasir untuk bisnis Indonesia</small></div>
}

function Auth({ mode, setScreen }: { mode: 'login' | 'register'; setScreen: (s: Screen) => void }) {
  const login = mode === 'login'
  return <div className="auth-page">
    <section className="auth-aside">
      <Logo light/>
      <div><p className="eyebrow light">Kasir yang lebih cerdas</p><h1>Fokus pada pelanggan.<br/>Kami urus sisanya.</h1><p>Transaksi cepat, laporan akurat, dan stok yang selalu terpantau dalam satu tempat.</p></div>
      <blockquote>“KasirKu membantu operasional toko kami jauh lebih rapi dan efisien.”<footer>— Naya, Pemilik Kopi Senja</footer></blockquote>
    </section>
    <section className="auth-form-wrap">
      <div className="auth-mobile-logo"><Logo/></div>
      <form className="auth-form" onSubmit={e => { e.preventDefault(); setScreen(login ? 'dashboard' : 'login') }}>
        <p className="eyebrow">{login ? 'Selamat datang kembali' : 'Mulai sekarang'}</p>
        <h2>{login ? 'Masuk ke KasirKu' : 'Buat akun bisnis'}</h2>
        <p className="auth-copy">{login ? 'Kelola toko dan transaksi Anda dengan mudah.' : 'Daftarkan akun untuk mengelola bisnis lebih teratur.'}</p>
        {!login && <label>Nama lengkap<input required placeholder="Nama lengkap Anda"/></label>}
        <label>{login ? 'Email atau username' : 'Email'}<input required type={login ? 'text' : 'email'} placeholder={login ? 'contoh@email.com' : 'nama@email.com'}/></label>
        {!login && <label>Username<input required placeholder="Pilih username"/></label>}
        <label>Password<div className="password-field"><input required type="password" placeholder="Minimal 8 karakter"/><Icon name="eye" size={18}/></div></label>
        {!login && <label>Konfirmasi password<input required type="password" placeholder="Ulangi password"/></label>}
        {login && <div className="form-row"><label className="checkbox"><input type="checkbox"/> Ingat saya</label><button type="button" className="text-button">Lupa password?</button></div>}
        <Button type="submit" className="full">{login ? 'Masuk' : 'Buat akun'}</Button>
        <p className="switch-auth">{login ? 'Belum punya akun?' : 'Sudah punya akun?'} <button type="button" onClick={() => setScreen(login ? 'register' : 'login')}>{login ? 'Daftar sekarang' : 'Masuk'}</button></p>
      </form>
      <small className="auth-legal">Dengan melanjutkan, Anda menyetujui Syarat & Kebijakan Privasi KasirKu.</small>
    </section>
  </div>
}

function StatCard({ label, value, change, icon, tone }: { label: string; value: string; change: string; icon: IconName; tone?: string }) {
  return <article className="stat-card"><div className={`stat-icon ${tone || ''}`}><Icon name={icon}/></div><div><p>{label}</p><h3>{value}</h3><small className={change.startsWith('+') ? 'positive' : ''}>{change}</small></div></article>
}

function Dashboard({ setScreen }: { setScreen: (s: Screen) => void }) {
  return <div className="page dashboard-page">
    <div className="welcome-row"><div><p className="eyebrow">Selasa, 14 Mei 2024</p><h2>Selamat pagi, Andi.</h2><p>Berikut ringkasan bisnis Anda hari ini.</p></div><Button icon="plus" onClick={() => setScreen('transactions')}>Transaksi baru</Button></div>
    <div className="stats-grid">
      <StatCard label="Total penjualan" value="Rp 4.280.000" change="+12,5% dari kemarin" icon="chart"/>
      <StatCard label="Transaksi" value="128" change="+8 transaksi hari ini" icon="sale" tone="sage"/>
      <StatCard label="Total produk" value="86" change="6 kategori aktif" icon="box" tone="amber"/>
      <StatCard label="Stok menipis" value="5" change="Perlu segera diperbarui" icon="bell" tone="red"/>
    </div>
    <div className="dashboard-grid">
      <section className="panel chart-panel">
        <div className="panel-head"><div><h3>Penjualan minggu ini</h3><p>Performa penjualan 7 hari terakhir</p></div><select aria-label="Periode"><option>7 hari</option><option>30 hari</option></select></div>
        <div className="chart-total"><b>Rp 24.860.000</b><span>+9,2%</span></div>
        <div className="bar-chart">{[42,58,49,75,65,88,72].map((h,i) => <div key={i} className="bar-wrap"><div className={`bar ${i === 5 ? 'current' : ''}`} style={{height:`${h}%`}}><span>{i === 5 ? '4,8 jt' : ''}</span></div><small>{['Sen','Sel','Rab','Kam','Jum','Sab','Min'][i]}</small></div>)}</div>
      </section>
      <section className="panel quick-panel"><div className="panel-head"><div><h3>Aksi cepat</h3><p>Akses pekerjaan utama</p></div></div>
        <div className="quick-list">
          <button onClick={() => setScreen('transactions')}><span><Icon name="sale"/></span><div><b>Buat transaksi</b><small>Mulai pesanan baru</small></div><Icon name="chevron"/></button>
          <button onClick={() => setScreen('product')}><span><Icon name="box"/></span><div><b>Kelola produk</b><small>Atur produk & stok</small></div><Icon name="chevron"/></button>
          <button onClick={() => setScreen('reports')}><span><Icon name="chart"/></span><div><b>Lihat laporan</b><small>Analisis penjualan</small></div><Icon name="chevron"/></button>
        </div>
      </section>
    </div>
    <section className="panel transactions-panel">
      <div className="panel-head"><div><h3>Transaksi terbaru</h3><p>Pembayaran yang baru diproses</p></div><button className="text-button" onClick={() => setScreen('reports')}>Lihat semua <Icon name="chevron" size={15}/></button></div>
      <TransactionTable rows={recent}/>
    </section>
  </div>
}

function TransactionTable({ rows = recent }: { rows?: typeof recent }) {
  return <div className="table-wrap"><table><thead><tr><th>ID Transaksi</th><th>Waktu</th><th>Pesanan</th><th>Metode</th><th>Total</th><th>Status</th></tr></thead><tbody>{rows.map(r => <tr key={r.id}><td><b>{r.id}</b></td><td>{r.time}</td><td>{r.items}</td><td>{r.method}</td><td className="money">{money(r.total)}</td><td><span className="badge success">{r.status}</span></td></tr>)}</tbody></table></div>
}

function Transactions({ cart, add, removeOne, setScreen, setSelected }: { cart: Record<number, number>; add: (id: number) => void; removeOne: (id: number) => void; setScreen: (s: Screen) => void; setSelected: (id: number) => void }) {
  const [category, setCategory] = useState('Semua')
  const [query, setQuery] = useState('')
  const filtered = products.filter(p => (category === 'Semua' || p.category === category) && p.name.toLowerCase().includes(query.toLowerCase()))
  const lines = products.filter(p => cart[p.id])
  const total = lines.reduce((sum,p) => sum + p.price * cart[p.id], 0)
  return <div className="transaction-layout">
    <section className="catalog">
      <div className="catalog-tools"><div className="search"><Icon name="search"/><input value={query} onChange={e => setQuery(e.target.value)} placeholder="Cari produk atau SKU..."/></div>
        <div className="categories">{['Semua','Minuman','Makanan'].map(c => <button className={category === c ? 'active' : ''} onClick={() => setCategory(c)} key={c}>{c}</button>)}</div>
      </div>
      <div className="product-grid">{filtered.map(p => <article className="product-card" key={p.id}>
        <button className="image-button" onClick={() => {setSelected(p.id); setScreen('product')}}><ProductImage product={p}/></button>
        <div className="product-info"><p>{p.category}</p><button className="product-name" onClick={() => {setSelected(p.id); setScreen('product')}}>{p.name}</button><small className={p.stock <= 5 ? 'low' : ''}>Stok {p.stock}</small>
          <div><b>{money(p.price)}</b>{cart[p.id] ? <div className="quantity small"><button onClick={() => removeOne(p.id)}><Icon name="minus" size={14}/></button><span>{cart[p.id]}</span><button onClick={() => add(p.id)}><Icon name="plus" size={14}/></button></div> : <button className="add-button" onClick={() => add(p.id)}><Icon name="plus" size={17}/></button>}</div>
        </div>
      </article>)}</div>
    </section>
    <aside className="order-summary">
      <div className="order-head"><div><h3>Pesanan saat ini</h3><p>{lines.length ? `${lines.length} produk dipilih` : 'Belum ada produk'}</p></div><span className="order-no">#1029</span></div>
      <div className="order-items">{lines.length ? lines.map(p => <div className="order-line" key={p.id}><ProductImage product={p}/><div><b>{p.name}</b><small>{money(p.price)}</small><div className="quantity"><button onClick={() => removeOne(p.id)}><Icon name="minus" size={13}/></button><span>{cart[p.id]}</span><button onClick={() => add(p.id)}><Icon name="plus" size={13}/></button></div></div><strong>{money(p.price * cart[p.id])}</strong></div>) : <div className="empty-cart"><span><Icon name="cart" size={28}/></span><h4>Keranjang masih kosong</h4><p>Pilih produk untuk mulai membuat pesanan.</p></div>}</div>
      <div className="order-total"><div><span>Subtotal</span><b>{money(total)}</b></div><div><span>Pajak</span><b>Termasuk</b></div><div className="grand"><span>Total</span><strong>{money(total)}</strong></div><Button className="full" onClick={() => setScreen('cart')} >Tinjau pesanan</Button></div>
    </aside>
  </div>
}

function ProductDetail({ product, add, count, setScreen }: { product: typeof products[number]; add: (id: number) => void; count: number; setScreen: (s: Screen) => void }) {
  return <div className="page">
    <button className="back-link" onClick={() => setScreen('transactions')}><Icon name="arrow"/> Kembali ke produk</button>
    <div className="product-detail">
      <div className="detail-image"><ProductImage product={product} large/><span className="badge success">Tersedia</span></div>
      <section className="detail-content"><p className="eyebrow">{product.category}</p><h2>{product.name}</h2><p className="sku">SKU · {product.sku}</p><h3>{money(product.price)}</h3>
        <div className="detail-stats"><div><small>Stok tersedia</small><b>{product.stock} unit</b></div><div><small>Terjual bulan ini</small><b>147 unit</b></div></div>
        <div className="description"><h4>Deskripsi produk</h4><p>{product.description}</p></div>
        <div className="detail-actions"><Button icon="cart" onClick={() => {add(product.id); setScreen('cart')}}>Tambahkan ke keranjang {count > 0 && `· ${count + 1}`}</Button><Button variant="secondary" onClick={() => setScreen('transactions')}>Lanjut pilih produk</Button></div>
      </section>
    </div>
  </div>
}

function Cart({ cart, add, removeOne, removeAll, setScreen }: { cart: Record<number, number>; add: (id: number) => void; removeOne: (id: number) => void; removeAll: (id: number) => void; setScreen: (s: Screen) => void }) {
  const lines = products.filter(p => cart[p.id])
  const total = lines.reduce((s,p) => s + p.price * cart[p.id], 0)
  return <div className="page narrow-page">
    <button className="back-link" onClick={() => setScreen('transactions')}><Icon name="arrow"/> Lanjut pilih produk</button>
    <div className="checkout-grid">
      <section className="panel cart-panel"><div className="panel-head"><div><h2>Keranjang belanja</h2><p>{lines.reduce((s,p) => s + cart[p.id], 0)} item dalam pesanan</p></div></div>
        {lines.length ? <div className="cart-lines">{lines.map(p => <div className="cart-line" key={p.id}><ProductImage product={p}/><div className="cart-product"><b>{p.name}</b><small>{p.sku}</small><strong>{money(p.price)}</strong></div><div className="quantity"><button onClick={() => removeOne(p.id)}><Icon name="minus" size={15}/></button><span>{cart[p.id]}</span><button onClick={() => add(p.id)}><Icon name="plus" size={15}/></button></div><b className="line-total">{money(p.price * cart[p.id])}</b><button className="trash-button" onClick={() => removeAll(p.id)} aria-label={`Hapus ${p.name}`}><Icon name="trash" size={18}/></button></div>)}</div> : <div className="empty-cart large"><span><Icon name="cart" size={30}/></span><h4>Belum ada produk</h4><p>Tambahkan produk dari halaman transaksi.</p><Button onClick={() => setScreen('transactions')}>Pilih produk</Button></div>}
      </section>
      <Summary total={total} button="Lanjut ke pembayaran" disabled={!lines.length} onClick={() => setScreen('payment')}/>
    </div>
  </div>
}

function Summary({ total, button, onClick, disabled = false }: { total: number; button: string; onClick: () => void; disabled?: boolean }) {
  return <aside className="panel checkout-summary"><h3>Ringkasan pesanan</h3><div><span>Subtotal</span><b>{money(total)}</b></div><div><span>Diskon</span><b>Rp 0</b></div><div><span>Pajak</span><b>Termasuk</b></div><hr/><div className="summary-total"><span>Total pembayaran</span><strong>{money(total)}</strong></div><button disabled={disabled} className="button button-primary full" onClick={onClick}>{button}</button><small>Harga sudah termasuk pajak yang berlaku</small></aside>
}

function Payment({ cart, setScreen }: { cart: Record<number, number>; setScreen: (s: Screen) => void }) {
  const [method, setMethod] = useState('Tunai')
  const total = products.reduce((s,p) => s + p.price * (cart[p.id] || 0), 0)
  const [received, setReceived] = useState(Math.ceil(total / 50000) * 50000 || 100000)
  const methods = [{name:'Tunai',icon:'wallet' as IconName,desc:'Pembayaran uang tunai'},{name:'QRIS',icon:'qr' as IconName,desc:'Pindai kode QR'},{name:'Transfer',icon:'bank' as IconName,desc:'Transfer bank'}]
  return <div className="page narrow-page">
    <button className="back-link" onClick={() => setScreen('cart')}><Icon name="arrow"/> Kembali ke keranjang</button>
    <div className="checkout-grid">
      <section className="panel payment-panel"><div className="panel-head"><div><h2>Pembayaran</h2><p>Pilih metode pembayaran pelanggan</p></div></div>
        <div className="payment-methods">{methods.map(m => <button key={m.name} className={method === m.name ? 'active' : ''} onClick={() => setMethod(m.name)}><span><Icon name={m.icon}/></span><div><b>{m.name}</b><small>{m.desc}</small></div><i>{method === m.name && <Icon name="check" size={14}/>}</i></button>)}</div>
        {method === 'Tunai' ? <div className="cash-box"><label>Jumlah uang diterima<div className="money-input"><span>Rp</span><input type="number" value={received} onChange={e => setReceived(Number(e.target.value))}/></div></label><div className="quick-cash">{[50000,100000,150000,200000].map(v => <button key={v} onClick={() => setReceived(v)}>{money(v).replace('Rp ','')}</button>)}</div><div className="change-row"><span>Kembalian</span><strong>{money(Math.max(0, received-total))}</strong></div></div> : <div className="digital-box"><span><Icon name={method === 'QRIS' ? 'qr' : 'bank'} size={34}/></span><h4>{method === 'QRIS' ? 'QRIS siap dipindai' : 'Menunggu transfer bank'}</h4><p>{method === 'QRIS' ? 'Kode QR akan ditampilkan setelah pembayaran diproses.' : 'Pastikan nominal transfer sesuai dengan total pembayaran.'}</p></div>}
      </section>
      <Summary total={total} button={`Bayar · ${money(total)}`} onClick={() => setScreen('receipt')}/>
    </div>
  </div>
}

function Receipt({ cart, setScreen, clear }: { cart: Record<number, number>; setScreen: (s: Screen) => void; clear: () => void }) {
  const lines = products.filter(p => cart[p.id])
  const total = lines.reduce((s,p) => s + p.price * cart[p.id], 0)
  return <div className="page receipt-page"><div className="success-block"><span><Icon name="check" size={32}/></span><p className="eyebrow">Pembayaran berhasil</p><h2>Transaksi selesai</h2><p>Pesanan telah dibayar dan tercatat dalam laporan.</p></div>
    <section className="receipt">
      <div className="receipt-store"><Logo/><p>Kopi Senja · Cabang Utama<br/>Jl. Kemang Raya No. 24, Jakarta</p></div>
      <div className="receipt-meta"><div><span>No. transaksi</span><b>#KK-1029</b></div><div><span>Tanggal</span><b>14 Mei 2024, 10:58</b></div><div><span>Kasir</span><b>Andi Ramadhan</b></div></div>
      <div className="receipt-lines">{lines.map(p => <div key={p.id}><span><b>{p.name}</b><small>{cart[p.id]} × {money(p.price)}</small></span><strong>{money(cart[p.id]*p.price)}</strong></div>)}</div>
      <div className="receipt-totals"><div><span>Subtotal</span><b>{money(total)}</b></div><div><span>Pajak</span><b>Termasuk</b></div><div className="grand"><span>Total</span><strong>{money(total)}</strong></div><div><span>Uang diterima</span><b>{money(Math.ceil(total/50000)*50000)}</b></div><div><span>Kembalian</span><b>{money(Math.ceil(total/50000)*50000-total)}</b></div></div>
      <p className="receipt-thanks">Terima kasih telah berbelanja<br/><b>Kopi Senja</b></p>
    </section>
    <div className="receipt-actions"><Button variant="secondary" icon="printer">Cetak struk</Button><Button onClick={() => {clear(); setScreen('dashboard')}}>Kembali ke dashboard</Button></div>
  </div>
}

function Reports() {
  const reportRows = [...recent, { id: '#KK-1024', time: '08:58', items: '4 item', method: 'QRIS', total: 76000, status: 'Berhasil' }]
  return <div className="page">
    <div className="report-toolbar"><div className="date-filter"><span>01 Mei 2024</span><small>sampai</small><span>14 Mei 2024</span></div><Button variant="secondary" icon="download">Ekspor laporan</Button></div>
    <div className="stats-grid report-stats"><StatCard label="Total pendapatan" value="Rp 48.620.000" change="+14,8% dari periode lalu" icon="chart"/><StatCard label="Jumlah transaksi" value="1.284" change="+92 transaksi" icon="sale" tone="sage"/><StatCard label="Rata-rata transaksi" value="Rp 37.866" change="+4,2% peningkatan" icon="wallet" tone="amber"/></div>
    <div className="report-grid"><section className="panel chart-panel"><div className="panel-head"><div><h3>Tren pendapatan</h3><p>Pendapatan harian selama periode terpilih</p></div><span className="badge success">+14,8%</span></div>
      <div className="line-chart"><div className="chart-y"><span>6 jt</span><span>4 jt</span><span>2 jt</span><span>0</span></div><div className="line-area"><svg viewBox="0 0 600 210" preserveAspectRatio="none"><defs><linearGradient id="fade" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#397354" stopOpacity=".18"/><stop offset="1" stopColor="#397354" stopOpacity="0"/></linearGradient></defs><path className="area" d="M0 175 C60 155 70 120 130 135 S210 85 270 105 S355 35 410 70 S490 55 600 20 L600 210 L0 210Z"/><path className="trend" d="M0 175 C60 155 70 120 130 135 S210 85 270 105 S355 35 410 70 S490 55 600 20"/></svg><div className="x-labels"><span>1 Mei</span><span>4 Mei</span><span>7 Mei</span><span>10 Mei</span><span>14 Mei</span></div></div></div>
    </section><section className="panel revenue-card"><p>Ringkasan pendapatan</p><h3>Rp 48.620.000</h3><div><span>Penjualan kotor</span><b>Rp 50.140.000</b></div><div><span>Diskon</span><b>- Rp 1.520.000</b></div><div><span>Produk terjual</span><b>2.438 item</b></div><div><span>Produk terlaris</span><b>Kopi Susu Aren</b></div></section></div>
    <section className="panel transactions-panel"><div className="panel-head"><div><h3>Riwayat transaksi</h3><p>1.284 transaksi pada periode ini</p></div><div className="search compact"><Icon name="search"/><input placeholder="Cari transaksi"/></div></div><TransactionTable rows={reportRows}/></section>
  </div>
}

function SettingsPage({ setScreen }: { setScreen: (s: Screen) => void }) {
  const [active, setActive] = useState('Toko')
  const menu = [{name:'Toko',icon:'store' as IconName},{name:'Profil pengguna',icon:'user' as IconName},{name:'Manajemen produk',icon:'box' as IconName},{name:'Manajemen pengguna',icon:'users' as IconName},{name:'Preferensi aplikasi',icon:'sliders' as IconName}]
  return <div className="page settings-layout">
    <aside className="settings-nav">{menu.map(m => <button key={m.name} onClick={() => setActive(m.name)} className={active === m.name ? 'active' : ''}><Icon name={m.icon}/><span>{m.name}</span><Icon name="chevron" size={15}/></button>)}<button className="logout-setting" onClick={() => setScreen('login')}><Icon name="logout"/><span>Keluar dari akun</span></button></aside>
    <section className="panel settings-content"><div className="panel-head"><div><h2>{active === 'Toko' ? 'Informasi toko' : active}</h2><p>{active === 'Toko' ? 'Perbarui informasi yang muncul pada struk dan laporan.' : 'Kelola pengaturan dan akses untuk kebutuhan bisnis Anda.'}</p></div></div>
      {active === 'Toko' ? <form className="settings-form" onSubmit={e => e.preventDefault()}>
        <div className="store-photo"><span><Icon name="store" size={28}/></span><div><b>Logo toko</b><small>PNG atau JPG, maksimal 2 MB</small><Button variant="secondary">Ubah logo</Button></div></div>
        <div className="form-grid"><label>Nama toko<input defaultValue="Kopi Senja"/></label><label>Nomor telepon<input defaultValue="021 555 0188"/></label><label className="span-2">Alamat toko<textarea defaultValue="Jl. Kemang Raya No. 24, Jakarta Selatan"/></label><label>Email bisnis<input defaultValue="halo@kopisenja.id"/></label><label>NPWP <input defaultValue="01.234.567.8-901.000"/></label></div>
        <div className="settings-save"><Button variant="secondary">Batalkan</Button><Button>Simpan perubahan</Button></div>
      </form> : <div className="settings-placeholder"><span><Icon name={menu.find(m => m.name === active)?.icon || 'settings'} size={30}/></span><h3>{active}</h3><p>Pengaturan {active.toLowerCase()} siap disesuaikan dengan kebutuhan operasional toko Anda.</p><Button>Simpan pengaturan</Button></div>}
    </section>
  </div>
}

export default function App() {
  const [screen, setScreen] = useState<Screen>('splash')
  const [selectedId, setSelectedId] = useState(1)
  const [cart, setCart] = useState<Record<number, number>>({1: 1, 4: 1})
  const add = (id: number) => setCart(c => ({...c, [id]: (c[id] || 0) + 1}))
  const removeOne = (id: number) => setCart(c => { const next = {...c}; if ((next[id] || 0) <= 1) delete next[id]; else next[id]--; return next })
  const removeAll = (id: number) => setCart(c => { const next = {...c}; delete next[id]; return next })
  const cartCount = useMemo(() => Object.values(cart).reduce((a,b) => a+b,0), [cart])

  if (screen === 'splash') return <Splash onDone={() => setScreen('login')}/>
  if (screen === 'login' || screen === 'register') return <Auth mode={screen} setScreen={setScreen}/>

  const content = {
    dashboard: <Dashboard setScreen={setScreen}/>,
    transactions: <Transactions cart={cart} add={add} removeOne={removeOne} setScreen={setScreen} setSelected={setSelectedId}/>,
    product: <ProductDetail product={products.find(p => p.id === selectedId)!} add={add} count={cart[selectedId] || 0} setScreen={setScreen}/>,
    cart: <Cart cart={cart} add={add} removeOne={removeOne} removeAll={removeAll} setScreen={setScreen}/>,
    payment: <Payment cart={cart} setScreen={setScreen}/>,
    receipt: <Receipt cart={cart} setScreen={setScreen} clear={() => setCart({})}/>,
    reports: <Reports/>,
    settings: <SettingsPage setScreen={setScreen}/>,
  } as Partial<Record<Screen, React.ReactNode>>
  const headers: Record<string, [string,string?]> = {
    dashboard: ['Dashboard','Ringkasan aktivitas toko'],
    transactions: ['Transaksi','Pilih produk dan buat pesanan'],
    product: ['Detail produk','Informasi lengkap produk'],
    cart: ['Keranjang','Tinjau pesanan pelanggan'],
    payment: ['Pembayaran','Selesaikan transaksi'],
    receipt: ['Struk transaksi','Bukti pembayaran'],
    reports: ['Laporan penjualan','Pantau performa bisnis'],
    settings: ['Pengaturan','Kelola toko dan akun'],
  }
  return <Shell screen={screen} setScreen={setScreen} title={headers[screen][0]} subtitle={headers[screen][1]} cartCount={cartCount}>{content[screen]}</Shell>
}
