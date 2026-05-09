const cartList = document.getElementById("cartList");
const cartTotalEl = document.getElementById("cartTotal");
const ordersList = document.getElementById("ordersList");
const checkoutBtn = document.getElementById("checkoutBtn");

function getCart() {

  return JSON.parse(
    localStorage.getItem("fastfood_cart")
  ) || [];

}

function saveCart(cart) {

  localStorage.setItem(
    "fastfood_cart",
    JSON.stringify(cart)
  );

}

function formatPrice(price) {

  return Number(price).toLocaleString("vi-VN") + " đ";

}

function calcTotal(items) {

  return items.reduce((sum, item) => {

    return sum + Number(item.price) * Number(item.qty);

  }, 0);

}

function updateCartCount() {

  const cart = getCart();

  const totalQty = cart.reduce((sum, item) => {

    return sum + Number(item.qty);

  }, 0);

  const cartCount = document.getElementById("cartCount");

  if (cartCount) {

    cartCount.textContent = totalQty;

  }

}

function removeItem(id) {

  let cart = getCart();

  cart = cart.filter(item => item.id !== id);

  saveCart(cart);

  renderCart();

  updateCartCount();

}

function renderCart() {

  const cart = getCart();

  if (cart.length === 0) {

    cartList.innerHTML = `
      <p>Giỏ hàng đang trống.</p>
    `;

    cartTotalEl.textContent = "0 đ";

    return;
  }

  cartList.innerHTML = cart.map(item => `

    <div class="cart-item">

      <div class="cart-item-row">

        <div>

          <strong>${item.name}</strong><br>

          <span>
            ${formatPrice(item.price)}
            x
            ${item.qty}
          </span>

        </div>

        <div class="qty">

          ${formatPrice(item.price * item.qty)}

        </div>

      </div>

      <div style="margin-top:10px">

        <button
          onclick="removeItem(${item.id})"
          style="
            background:#d3151a;
            color:white;
            border:none;
            padding:8px 12px;
            border-radius:10px;
            cursor:pointer;
          "
        >
          Xóa
        </button>

      </div>

    </div>

  `).join("");

  cartTotalEl.textContent =
    formatPrice(calcTotal(cart));

}

async function loadOrders() {

  try {

    const res = await fetch("/orders");

    const orders = await res.json();

    if (!orders.length) {

      ordersList.innerHTML = `
        <p>Chưa có đơn nào.</p>
      `;

      return;
    }

    ordersList.innerHTML = orders.map(order => `

      <div class="order-item">

        <strong>Đơn #${order.id}</strong><br>

        <small>
          ${new Date(order.createdAt)
            .toLocaleString("vi-VN")}
        </small>

        <div style="margin-top:10px">

          ${order.items.map(item => `

            <div>
              • ${item.name} x ${item.qty}
            </div>

          `).join("")}

        </div>

        <div style="
          margin-top:10px;
          font-weight:700;
          color:#b10e12;
        ">

          Tổng:
          ${formatPrice(order.total)}

        </div>

      </div>

    `).join("");

  } catch (err) {

    ordersList.innerHTML = `
      <p>Không tải được đơn hàng.</p>
    `;

  }

}

checkoutBtn.addEventListener("click", async () => {

  const cart = getCart();

  if (cart.length === 0) {

    alert("Giỏ hàng trống!");

    return;
  }

  try {

    const total = calcTotal(cart);

    const res = await fetch("/orders", {

      method: "POST",

      headers: {
        "Content-Type": "application/json"
      },

      body: JSON.stringify({
        items: cart,
        total
      })

    });

    const data = await res.json();

    if (!res.ok) {

      alert(data.message || "Không thể đặt hàng");

      return;
    }

    alert("Đặt hàng thành công!");

    saveCart([]);

    renderCart();

    updateCartCount();

    loadOrders();

  } catch (err) {

    alert("Không kết nối được server!");

  }

});

renderCart();

updateCartCount();

loadOrders();