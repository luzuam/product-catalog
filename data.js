export const products = [
  { id: 1, name: "Беспроводные наушники", category: "Электроника", price: 4990 },
  { id: 2, name: "Умные часы", category: "Электроника", price: 8990 },
  { id: 3, name: "Механическая клавиатура", category: "Электроника", price: 6500 },
  { id: 4, name: "Рюкзак городской", category: "Одежда и аксессуары", price: 3200 },
  { id: 5, name: "Футболка хлопковая", category: "Одежда и аксессуары", price: 1200 },
  { id: 6, name: "Кроссовки беговые", category: "Одежда и аксессуары", price: 7400 },
  { id: 7, name: "Кофеварка капсульная", category: "Дом", price: 5600 },
  { id: 8, name: "Настольная лампа", category: "Дом", price: 1800 },
  { id: 9, name: "Книга «JavaScript для начинающих»", category: "Книги", price: 950 },
  { id: 10, name: "Блокнот в клетку", category: "Книги", price: 250 }
];

export const categories = [...new Set(products.map((p) => p.category))];
