const dishes = [
  {
    id: 1,
    name: "برغر لحم مزدوج",
    category: "sandwich",
    price: 850,
    desc: "قطعتا لحم مشوي مع جبن شيدر ذائب، خس طازج وصلصة مدخنة.",
    img: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 2,
    name: "برغر دجاج مقرمش",
    category: "sandwich",
    price: 700,
    desc: "صدر دجاج مقرمش بتتبيلة خاصة مع مايونيز الثوم ومخلل.",
    img: "https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 3,
    name: "شاورما دجاج عربي",
    category: "sandwich",
    price: 550,
    desc: "شرائح دجاج متبلة مشوية على السيخ مع ثومية وبطاطس مقلية.",
    img: "https://images.unsplash.com/photo-1529006557810-274b9b2fc783?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 4,
    name: "بيتزا أربعة أجبان",
    category: "main",
    price: 950,
    desc: "عجينة مخبوزة على نار هادئة مع موزاريلا، شيدر، بارميزان وبلو تشيز.",
    img: "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 5,
    name: "مكرونة بولونيز",
    category: "main",
    price: 780,
    desc: "مكرونة ساخنة بصلصة اللحم والطماطم الغنية بالأعشاب الإيطالية.",
    img: "https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 6,
    name: "مشاوي مشكلة باللحم والدجاج",
    category: "main",
    price: 1450,
    desc: "تشكيلة مشوية على الفحم تقدم مع أرز متبل وسلطة ومقبلات.",
    img: "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 7,
    name: "دجاج مقلي مع بطاطس",
    category: "main",
    price: 900,
    desc: "قطع دجاج مقرمشة من الخارج وطرية من الداخل مع بطاطس وصوص.",
    img: "https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 8,
    name: "تاكوس دجاج وجبن",
    category: "sandwich",
    price: 650,
    desc: "خبز تورتيلا محشو بدجاج متبل، بطاطس مقلية، جبن وصلصة كريمية.",
    img: "https://images.unsplash.com/photo-1565299585323-38d6b0865b47?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 9,
    name: "كيك الشوكولاتة الفاخر",
    category: "dessert-drinks",
    price: 500,
    desc: "طبقة كيك غنية بالكاكاو مع صوص شوكولاتة داكنة ناعم.",
    img: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 10,
    name: "عصير برتقال وفواكه طازج",
    category: "dessert-drinks",
    price: 350,
    desc: "عصير طبيعي بارد ومنعش محضر يومياً بدون مواد حافظة.",
    img: "https://images.unsplash.com/photo-1613478223719-2ab802602423?auto=format&fit=crop&w=600&q=80"
  }
];

const RESTAURANT_WHATSAPP = "213550000000"; // غيّر الرقم إلى رقم المطعم بصيغة دولية بدون +
const DELIVERY_FEE = 250;
const FREE_DELIVERY_THRESHOLD = 2500;

let cart = [];
let activeCategory = "all";
let searchQuery = "";

const menuGrid = document.getElementById("menu-grid");
const searchInput = document.getElementById("search-input");
const filterButtons = document.querySelectorAll(".filter-btn");
const cartItemsEl = document.getElementById("cart-items");
const cartCountEl = document.getElementById("cart-count");
const subtotalPriceEl = document.getElementById("subtotal-price");
const deliveryPriceEl = document.getElementById("delivery-price");
const cartTotalEl = document.getElementById("cart-total");
const orderForm = document.getElementById("order-form");
const whatsappBtn = document.getElementById("whatsapp-btn");
const orderConfirmationEl = document.getElementById("order-confirmation");

function renderMenu() {
  const filtered = dishes.filter((dish) => {
    const matchesCategory = activeCategory === "all" || dish.category === activeCategory;
    const matchesSearch =
      dish.name.toLowerCase().includes(searchQuery.trim().toLowerCase()) ||
      dish.desc.toLowerCase().includes(searchQuery.trim().toLowerCase());
    return matchesCategory && matchesSearch;
  });

  if (filtered.length === 0) {
    menuGrid.innerHTML = `<p class="empty-msg">لا توجد أطباق مطابقة لبحثك حالياً.</p>`;
    return;
  }

  menuGrid.innerHTML = filtered
    .map(
      (dish) => `
      <article class="dish-card">
        <img src="${dish.img}" alt="${dish.name}" />
        <div class="dish-body">
          <div>
            <h3 class="dish-title">${dish.name}</h3>
            <p class="dish-desc">${dish.desc}</p>
          </div>
          <div class="dish-footer">
            <span class="dish-price">${dish.price} د.ج</span>
            <button type="button" class="btn-add" onclick="addToCart(${dish.id})">+ أضف</button>
          </div>
        </div>
      </article>
    `
    )
    .join("");
}

