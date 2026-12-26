import { useSearchParams } from "react-router-dom";
import React, { useEffect, useState } from "react";
import styles from "./SaleProducts.module.css";
import ProductCard from "../../../components/productCard/ProductCard";
import { addToCart } from "../../../redux/cartSlice";
import Carousel from "../../../components/carousel/carousel";
import sortProducts from "../../../settings/sortProducts";
import Filter from "../../../components/filter/filter";

// Компонент SaleProducts: отображает все товары со скидкой с возможностью фильтрации/сортировки
export default function SaleProducts() {
  // Хук для управления параметрами поиска в URL (напр. ?minPrice=10&sortType=newest и т.д.)
  const [searchParams, setSearchParams] = useSearchParams();
  // Локальное состояние для хранения списка товаров со скидкой
  const [products, setProducts] = useState([]);

  // Общая функция для изменения параметров URL при изменении фильтров
  function handleChange(e) {
    const { name, value, type, checked } = e.target;
    const newSearchParams = new URLSearchParams(searchParams);
    // Если это чекбокс, записываем true/false; иначе используем value
    newSearchParams.set(name, type === "checkbox" ? checked : value);
    setSearchParams(newSearchParams);
  }

  // При монтировании компонента запрашиваем все товары и отфильтровываем со скидкой
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await fetch("https://ptshp.onrender.com/products/all");
        const data = await response.json();
        // Оставляем только товары с discont_price
        const discountedProducts = data.filter(
          (product) => product.discont_price !== null
        );
        setProducts(discountedProducts);
      } catch (error) {
        console.error("Error fetching discounted products:", error);
      }
    };

    fetchProducts();
  }, []);

  // Сортируем/фильтруем товары согласно текущим параметрам в URL
  const filteredProducts = sortProducts(products, searchParams);

  return (
    <div className={styles.saleProductsWrap}>
      {/* "Хлебные крошки": Главная -> Все скидки */}
      <Carousel
        items={[
          { path: "/", label: "Main page" },
          { path: "/categories", label: "All sales", isActive: true },
        ]}
      />

      <h2>All Sales</h2>
      {/* Компонент Filter с пропом includedDiscount="off" отключает чекбокс для "Include discount" */}
      <Filter includedDiscount="off" handleChange={handleChange} />

      {/* Сетка товаров: если есть результаты после фильтрации, рендерим карточки, иначе "No products found" */}
      <div className={styles.saleProductsGrid}>
        {filteredProducts.length > 0 ? (
          filteredProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              addToCart={addToCart}
            />
          ))
        ) : (
          <p>No products found</p>
        )}
      </div>
    </div>
  );
}
