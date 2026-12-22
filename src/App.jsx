
import React, { useEffect, useMemo, useState } from "react";
import { supabase } from "./lib/supabase";
import {
  ShoppingBag, Heart, Search, Menu, X, Plus, Minus, Trash2,
  MessageCircle, MapPin, Package, Pencil, LayoutDashboard,
  LogOut, ArrowRight, Sparkles, ShieldCheck, Truck, CreditCard
} from "lucide-react";
import "./styles.css";

const SHOP_NAME = "YEPPO";
const SHOP_ADDRESS =
  "Jl. Ukong Sutaatmaja No.51, Karanganyar, Kec. Subang, Kabupaten Subang, Jawa Barat";
const WHATSAPP = "62895634569720";
const WA_LINK = `https://wa.me/${WHATSAPP}`;
const MAP_LINK =
  "https://www.google.com/maps/search/?api=1&query=" +
  encodeURIComponent(SHOP_ADDRESS);

const initialProducts = [
  { id: 1, name: "Low pH Gentle Jelly Cleanser", brand: "Somethinc", category: "Facial Wash", price: 89000, description: "Pembersih wajah lembut untuk membersihkan kotoran sehari-hari.", image: "https://images.unsplash.com/photo-1556229010-6c3f2c9ca5f8?w=700", tag: "Best Seller" },
  { id: 2, name: "Lightening Gentle Wash", brand: "Wardah", category: "Facial Wash", price: 28000, description: "Sabun wajah untuk membersihkan kulit dengan lembut.", image: "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=700", tag: "Popular" },
  { id: 3, name: "Bright Stuff Face Wash", brand: "Emina", category: "Facial Wash", price: 23000, description: "Pembersih wajah untuk rutinitas perawatan harian.", image: "https://images.unsplash.com/photo-1601049541289-9b1b7bbbfe19?w=700", tag: "" },
  { id: 4, name: "Supple Power Hyaluronic9+ Toner", brand: "Somethinc", category: "Toner", price: 115000, description: "Toner untuk membantu menjaga kelembapan kulit.", image: "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=700", tag: "Best Seller" },
  { id: 5, name: "Lightening Face Toner", brand: "Wardah", category: "Toner", price: 35000, description: "Toner ringan untuk melengkapi perawatan wajah.", image: "https://images.unsplash.com/photo-1571781926291-c477ebfd024b?w=700", tag: "" },
  { id: 6, name: "10% Niacinamide + Moisture Beet Serum", brand: "Somethinc", category: "Serum", price: 115000, description: "Serum untuk membantu merawat tampilan kulit.", image: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=700", tag: "Best Seller" },
  { id: 7, name: "Your Skin Bae Vitamin C Serum", brand: "Avoskin", category: "Serum", price: 139000, description: "Serum vitamin C untuk rutinitas perawatan kulit.", image: "https://images.unsplash.com/photo-1601049541289-9b1b7bbbfe19?w=700", tag: "" },
  { id: 8, name: "Hyalucera Serum", brand: "The Originote", category: "Serum", price: 42000, description: "Serum untuk membantu menjaga kelembapan kulit.", image: "https://images.unsplash.com/photo-1611930022073-b7a4ba5fcccd?w=700", tag: "Popular" },
  { id: 9, name: "Hyalucera Moisturizer", brand: "The Originote", category: "Moisturizer", price: 42000, description: "Pelembap wajah untuk pemakaian sehari-hari.", image: "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=700", tag: "Best Seller" },
  { id: 10, name: "Hydra Rose Gel to Foam Moisturizer", brand: "Wardah", category: "Moisturizer", price: 78000, description: "Pelembap untuk membantu merawat kelembapan kulit.", image: "https://images.unsplash.com/photo-1556229010-6c3f2c9ca5f8?w=700", tag: "" },
  { id: 11, name: "5X Ceramide Barrier Moisture Gel", brand: "Skintific", category: "Moisturizer", price: 139000, description: "Pelembap untuk membantu merawat skin barrier.", image: "https://images.unsplash.com/photo-1611930022073-b7a4ba5fcccd?w=700", tag: "Popular" },
  { id: 12, name: "Hydramax-C Sunscreen SPF 50", brand: "Azarine", category: "Sunscreen", price: 65000, description: "Sunscreen untuk melengkapi perlindungan kulit harian.", image: "https://images.unsplash.com/photo-1556228720-195a672e8a03?w=700", tag: "Best Seller" },
  { id: 13, name: "UV Shield Aqua Fresh Essence SPF 50", brand: "Wardah", category: "Sunscreen", price: 65000, description: "Tabir surya untuk pemakaian sehari-hari.", image: "https://images.unsplash.com/photo-1556229010-6c3f2c9ca5f8?w=700", tag: "" },
  { id: 14, name: "Sun Battle SPF 30", brand: "Emina", category: "Sunscreen", price: 32000, description: "Sunscreen praktis untuk aktivitas harian.", image: "https://images.unsplash.com/photo-1601049541289-9b1b7bbbfe19?w=700", tag: "" },
  { id: 15, name: "Bright Stuff Sheet Mask", brand: "Emina", category: "Masker Wajah", price: 15000, description: "Masker lembaran untuk perawatan wajah.", image: "https://images.unsplash.com/photo-1596755389378-c31d21fd1273?w=700", tag: "" },
  { id: 16, name: "Hydra Bomb Tissue Mask", brand: "Garnier", category: "Masker Wajah", price: 18000, description: "Masker wajah untuk membantu melembapkan kulit.", image: "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=700", tag: "Popular" },
  { id: 17, name: "Mattedorable Lip Cream", brand: "Hanasui", category: "Makeup", price: 32000, description: "Lip cream untuk melengkapi tampilan makeup.", image: "https://images.unsplash.com/photo-1586495777744-4413f21062fa?w=700", tag: "Best Seller" },
  { id: 18, name: "Creamatte Lip Cream", brand: "Emina", category: "Makeup", price: 55000, description: "Lip cream dengan tampilan matte.", image: "https://images.unsplash.com/photo-1631214524020-7e18db9a8f92?w=700", tag: "" },
  { id: 19, name: "Powerstay Matte Powder", brand: "Make Over", category: "Makeup", price: 125000, description: "Bedak untuk membantu menyempurnakan tampilan makeup.", image: "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=700", tag: "" },
  { id: 20, name: "Colorfit Velvet Matte Cushion", brand: "Wardah", category: "Makeup", price: 105000, description: "Cushion untuk tampilan complexion sehari-hari.", image: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=700", tag: "Popular" },
  { id: 21, name: "Jolly Fragrance Body Lotion", brand: "Scarlett", category: "Body Care", price: 75000, description: "Body lotion untuk perawatan kulit tubuh.", image: "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=700", tag: "" },
  { id: 22, name: "Herbal Body Scrub", brand: "Herborist", category: "Body Care", price: 35000, description: "Body scrub untuk perawatan kulit tubuh.", image: "https://images.unsplash.com/photo-1601049541289-9b1b7bbbfe19?w=700", tag: "" },
  { id: 23, name: "Hair Energy Vitamin", brand: "Makarizo", category: "Hair Care", price: 45000, description: "Vitamin rambut untuk perawatan rambut sehari-hari.", image: "https://images.unsplash.com/photo-1527799820374-dcf8d9d4a388?w=700", tag: "" },
  { id: 24, name: "Hair Vitamin Smooth & Silky", brand: "Ellips", category: "Hair Care", price: 18000, description: "Vitamin rambut untuk membantu merawat rambut.", image: "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=700", tag: "Popular" }
];

const rupiah = (number) =>
  new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0
  }).format(number || 0);

