import { useSearchParams } from "react-router-dom";
import React, { useEffect, useState } from "react";
import styles from "./AllProducts.module.css";
import { addToCart } from "../../../redux/cartSlice";
import Carousel from "../../../components/carousel/carousel";
import Filter from "../../../components/filter/filter";
import sortProducts from "../../../settings/sortProducts";
import ProductCard from "../../../components/productCard/ProductCard";

// Компонент AllProducts: выводит все товары, применяет сортировку/фильтры из Filter, отображает "хлебные крошки" и карту продуктов
export default function AllProducts() {
  // useSearchParams для извлечения параметров (minPrice, sortType и т.д.) из URL
  const [searchParams] = useSearchParams();
  // Локальное состояние для списка всех товаров
  const [products, setProducts] = useState([]);

  // При монтировании загружаем все товары
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await fetch("https://ptshp.onrender.com/products/all");
        const data = await response.json();
        setProducts(data);
      } catch (error) {
        console.error("Error fetching products:", error);
      }
    };

    fetchProducts();
  }, []);

  // Применяем функцию сортировки/фильтрации, которая использует параметры из URL
  const filteredProducts = sortProducts(products, searchParams);

  return (
    <div className={styles.AllProducts}>
      {/* "Хлебные крошки": Главная -> Все продукты */}
      <Carousel
        items={[
          { path: "/", label: "Main page" },
          { path: "/categories", label: "All products", isActive: true },
        ]}
      />

      <h2>All Products</h2>
      {/* Компонент Filter для выбора цены, включения скидки, сортировки */}
      <Filter />

      {/* Отрисовка товаров или сообщение, что товары не найдены */}
      <div className={styles.AllProductsBox}>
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
