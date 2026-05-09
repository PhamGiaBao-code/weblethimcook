const promoData = [
  {
    id: 1,
    name: "Combo Gà Rán Siêu Hot",
    category: "combo",
    price: 99000,
    oldPrice: 149000,
    image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=1200&q=80",
    desc: "2 gà rán + khoai tây chiên + nước ngọt cực tiết kiệm."
  },
  {
    id: 2,
    name: "Burger Double Beef",
    category: "burger",
    price: 69000,
    oldPrice: 99000,
    image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=1200&q=80",
    desc: "Burger bò kép, phô mai béo ngậy, sốt đặc biệt."
  },
  {
    id: 3,
    name: "Pizza Hải Sản",
    category: "pizza",
    price: 119000,
    oldPrice: 159000,
    image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=1200&q=80",
    desc: "Pizza phô mai kéo sợi, topping hải sản tươi ngon."
  },
  {
    id: 4,
    name: "Nước ngọt size lớn",
    category: "drink",
    price: 12000,
    oldPrice: 20000,
    image: "https://images.unsplash.com/photo-1544145945-f90425340c7e?auto=format&fit=crop&w=1200&q=80",
    desc: "Mát lạnh, giải khát nhanh, kèm mọi combo đều hợp."
  },
  {
    id: 5,
    name: "Combo Burger Gia Đình",
    category: "combo",
    price: 149000,
    oldPrice: 199000,
    image: "https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=1200&q=80",
    desc: "2 burger + 2 nước + khoai chiên cho cả nhà."
  },
  {
    id: 6,
    name: "Pizza Pepperoni Giảm Sốc",
    category: "pizza",
    price: 99000,
    oldPrice: 139000,
    image: "https://images.unsplash.com/photo-1628840042765-356cda07504e?auto=format&fit=crop&w=1200&q=80",
    desc: "Bánh pizza nóng giòn với pepperoni thơm đậm."
  }
];

const promoGrid = document.getElementById("promoGrid");
const loading = document.getElementById("loading");
const searchInput = document.getElementById("searchInput");
const filterButtons = document.querySelectorAll(".filter");

let currentFilter = "all";

function renderPromos(list) {
  promoGrid.innerHTML = list.map(item => {
    const discount = Math.round((1 - item.price / item.oldPrice) * 100);
    return `
      <a href="khuyenmai_chitiet.html?id=${item.id}" class="promo-card">
        <img src="${item.image}" alt="${item.name}">
        <div class="promo-card-content">
          <h4>${item.name}</h4>
          <p>${item.desc}</p>
          <div class="price-row">
            <span class="new-price">${item.price.toLocaleString("vi-VN")} đ</span>
            <span class="old-price">${item.oldPrice.toLocaleString("vi-VN")} đ</span>
          </div>
          <div class="discount-badge">Giảm ${discount}%</div>
        </div>
      </a>
    `;
  }).join("");

  loading.style.display = "none";
  promoGrid.style.display = "grid";
}

function getFilteredData() {
  const keyword = searchInput.value.toLowerCase().trim();

  return promoData.filter(item => {
    const matchFilter = currentFilter === "all" || item.category === currentFilter;
    const matchSearch =
      item.name.toLowerCase().includes(keyword) ||
      item.desc.toLowerCase().includes(keyword);

    return matchFilter && matchSearch;
  });
}

function updateView() {
  renderPromos(getFilteredData());
}

searchInput.addEventListener("input", updateView);

filterButtons.forEach(btn => {
  btn.addEventListener("click", () => {
    filterButtons.forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    currentFilter = btn.dataset.filter;
    updateView();
  });
});

updateView();