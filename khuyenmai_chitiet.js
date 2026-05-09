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

const params = new URLSearchParams(window.location.search);

const id = Number(params.get("id"));

const item = promoData.find(p => p.id === id);

const detailBox = document.getElementById("detailBox");

function addToCart(product) {

  let cart = JSON.parse(
    localStorage.getItem("fastfood_cart")
  ) || [];

  const productId = "promo_" + product.id;

  const existing = cart.find(
    item => item.id === productId
  );

  if (existing) {

    existing.qty += 1;

  } else {

    cart.push({
      id: productId,
      name: product.name,
      price: product.price,
      image: product.image,
      qty: 1
    });

  }

  localStorage.setItem(
    "fastfood_cart",
    JSON.stringify(cart)
  );

  alert("Đã thêm khuyến mãi vào giỏ hàng!");

  window.location.href = "cart.html";
}

if (item) {

  const discount = Math.round(
    (1 - item.price / item.oldPrice) * 100
  );

  detailBox.innerHTML = `

    <img src="${item.image}" alt="${item.name}">

    <div class="detail-info">

      <h1>${item.name}</h1>

      <p>${item.desc}</p>

      <div class="price">
        ${item.price.toLocaleString("vi-VN")} đ
      </div>

      <div class="old">
        ${item.oldPrice.toLocaleString("vi-VN")} đ
      </div>

      <p>
        <b>Giảm giá:</b> ${discount}%
      </p>

      <button class="btn-order" id="addBtn">
        Thêm vào giỏ hàng
      </button>

    </div>

  `;

  document
    .getElementById("addBtn")
    .addEventListener("click", () => {

      addToCart(item);

    });

} else {

  detailBox.innerHTML = `

    <div class="detail-info" style="grid-column:1/-1">

      <h1>Không tìm thấy khuyến mãi</h1>

      <p>Mã khuyến mãi này không tồn tại.</p>

      <a href="khuyenmai.html" class="btn-order">
        Quay lại
      </a>

    </div>

  `;
}