function readStorage(key, fallback) {
  try {
    const saved = localStorage.getItem(key);
    return saved ? JSON.parse(saved) : fallback;
  } catch {
    return fallback;
  }
}

const emptyForm = {
  name: "",
  brand: "",
  category: "Facial Wash",
  price: "",
  description: "",
  image: "",
  tag: ""
};

export default function App() {
  const [products, setProducts] = useState(() =>
    readStorage("yeppo-products-v2", initialProducts)
  );
  const [loadingProducts, setLoadingProducts] = useState(true);
  const [databaseError, setDatabaseError] = useState("");
  const [cart, setCart] = useState(() => readStorage("yeppo-cart", []));
  const [favorites, setFavorites] = useState(() =>
    readStorage("yeppo-favorites", [])
  );

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("Semua");
  const [page, setPage] = useState("home");
  const [mobileMenu, setMobileMenu] = useState(false);
  const [showFavorites, setShowFavorites] = useState(false);
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [notice, setNotice] = useState("");
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(emptyForm);
  const [customer, setCustomer] = useState({
    name: "", phone: "", address: "", note: ""
  });

  // Admin authentication
  const [session, setSession] = useState(null);
  const [authLoading, setAuthLoading] = useState(true);
  const [adminAllowed, setAdminAllowed] = useState(false);
  const [adminCheckLoading, setAdminCheckLoading] = useState(false);
  const [loginEmail, setLoginEmail] = useState("");
  const [loginPassword, setLoginPassword] = useState("");
  const [uploadingImage, setUploadingImage] = useState(false);
  const [savingProduct, setSavingProduct] = useState(false);

  async function loadProducts() {
    setLoadingProducts(true);
    setDatabaseError("");

    const { data, error } = await supabase
      .from("products")
      .select("*")
      .order("id", { ascending: true });

    if (error) {
      console.error("Supabase products:", error);
      setDatabaseError(error.message);
      setLoadingProducts(false);
      return;
    }

    setProducts(data || []);
    localStorage.setItem("yeppo-products-v2", JSON.stringify(data || []));
    setLoadingProducts(false);
  }

  // Ambil produk dari Supabase
  useEffect(() => {
    let active = true;

    async function initialLoad() {
      setLoadingProducts(true);

      const { data, error } = await supabase
        .from("products")
        .select("*")
        .order("id", { ascending: true });

      if (!active) return;

      if (error) {
        console.error("Supabase products:", error);
        setDatabaseError(error.message);
      } else {
        setProducts(data || []);
        localStorage.setItem(
          "yeppo-products-v2",
          JSON.stringify(data || [])
        );
      }

      setLoadingProducts(false);
    }

    initialLoad();
    return () => { active = false; };
  }, []);

  // Cek sesi login Supabase
  useEffect(() => {
    let active = true;

    async function getSession() {
      const { data, error } = await supabase.auth.getSession();

      if (!active) return;

      if (error) setNotice(error.message);

      setSession(data?.session || null);
      setAuthLoading(false);
    }

    getSession();

    const {
      data: { subscription }
    } = supabase.auth.onAuthStateChange((_event, nextSession) => {
      setSession(nextSession);
    });

    return () => {
      active = false;
      subscription.unsubscribe();
    };
  }, []);

  // Periksa apakah akun terdaftar sebagai admin
  useEffect(() => {
    let active = true;

    async function checkAdmin() {
      if (!session?.user?.id) {
        setAdminAllowed(false);
        setAdminCheckLoading(false);
        return;
      }

      setAdminCheckLoading(true);

      const { data, error } = await supabase
        .from("admin_users")
        .select("user_id")
        .eq("user_id", session.user.id)
        .maybeSingle();
      console.log("ADMIN CHECK:", {
  userId: session.user.id,
  data,
  error
});

      if (active) {
        setAdminAllowed(!error && !!data);
        setAdminCheckLoading(false);
      }
    }

    checkAdmin();

    return () => { active = false; };
  }, [session]);

  // URL khusus untuk membuka halaman login admin
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);

    if (params.get("admin") === "1") {
      setPage("admin");
      setShowFavorites(false);
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("yeppo-cart", JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem("yeppo-favorites", JSON.stringify(favorites));
  }, [favorites]);

  useEffect(() => {
    if (!notice) return;

    const timer = setTimeout(() => setNotice(""), 3500);
    return () => clearTimeout(timer);
  }, [notice]);

  const categories = useMemo(
    () => [
      "Semua",
      ...new Set(products.map((item) => item.category).filter(Boolean))
    ],
    [products]
  );

  const filteredProducts = useMemo(() => {
    return products.filter((item) => {
      const keyword = search.toLowerCase();

      const matchesSearch =
        (item.name || "").toLowerCase().includes(keyword) ||
        (item.brand || "").toLowerCase().includes(keyword) ||
        (item.category || "").toLowerCase().includes(keyword);

      const matchesCategory =
        category === "Semua" || item.category === category;

      const matchesFavorites =
        !showFavorites || favorites.includes(item.id);

      return matchesSearch && matchesCategory && matchesFavorites;
    });
  }, [products, search, category, showFavorites, favorites]);

  const cartCount = cart.reduce(
    (sum, item) => sum + item.quantity, 0
  );

  const cartTotal = cart.reduce(
    (sum, item) => sum + item.price * item.quantity, 0
  );

  function addToCart(product) {
    setCart((old) => {
      const found = old.find((item) => item.id === product.id);

      if (found) {
        return old.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }

      return [...old, { ...product, quantity: 1 }];
    });

    setNotice(`${product.name} ditambahkan ke keranjang`);
  }

  function changeQuantity(id, amount) {
    setCart((old) =>
      old
        .map((item) =>
          item.id === id
            ? { ...item, quantity: item.quantity + amount }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  }

  function toggleFavorite(id) {
    setFavorites((old) =>
      old.includes(id)
        ? old.filter((item) => item !== id)
        : [...old, id]
    );
  }

  function goHome() {
    setPage("home");
    setShowFavorites(false);
    setMobileMenu(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function openAdmin() {
    setPage("admin");
    setShowFavorites(false);
    setMobileMenu(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function resetProductForm() {
    setForm(emptyForm);
    setEditing(null);
  }

  function startEdit(product) {
    setEditing(product.id);

    setForm({
      name: product.name || "",
      brand: product.brand || "",
      category: product.category || "Facial Wash",
      price: String(product.price ?? ""),
      description: product.description || "",
      image: product.image || "",
      tag: product.tag || ""
    });

    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  async function handleAdminLogin(event) {
    event.preventDefault();

    const { error } = await supabase.auth.signInWithPassword({
      email: loginEmail.trim(),
      password: loginPassword
    });

    if (error) {
      setNotice("Login gagal: " + error.message);
      return;
    }

    setLoginPassword("");
    setNotice("Login berhasil. Memeriksa akses admin...");
  }

  async function handleAdminLogout() {
    const { error } = await supabase.auth.signOut();

    if (error) {
      setNotice("Gagal logout: " + error.message);
      return;
    }

    setAdminAllowed(false);
    setPage("home");
    resetProductForm();
    setNotice("Berhasil logout.");
  }

  async function uploadProductImage(event) {
    const file = event.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      setNotice("File harus berupa gambar.");
      event.target.value = "";
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      setNotice("Ukuran gambar maksimal 5 MB.");
      event.target.value = "";
      return;
    }

    setUploadingImage(true);

    const safeName = `${Date.now()}-${file.name.replace(
      /[^a-zA-Z0-9._-]/g, "-"
    )}`;

    const { error } = await supabase.storage
      .from("produk")
      .upload(safeName, file, {
        upsert: false,
        contentType: file.type
      });

    if (error) {
      setNotice("Upload gagal: " + error.message);
      setUploadingImage(false);
      event.target.value = "";
      return;
    }

    const { data } = supabase.storage
      .from("produk")
      .getPublicUrl(safeName);

    setForm((old) => ({ ...old, image: data.publicUrl }));
    setUploadingImage(false);
    setNotice("Foto produk berhasil diupload.");
    event.target.value = "";
  }

  async function saveProduct(event) {
    event.preventDefault();

    if (!session || !adminAllowed) {
      setNotice("Kamu tidak memiliki akses admin.");
      return;
    }

    if (!form.name.trim() || !form.price || Number(form.price) <= 0) {
      setNotice("Nama dan harga produk wajib diisi dengan benar.");
      return;
    }

    const payload = {
      name: form.name.trim(),
      brand: form.brand.trim(),
      category: form.category,
      price: Number(form.price),
      description: form.description.trim(),
      image: form.image.trim(),
      tag: form.tag.trim()
    };

    setSavingProduct(true);

    const wasEditing = editing !== null;

    const result = wasEditing
      ? await supabase
          .from("products")
          .update(payload)
          .eq("id", editing)
      : await supabase
          .from("products")
          .insert([payload]);

    if (result.error) {
      setNotice("Gagal menyimpan produk: " + result.error.message);
      setSavingProduct(false);
      return;
    }

    await loadProducts();
    resetProductForm();
    setSavingProduct(false);

    setNotice(
      wasEditing
        ? "Produk berhasil diperbarui."
        : "Produk berhasil ditambahkan."
    );
  }

  async function deleteProduct(id) {
    if (!session || !adminAllowed) {
      setNotice("Kamu tidak memiliki akses admin.");
      return;
    }

    if (!window.confirm("Yakin ingin menghapus produk ini?")) return;

    const { error } = await supabase
      .from("products")
      .delete()
      .eq("id", id);

    if (error) {
      setNotice("Gagal menghapus produk: " + error.message);
      return;
    }

    await loadProducts();
    setNotice("Produk berhasil dihapus.");
  }

  function sendOrder() {
    if (
      !customer.name.trim() ||
      !customer.phone.trim() ||
      !customer.address.trim()
    ) {
      setNotice("Isi nama, nomor WhatsApp, dan alamat pengiriman dulu");
      return;
    }

    if (!cart.length) {
      setNotice("Keranjang masih kosong");
      return;
    }

    const lines = cart.map(
      (item) =>
        `- ${item.name} x${item.quantity} = ${rupiah(
          item.price * item.quantity
        )}`
    );

    const message = [
      "Halo YEPPO, saya mau pesan:",
      "",
      ...lines,
      "",
      `Total: ${rupiah(cartTotal)}`,
      "",
      `Nama: ${customer.name}`,
      `WhatsApp: ${customer.phone}`,
      `Alamat: ${customer.address}`,
      `Catatan: ${customer.note || "-"}`,
      "",
      "Mohon info ketersediaan dan cara pembayarannya. Terima kasih."
    ].join("\n");

    window.open(
      `${WA_LINK}?text=${encodeURIComponent(message)}`,
      "_blank",
      "noopener,noreferrer"
    );
  }

  return (
    <div className="yeppo-app">
      <div className="announcement">
        <Sparkles size={14} />
        Beauty essentials, made for your everyday glow
      </div>

      <header className="site-header">
        <button
          className="icon-button mobile-toggle"
          onClick={() => setMobileMenu(!mobileMenu)}
          aria-label="Menu"
        >
          {mobileMenu ? <X /> : <Menu />}
        </button>

        <button className="brand-logo" onClick={goHome}>
          {SHOP_NAME}<span>.</span>
          <small>BEAUTY STORE</small>
        </button>

        <nav className={mobileMenu ? "main-nav nav-open" : "main-nav"}>
          <button onClick={goHome}>Beranda</button>

          <button onClick={() => {
            setPage("home");
            setShowFavorites(false);
            document.getElementById("products")?.scrollIntoView({
              behavior: "smooth"
            });
            setMobileMenu(false);
          }}>
            Produk
          </button>

          <button onClick={() => {
            document.getElementById("about")?.scrollIntoView({
              behavior: "smooth"
            });
            setMobileMenu(false);
          }}>
            Tentang
          </button>

          <button onClick={() => {
            document.getElementById("contact")?.scrollIntoView({
              behavior: "smooth"
            });
            setMobileMenu(false);
          }}>
            Kontak
          </button>
        </nav>

        <div className="header-actions">
          <button
            className="icon-button"
            onClick={() => {
              setPage("home");
              setShowFavorites(!showFavorites);
            }}
            aria-label="Favorit"
          >
            <Heart />
            {favorites.length > 0 && (
              <span className="count-dot">{favorites.length}</span>
            )}
          </button>

          <button
            className="icon-button cart-trigger"
            onClick={() => setPage("cart")}
            aria-label="Keranjang"
          >
            <ShoppingBag />
            {cartCount > 0 && (
              <span className="count-dot">{cartCount}</span>
            )}
          </button>
        </div>
      </header>

      {page === "admin" ? (
        <main className="admin-page">
          {authLoading ? (
            <div className="empty-state">
              <p>Memeriksa login admin...</p>
            </div>
          ) : !session ? (
            <section className="admin-panel admin-login-card">
              <span className="eyebrow">YEPPO MANAGEMENT</span>
              <h1>Login Admin</h1>
              <p>Masuk menggunakan akun admin YEPPO.</p>

              <form className="admin-login-form" onSubmit={handleAdminLogin}>
                <label>
                  Email Admin
                  <input
                    type="email"
                    value={loginEmail}
                    onChange={(e) => setLoginEmail(e.target.value)}
                    placeholder="email admin"
                    required
                  />
                </label>

                <label>
                  Password
                  <input
                    type="password"
                    value={loginPassword}
                    onChange={(e) => setLoginPassword(e.target.value)}
                    placeholder="Password admin"
                    required
                  />
                </label>

                <button className="btn btn-primary full-btn" type="submit">
                  Login Admin
                </button>
              </form>

              <button className="text-link" onClick={goHome}>
                Kembali ke toko
              </button>
            </section>
          ) : adminCheckLoading ? (
            <div className="empty-state">
              <p>Memeriksa hak akses admin...</p>
            </div>
          ) : !adminAllowed ? (
            <section
              className="admin-panel"
              style={{ maxWidth: 480, margin: "50px auto" }}
            >
              <h2>Akses Ditolak</h2>
              <p>
                Akun ini belum terdaftar sebagai admin YEPPO atau izin baca
                admin_users bermasalah.
              </p>
              <button className="btn btn-outline" onClick={handleAdminLogout}>
                <LogOut size={16} /> Logout
              </button>
            </section>
          ) : (
            <>
              <div className="admin-heading">
                <div>
                  <span className="eyebrow">YEPPO MANAGEMENT</span>
                  <h1>Dashboard Admin</h1>
                  <p>Kelola katalog produk toko YEPPO.</p>
                </div>

                <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
                  <button className="btn btn-outline" onClick={goHome}>
                    Kembali ke toko
                  </button>
                  <button
                    className="btn btn-outline"
                    onClick={handleAdminLogout}
                  >
                    <LogOut size={16} /> Logout
                  </button>
                </div>
              </div>

              <div className="stats-grid">
                <div className="stat-card">
                  <Package />
                  <span>Total Produk</span>
                  <strong>{products.length}</strong>
                </div>
                <div className="stat-card">
                  <Heart />
                  <span>Total Favorit</span>
                  <strong>{favorites.length}</strong>
                </div>
                <div className="stat-card">
                  <ShoppingBag />
                  <span>Item Keranjang</span>
                  <strong>{cartCount}</strong>
                </div>
                <div className="stat-card">
                  <CreditCard />
                  <span>Nilai Keranjang</span>
                  <strong>{rupiah(cartTotal)}</strong>
                </div>
              </div>

              <section className="admin-panel">
                <div className="panel-title">
                  <div>
                    <span className="eyebrow">PRODUCT MANAGEMENT</span>
                    <h2>
                      {editing !== null ? "Edit Produk" : "Tambah Produk"}
                    </h2>
                  </div>
                </div>

                <form className="product-form" onSubmit={saveProduct}>
                  <label>
                    Nama Produk
                    <input
                      value={form.name}
                      onChange={(e) =>
                        setForm({ ...form, name: e.target.value })
                      }
                      placeholder="Contoh: Facial Wash"
                      required
                    />
                  </label>

                  <label>
                    Brand
                    <input
                      value={form.brand}
                      onChange={(e) =>
                        setForm({ ...form, brand: e.target.value })
                      }
                      placeholder="Contoh: Somethinc"
                    />
                  </label>

                  <label>
                    Kategori
                    <select
                      value={form.category}
                      onChange={(e) =>
                        setForm({ ...form, category: e.target.value })
                      }
                    >
                      {[
                        "Facial Wash", "Toner", "Serum", "Moisturizer",
                        "Sunscreen", "Masker Wajah", "Makeup",
                        "Body Care", "Hair Care"
                      ].map((item) => (
                        <option key={item} value={item}>{item}</option>
                      ))}
                    </select>
                  </label>

                  <label>
                    Harga (Rupiah)
                    <input
                      type="number"
                      min="1"
                      value={form.price}
                      onChange={(e) =>
                        setForm({ ...form, price: e.target.value })
                      }
                      placeholder="Contoh: 89000"
                      required
                    />
                  </label>

                  <label>
                    Deskripsi Produk
                    <textarea
                      rows="3"
                      value={form.description}
                      onChange={(e) =>
                        setForm({ ...form, description: e.target.value })
                      }
                      placeholder="Deskripsi produk..."
                    />
                  </label>

                  <label>
                    Upload Foto Produk
                    <input
                      type="file"
                      accept="image/*"
                      onChange={uploadProductImage}
                      disabled={uploadingImage}
                    />
                  </label>

                  {uploadingImage && <p>Foto sedang diupload...</p>}

                  <label className="wide-field">
                   URL Foto Produk
                    <input
                      value={form.image}
                      onChange={(e) =>
                        setForm({ ...form, image: e.target.value })
                      }
                      placeholder="URL foto produk (opsional jika upload)"
                    />
                  </label>

                  {form.image && (
                    <div style={{ margin: "12px 0" }}>
                      <img
                        src={form.image}
                        alt="Preview produk"
                        style={{
                          width: 130,
                          height: 130,
                          objectFit: "cover",
                          borderRadius: 12
                        }}
                      />
                    </div>
                  )}

                  <label className="wide-field">
                   Upload Foto Produk
                    <input
                      value={form.tag}
                      onChange={(e) =>
                        setForm({ ...form, tag: e.target.value })
                      }
                      placeholder="Contoh: Best Seller (opsional)"
                    />
                  </label>

                  <div style={{
                    display: "flex",
                    gap: 10,
                    flexWrap: "wrap",
                    marginTop: 15
                  }}>
                    <button
                      className="btn btn-primary"
                      type="submit"
                      disabled={uploadingImage || savingProduct}
                    >
                      <Plus size={16} />
                      {savingProduct
                        ? "Menyimpan..."
                        : editing !== null
                          ? "Simpan Perubahan"
                          : "Tambah Produk"}
                    </button>

                    {editing !== null && (
                      <button
                        className="btn btn-outline"
                        type="button"
                        onClick={resetProductForm}
                      >
                        Batal Edit
                      </button>
                    )}
                  </div>
                </form>
              </section>

              <section className="admin-panel">
                <div className="panel-title">
                  <div>
                    <span className="eyebrow">YOUR CATALOG</span>
                    <h2>Daftar Produk ({products.length})</h2>
                  </div>
                </div>

                <div className="admin-product-list">
                  {products.map((product) => (
                    <div className="admin-product-row" key={product.id}>
                      <img src={product.image} alt={product.name} />

                      <div className="admin-product-info">
                        <strong>{product.name}</strong>
                        <span>{product.brand} · {product.category}</span>
                        <b>{rupiah(product.price)}</b>
                      </div>

                      <div style={{ display: "flex", gap: 8 }}>
                        <button
                          className="icon-button"
                          onClick={() => startEdit(product)}
                          aria-label="Edit produk"
                        >
                          <Pencil size={17} />
                        </button>

                        <button
                          className="icon-button"
                          onClick={() => deleteProduct(product.id)}
                          aria-label="Hapus produk"
                        >
                          <Trash2 size={17} />
                        </button>
                      </div>
                    </div>
                  ))}

                  {products.length === 0 && (
                    <p className="empty-state">
                      Belum ada produk di database Supabase.
                    </p>
                  )}
                </div>
              </section>
            </>
          )}
        </main>
      ) : page === "cart" ? (
        <main className="inner-page">
          <div className="page-heading">
            <span className="eyebrow">YOUR SELECTION</span>
            <h1>Keranjang Belanja</h1>
            <p>Periksa pilihan produk sebelum menghubungi YEPPO.</p>
          </div>

          {cart.length === 0 ? (
            <div className="empty-cart">
              <ShoppingBag size={42} />
              <h2>Keranjang masih kosong</h2>
              <p>Yuk temukan produk favoritmu.</p>
              <button className="btn btn-primary" onClick={goHome}>
                Belanja Sekarang <ArrowRight size={17} />
              </button>
            </div>
          ) : (
            <div className="cart-layout">
              <div className="cart-items">
                {cart.map((item) => (
                  <div className="cart-item" key={item.id}>
                    <img src={item.image} alt={item.name} />

                    <div className="cart-item-info">
                      <span>{item.brand}</span>
                      <h3>{item.name}</h3>
                      <strong>{rupiah(item.price)}</strong>

                      <div className="quantity-control">
                        <button
                          onClick={() => changeQuantity(item.id, -1)}
                          aria-label="Kurangi"
                        >
                          <Minus size={14} />
                        </button>
                        <span>{item.quantity}</span>
                        <button
                          onClick={() => changeQuantity(item.id, 1)}
                          aria-label="Tambah"
                        >
                          <Plus size={14} />
                        </button>
                      </div>
                    </div>

                    <button
                      className="remove-item"
                      onClick={() =>
                        changeQuantity(item.id, -item.quantity)
                      }
                      aria-label="Hapus"
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>
                ))}
              </div>

              <aside className="checkout-card">
                <h2>Ringkasan Pesanan</h2>
                <div className="summary-line">
                  <span>Total item</span><span>{cartCount}</span>
                </div>
                <div className="summary-line">
                  <span>Subtotal</span><span>{rupiah(cartTotal)}</span>
                </div>
                <div className="summary-total">
                  <span>Total</span><strong>{rupiah(cartTotal)}</strong>
                </div>
                <button
                  className="btn btn-primary full-btn"
                  onClick={() => setCheckoutOpen(true)}
                >
                  Lanjut Pesan <ArrowRight size={17} />
                </button>
                <p className="checkout-note">
                  Pengiriman dan pembayaran akan dikonfirmasi melalui WhatsApp.
                </p>
              </aside>
            </div>
          )}
        </main>
      ) : (
        <main>
          <section className="hero">
            <div className="hero-copy">
              <span className="eyebrow">
                <Sparkles size={14} /> YOUR DAILY BEAUTY RITUAL
              </span>
              <h1>Find your glow.<br /><em>Feel your best.</em></h1>
              <p>
                Temukan pilihan skincare, makeup, dan beauty essentials
                untuk menemani setiap versi terbaik dirimu.
              </p>

              <div className="hero-buttons">
                <button
                  className="btn btn-primary"
                  onClick={() =>
                    document.getElementById("products")?.scrollIntoView({
                      behavior: "smooth"
                    })
                  }
                >
                  Belanja Sekarang <ArrowRight size={17} />
                </button>

                <button
                  className="text-link"
                  onClick={() =>
                    document.getElementById("about")?.scrollIntoView({
                      behavior: "smooth"
                    })
                  }
                >
                  Kenali YEPPO
                </button>
              </div>

              <div className="hero-note">
                <span><ShieldCheck size={16} /> Pilihan beauty essentials</span>
                <span><Heart size={16} /> Made with care</span>
              </div>
            </div>

            <div className="hero-visual">
              <img
                src="https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=1100"
                alt="Beauty skincare collection"
              />
              <div className="hero-sticker">
                <span>BEAUTY</span>
                <strong>looks good<br />on you.</strong>
              </div>
              <div className="hero-caption">
                A little care, a lot of confidence.
              </div>
            </div>
          </section>

          <section className="benefit-strip">
            <div>
              <Truck />
              <span>
                <strong>Easy Ordering</strong>
                <small>Pesan langsung via WhatsApp</small>
              </span>
            </div>
            <div>
              <Sparkles />
              <span>
                <strong>Beauty Essentials</strong>
                <small>Pilihan untuk rutinitas harian</small>
              </span>
            </div>
            <div>
              <MessageCircle />
              <span>
                <strong>Friendly Service</strong>
                <small>Hubungi kami dengan mudah</small>
              </span>
            </div>
          </section>

          <section className="products-section" id="products">
            <div className="section-heading">
              <div>
                <span className="eyebrow">THE BEAUTY EDIT</span>
                <h2>
                  {showFavorites ? "Produk Favoritmu" : "Find your favorites"}
                </h2>
                <p>
                  Pilih produk yang cocok untuk menemani keseharianmu.
                </p>
              </div>

              {showFavorites && (
                <button
                  className="text-link"
                  onClick={() => setShowFavorites(false)}
                >
                  Lihat semua produk
                </button>
              )}
            </div>

            {databaseError && (
              <p className="empty-state">
                Katalog Supabase belum bisa dimuat. Periksa konfigurasi
                Supabase dan izin SELECT. Detail: {databaseError}
              </p>
            )}

            <div className="product-toolbar">
              <div className="category-list">
                {categories.map((item) => (
                  <button
                    key={item}
                    className={
                      category === item
                        ? "category-chip active"
                        : "category-chip"
                    }
                    onClick={() => setCategory(item)}
                  >
                    {item}
                  </button>
                ))}
              </div>

              <label className="search-box">
                <Search size={18} />
                <input
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Cari produk..."
                />
                <button
                  onClick={() => setSearch("")}
                  aria-label="Hapus pencarian"
                >
                  <X size={15} />
                </button>
              </label>
            </div>

            {loadingProducts ? (
              <div className="empty-state">
                <p>Memuat produk YEPPO...</p>
              </div>
            ) : filteredProducts.length ? (
              <div className="product-grid">
                {filteredProducts.map((product) => (
                  <article className="product-card" key={product.id}>
                    <div className="product-image-wrap">
                      <img
                        src={product.image}
                        alt={product.name}
                        loading="lazy"
                        onError={(e) => {
                          e.currentTarget.src =
                            "https://images.unsplash.com/photo-1556229010-6c3f2c9ca5f8?w=700";
                        }}
                      />

                      {product.tag && (
                        <span className="product-tag">{product.tag}</span>
                      )}

                      <button
                        className={
                          favorites.includes(product.id)
                            ? "favorite-btn is-favorite"
                            : "favorite-btn"
                        }
                        onClick={() => toggleFavorite(product.id)}
                        aria-label="Favorit"
                      >
                        <Heart
                          size={18}
                          fill={
                            favorites.includes(product.id)
                              ? "currentColor"
                              : "none"
                          }
                        />
                      </button>

                      <button
                        className="quick-add"
                        onClick={() => addToCart(product)}
                      >
                        <Plus size={16} /> Tambah
                      </button>
                    </div>

                    <div className="product-details">
                      <span className="product-brand">
                        {product.brand || product.category}
                      </span>
                      <h3>{product.name}</h3>
                      <p>{product.description}</p>
                      <strong>{rupiah(product.price)}</strong>
                    </div>
                  </article>
                ))}
              </div>
            ) : (
              <div className="empty-state">
                <Search size={30} />
                <h3>
                  {products.length === 0
                    ? "Belum ada produk di Supabase"
                    : "Produk belum ditemukan"}
                </h3>
                <p>
                  {products.length === 0
                    ? "Tambahkan produk melalui dashboard admin."
                    : "Coba kata kunci atau kategori lainnya."}
                </p>
                <button
                  className="text-link"
                  onClick={() => {
                    setSearch("");
                    setCategory("Semua");
                    setShowFavorites(false);
                  }}
                >
                  Reset pencarian
                </button>
              </div>
            )}
          </section>

          <section className="about-section" id="about">
            <div className="about-image">
              <img
                src="https://images.unsplash.com/photo-1611930022073-b7a4ba5fcccd?w=1000"
                alt="Skincare products"
              />
            </div>

            <div className="about-copy">
              <span className="eyebrow">A LITTLE ABOUT US</span>
              <h2>
                Beauty is personal.<br />
                <em>Your routine should be too.</em>
              </h2>
              <p>
                YEPPO hadir untuk menemani perjalanan beauty kamu dengan
                pilihan skincare, makeup, dan perawatan diri. Temukan produk
                favoritmu dan tanyakan kebutuhanmu langsung kepada tim kami.
              </p>
              <button
                className="btn btn-primary"
                onClick={() =>
                  window.open(WA_LINK, "_blank", "noopener,noreferrer")
                }
              >
                Kenalan dengan YEPPO <ArrowRight size={17} />
              </button>
            </div>
          </section>

          <section className="contact-banner" id="contact">
            <div>
              <span className="eyebrow">LET'S TALK BEAUTY</span>
              <h2>Need a little help?</h2>
              <p>
                Hubungi kami untuk bertanya tentang produk dan pesananmu.
              </p>
            </div>
            <a
              className="btn btn-light"
              href={WA_LINK}
              target="_blank"
              rel="noreferrer"
            >
              <MessageCircle size={18} /> Chat WhatsApp
            </a>
          </section>
        </main>
      )}

      <footer className="site-footer">
        <div className="footer-main">
          <div className="footer-brand">
            <button className="brand-logo footer-logo" onClick={goHome}>
              YEPPO<span>.</span>
              <small>BEAUTY STORE</small>
            </button>
            <p>
              Your everyday destination for beauty essentials.
              Find your glow with YEPPO.
            </p>
            <a
              className="social-link"
              href={WA_LINK}
              target="_blank"
              rel="noreferrer"
            >
              <MessageCircle size={17} /> WhatsApp YEPPO
            </a>
          </div>

          <div className="footer-column">
            <h3>Explore</h3>
            <button onClick={goHome}>Beranda</button>
            <button onClick={() => {
              setPage("home");
              document.getElementById("products")?.scrollIntoView({
                behavior: "smooth"
              });
            }}>
              Produk
            </button>
            <button onClick={() =>
              document.getElementById("about")?.scrollIntoView({
                behavior: "smooth"
              })
            }>
              Tentang Kami
            </button>
          </div>

          <div className="footer-column">
            <h3>Hubungi Kami</h3>
            <a href={WA_LINK} target="_blank" rel="noreferrer">
              +62 895-6345-69720
            </a>
            <a href={MAP_LINK} target="_blank" rel="noreferrer">
              Lihat lokasi toko
            </a>
            <p>{SHOP_ADDRESS}</p>
          </div>

          <div className="footer-column">
            <h3>Visit Us</h3>
            <a
              className="map-link"
              href={MAP_LINK}
              target="_blank"
              rel="noreferrer"
            >
              <MapPin size={17} /> Buka Google Maps <ArrowRight size={15} />
            </a>
            <p>Karanganyar, Subang<br />Jawa Barat, Indonesia</p>
          </div>
        </div>

        <div className="footer-bottom">
          <span>
            © {new Date().getFullYear()} YEPPO Beauty Store. All rights reserved.
          </span>

          {/* Tombol Admin hanya terlihat untuk admin yang sudah login */}
          {adminAllowed && (
            <button onClick={openAdmin}>
              <LayoutDashboard size={15} /> Admin
            </button>
          )}
        </div>
      </footer>

      <a
        className="floating-wa"
        href={WA_LINK}
        target="_blank"
        rel="noreferrer"
        aria-label="Chat WhatsApp"
      >
        <MessageCircle size={25} />
        <span>Chat kami</span>
      </a>

      {notice && <div className="toast-message">{notice}</div>}

      {checkoutOpen && (
        <div
          className="modal-backdrop"
          onClick={() => setCheckoutOpen(false)}
        >
          <div
            className="checkout-modal"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="modal-close"
              onClick={() => setCheckoutOpen(false)}
              aria-label="Tutup"
            >
              <X />
            </button>

            <span className="eyebrow">ALMOST THERE</span>
            <h2>Detail Pesanan</h2>
            <p>
              Isi data berikut. Pesanan akan dikirim ke WhatsApp YEPPO.
            </p>

            <form onSubmit={(e) => {
              e.preventDefault();
              sendOrder();
            }}>
              <label>
                Nama lengkap
                <input
                  value={customer.name}
                  onChange={(e) =>
                    setCustomer({ ...customer, name: e.target.value })
                  }
                  required
                  placeholder="Nama kamu"
                />
              </label>

              <label>
                Nomor WhatsApp
                <input
                  value={customer.phone}
                  onChange={(e) =>
                    setCustomer({ ...customer, phone: e.target.value })
                  }
                  required
                  placeholder="08xxxxxxxxxx"
                />
              </label>

              <label>
                Alamat pengiriman
                <textarea
                  value={customer.address}
                  onChange={(e) =>
                    setCustomer({ ...customer, address: e.target.value })
                  }
                  required
                  rows="3"
                  placeholder="Alamat lengkap penerima"
                />
              </label>

              <label>
                Catatan pesanan
                <textarea
                  value={customer.note}
                  onChange={(e) =>
                    setCustomer({ ...customer, note: e.target.value })
                  }
                  rows="2"
                  placeholder="Opsional"
                />
              </label>

              <div className="modal-total">
                <span>Total pesanan</span>
                <strong>{rupiah(cartTotal)}</strong>
              </div>

              <button className="btn btn-primary full-btn" type="submit">
                <MessageCircle size={18} />
                Kirim Pesanan via WhatsApp
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
