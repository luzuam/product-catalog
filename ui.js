const catalogEl = document.getElementById("catalog");
const categoryEl = document.getElementById("category");
const countEl = document.getElementById("count");

const priceFormatter = new Intl.NumberFormat("ru-RU");

export function formatPrice(price) {
  return `${priceFormatter.format(price)} ₽`;
}

function createCard(product) {
  const card = document.createElement("article");
  card.className = "card";

  const title = document.createElement("h3");
  title.className = "card__title";
  title.textContent = product.name;

  const category = document.createElement("span");
  category.className = "card__category";
  category.textContent = product.category;

  const price = document.createElement("div");
  price.className = "card__price";
  price.textContent = formatPrice(product.price);

  card.append(title, category, price);
  return card;
}

export function renderProducts(items) {
  catalogEl.innerHTML = "";

  if (items.length === 0) {
    const empty = document.createElement("p");
    empty.className = "empty";
    empty.textContent = "Товары не найдены";
    catalogEl.append(empty);
    countEl.textContent = "";
    return;
  }

  const fragment = document.createDocumentFragment();
  items.forEach((item) => fragment.append(createCard(item)));
  catalogEl.append(fragment);

  countEl.textContent = `Найдено товаров: ${items.length}`;
}

export function renderCategoryOptions(categories) {
  categoryEl.innerHTML = "";

  const all = new Option("Все категории", "all");
  categoryEl.append(all);

  categories.forEach((name) => {
    categoryEl.append(new Option(name, name));
  });
}
