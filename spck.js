const menuData = [
  {
    id: 1,
    name: "Gà rán",
    price: 35000,
    image: "https://images.unsplash.com/photo-1600891964599-f61ba0e24092?auto=format&fit=crop&w=900&q=80",
    desc: "Gà rán giòn rụm, nóng hổi."
  },
  {
    id: 2,
    name: "Burger bò",
    price: 45000,
    image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=900&q=80",
    desc: "Burger bò nhiều thịt, sốt ngon."
  },
  {
    id: 3,
    name: "Khoai tây chiên",
    price: 25000,
    image: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&w=900&q=80",
    desc: "Khoai tây chiên vàng giòn."
  }
];

const menuGrid = document.getElementById("menuGrid");
const loading = document.getElementById("loading");
const searchInput = document.getElementById("searchInput");

function renderMenu(list) {
  menuGrid.innerHTML = list.map(item => `
    <a href="mon.html?id=${item.id}" class="menu-card">
      <img src="${item.image}" alt="${item.name}">
      <div class="menu-card-content">
        <h4>${item.name}</h4>
        <p>${item.desc}</p>
        <span>${item.price.toLocaleString("vi-VN")} đ</span>
      </div>
    </a>
  `).join("");

  loading.style.display = "none";
  menuGrid.style.display = "flex";
}

renderMenu(menuData);

searchInput.addEventListener("input", () => {
  const keyword = searchInput.value.toLowerCase().trim();
  const filtered = menuData.filter(item =>
    item.name.toLowerCase().includes(keyword) ||
    item.desc.toLowerCase().includes(keyword)
  );
  renderMenu(filtered);
});