function addToCart(id) {
  const dish = dishes.find((item) => item.id === id);
  const existing = cart.find((item) => item.id === id);

  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ ...dish, qty: 1 });
  }
  orderConfirmationEl.textContent = "";
  renderCart();
}

function changeQty(id, delta) {
  const item = cart.find((i) => i.id === id);
  if (!item) return;

  item.qty += delta;
  if (item.qty <= 0) {
    cart = cart.filter((i) => i.id !== id);
  }
  renderCart();
}

function getTotals() {
  const totalCount = cart.reduce((sum, item) => sum + item.qty, 0);
  const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  const delivery =
    subtotal === 0 ? 0 : subtotal >= FREE_DELIVERY_THRESHOLD ? 0 : DELIVERY_FEE;
  const grandTotal = subtotal + delivery;
  return { totalCount, subtotal, delivery, grandTotal };
}

function renderCart() {
  const { totalCount, subtotal, delivery, grandTotal } = getTotals();

  cartCountEl.textContent = totalCount;
  subtotalPriceEl.textContent = `${subtotal} د.ج`;
  deliveryPriceEl.textContent =
    subtotal >= FREE_DELIVERY_THRESHOLD && subtotal > 0 ? "مجاني" : `${delivery} د.ج`;
  cartTotalEl.textContent = `${grandTotal} د.ج`;

  if (cart.length === 0) {
    cartItemsEl.innerHTML = `<p class="empty-msg">السلة فارغة حالياً. أضف أطباقاً من القائمة.</p>`;
    return;
  }

  cartItemsEl.innerHTML = cart
    .map(
      (item) => `
      <div class="cart-row">
        <div>
          <strong>${item.name}</strong>
          <div>${item.price * item.qty} د.ج</div>
        </div>
        <div class="qty-controls">
          <button type="button" class="qty-btn" onclick="changeQty(${item.id}, -1)">-</button>
          <span>${item.qty}</span>
          <button type="button" class="qty-btn" onclick="changeQty(${item.id}, 1)">+</button>
        </div>
      </div>
    `
    )
    .join("");
}

searchInput.addEventListener("input", (e) => {
  searchQuery = e.target.value;
  renderMenu();
});

filterButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    filterButtons.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    activeCategory = btn.dataset.category;
    renderMenu();
  });
});

orderForm.addEventListener("submit", (e) => {
  e.preventDefault();
  if (cart.length === 0) {
    orderConfirmationEl.textContent = "أضف طبقاً واحداً على الأقل قبل تأكيد الطلب.";
    return;
  }

  const name = document.getElementById("customer-name").value.trim();
  const address = document.getElementById("customer-address").value.trim();
  const { grandTotal } = getTotals();

  orderConfirmationEl.textContent = `شكراً يا ${name}، تم تسجيل طلبك بقيمة (${grandTotal} د.ج) وسيتم توصيله إلى: ${address}.`;
  cart = [];
  renderCart();
  orderForm.reset();
});

whatsappBtn.addEventListener("click", () => {
  if (cart.length === 0) {
    orderConfirmationEl.textContent = "السلة فارغة! أضف أطباقاً أولاً لإرسال الطلب عبر واتساب.";
    return;
  }

  const name = document.getElementById("customer-name").value.trim() || "زبون";
  const phone = document.getElementById("customer-phone").value.trim() || "غير محدد";
  const address = document.getElementById("customer-address").value.trim() || "غير محدد";
  const notes = document.getElementById("order-notes").value.trim();
  const { subtotal, delivery, grandTotal } = getTotals();

  const itemsText = cart
    .map((item) => `- ${item.name} × ${item.qty} (${item.price * item.qty} د.ج)`)
    .join("\n");

  const message =
    `طلب جديد من مطعم الذواقة:\n` +
    `الاسم: ${name}\n` +
    `الهاتف: ${phone}\n` +
    `العنوان: ${address}\n\n` +
    `الأطباق:\n${itemsText}\n\n` +
    `سعر الوجبات: ${subtotal} د.ج\n` +
    `التوصيل: ${delivery === 0 ? "مجاني" : delivery + " د.ج"}\n` +
    `المجموع النهائي: ${grandTotal} د.ج` +
    (notes ? `\nملاحظات: ${notes}` : "");

  const url = `https://wa.me/${RESTAURANT_WHATSAPP}?text=${encodeURIComponent(message)}`;
  window.open(url, "_blank");
});

renderMenu();
renderCart();