// Функция сортировки списка товаров в зависимости от query-параметров

// Сортировка по дате (для "newest"): сравниваем updatedAt
const sortByNewDate = (products) => {
  return products.sort((a, b) => new Date(a.updatedAt) - new Date(b.updatedAt));
};

// Сортировка по цене: если у товара есть discont_price, сравниваем именно её; иначе сравниваем price.
// Аргумент `method` определяет порядок: "low-hight" или "hight-low".
const sortByPrice = (products, method) => {
  return products.sort((a, b) => {
    const aPrice = a.discont_price || a.price;
    const bPrice = b.discont_price || b.price;
    return method === "low-hight" ? aPrice - bPrice : bPrice - aPrice;
  });
};

// Основная функция sortProducts:
// 1. Фильтрует товары по цене (minPrice / maxPrice) и чекбоксу "includeDiscount".
// 2. Сортирует результат в зависимости от sortType (newest, priceHighToLow, priceLowToHigh).
const sortProducts = (products, searchParams) => {
  // Сначала фильтруем товары
  const filteredProducts = products.filter((product) => {
    const minPrice = searchParams.get("minPrice");
    const maxPrice = searchParams.get("maxPrice");
    const includeDiscount = searchParams.get("includeDiscount");

    // Если у товара есть discont_price, считаем её текущей ценой; иначе используем price
    const currentPrice = product.discont_price || product.price;

    // Если передана минимальная цена и текущая цена товара меньше — исключаем товар
    if (minPrice && currentPrice < Number(minPrice)) {
      return false;
    }
    // Если передана максимальная цена и текущая цена товара больше — исключаем товар
    if (maxPrice && currentPrice > Number(maxPrice)) {
      return false;
    }

    // Если "includeDiscount" === "true" и у товара есть discont_price — возвращаем true
    // иначе, если includeDiscount === "false" или не задан, пропускаем товары без учёта скидки
    if (includeDiscount === "true" && product.discont_price) {
      return true;
    }
    if (includeDiscount === "false" || includeDiscount === null) {
      return true;
    }
    return false; 
  });

  // Получаем тип сортировки из параметров
  const sortType = searchParams.get("sortType");

  // Проверяем значение sortType
  if (sortType || (sortType !== "default" && sortType)) {
    if (sortType === "newest") {
      // Сортируем по дате обновления "updatedAt"
      return sortByNewDate(filteredProducts);
    } else {
      // Сортируем по цене: проверяем, надо ли нам "high-low" или "low-high"
      return sortByPrice(
        filteredProducts,
        sortType === "priceHighToLow" ? "hight-low" : "low-hight"
      );
    }
  } else {
    // Если сортировка "default" или не установлена, возвращаем отфильтрованный массив без доп. сортировки
    return filteredProducts;
  }
};

export default sortProducts;
