const menuData = [
  {
    id: 1,
    name: "Gà rán",
    price: 35000,
    image: "https://images.unsplash.com/photo-1600891964599-f61ba0e24092?auto=format&fit=crop&w=900&q=80",
    desc: "Gà rán giòn rụm, nóng hổi, thơm ngon mỗi ngày."
  },
  {
    id: 2,
    name: "Burger bò",
    price: 45000,
    image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=900&q=80",
    desc: "Burger bò nhiều thịt, rau tươi, sốt đậm vị."
  },
  {
    id: 3,
    name: "Khoai tây chiên",
    price: 25000,
    image: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&w=900&q=80",
    desc: "Khoai tây chiên vàng giòn, ăn kèm rất ngon."
  }
];

const params = new URLSearchParams(window.location.search);

const id = Number(params.get("id"));

const item = menuData.find(m => m.id === id);

const detailBox = document.getElementById("detailBox");

function addToCart(product) {

  let cart = JSON.parse(
    localStorage.getItem("fastfood_cart")
  ) || [];

  const productId = "food_" + product.id;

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

  alert("Đã thêm vào giỏ hàng!");

  window.location.href = "cart.html";
}

if (item) {

  detailBox.innerHTML = `

    <img src="${item.image}" alt="${item.name}">

    <div class="detail-info">

      <h1>${item.name}</h1>

      <p>${item.desc}</p>

      <div class="price">
        ${item.price.toLocaleString("vi-VN")} đ
      </div>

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

      <h1>Không tìm thấy món ăn</h1>

      <p>Món này chưa có trong dữ liệu.</p>

      <a href="spck.html" class="btn-order">
        Quay lại trang chủ
      </a>

    </div>

  `;
}