// Filter Produk Mobil
const filterItems = document.querySelectorAll(".produk-box ul li");
const products = document.querySelectorAll(".produk-list img");

filterItems.forEach((item) => {
  item.addEventListener("click", () => {
    // aktifkan tombol kategori
    filterItems.forEach((el) => el.classList.remove("active"));
    item.classList.add("active");

    const filter = item.textContent.toLowerCase();

    products.forEach((product) => {
      const category = product.getAttribute("data-filter");

      if (filter === "semua" || filter === "all" || filter === category) {
        product.style.display = "block";
      } else {
        product.style.display = "none";
      }
    });
  });
});

// Toggle menu mobile (optional)
const menuIcon = document.querySelector(".ri-menu-3-line");
const menu = document.querySelector(".menu");

menuIcon.addEventListener("click", () => {
  menu.classList.toggle("active");
  if (menu.classList.contains("active")) {
    menu.style.display = "flex";
    menu.style.flexDirection = "column";
    menu.style.background = "#fff";
    menu.style.position = "absolute";
    menu.style.top = "70px";
    menu.style.right = "20px";
    menu.style.padding = "1rem";
    menu.style.borderRadius = "10px";
    menu.style.boxShadow = "0 4px 10px rgba(0,0,0,0.1)";
  } else {
    menu.style.display = "none";
  }
});
