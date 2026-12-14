import { products, categories } from "./data.js";
import { renderProducts, renderCategoryOptions } from "./ui.js";

const searchInput = document.getElementById("search");
const categorySelect = document.getElementById("category");
const sortSelect = document.getElementById("sort");
const resetButton = document.getElementById("reset");

const state = {
  query: "",
  category: "all",
  sort: "none"
};

function getVisibleProducts() {
  const query = state.query.trim().toLowerCase();

  let result = products.filter((product) => {
    const matchesName = product.name.toLowerCase().includes(query);
    const matchesCategory =
      state.category === "all" || product.category === state.category;
    return matchesName && matchesCategory;
  });

  if (state.sort === "asc") {
    result = [...result].sort((a, b) => a.price - b.price);
  } else if (state.sort === "desc") {
    result = [...result].sort((a, b) => b.price - a.price);
  }

  return result;
}

function update() {
  renderProducts(getVisibleProducts());
}

searchInput.addEventListener("input", (event) => {
  state.query = event.target.value;
  update();
});

categorySelect.addEventListener("change", (event) => {
  state.category = event.target.value;
  update();
});

sortSelect.addEventListener("change", (event) => {
  state.sort = event.target.value;
  update();
});

resetButton.addEventListener("click", () => {
  state.query = "";
  state.category = "all";
  state.sort = "none";

  searchInput.value = "";
  categorySelect.value = "all";
  sortSelect.value = "none";

  update();
});

renderCategoryOptions(categories);
update();
