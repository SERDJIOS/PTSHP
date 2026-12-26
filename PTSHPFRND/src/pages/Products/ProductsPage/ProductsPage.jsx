import React, { useEffect, useState } from "react";
import { useParams, useSearchParams } from "react-router-dom";
import ProductCard from "../../../components/productCard/ProductCard";
import styles from "./ProductsPage.module.css";
import { addToCart } from "../../../redux/cartSlice";
import Carousel from "../../../components/carousel/carousel";
import NotFound from "../../NotFound/NotFound";
import sortProducts from "../../../settings/sortProducts";
import Filter from "../../../components/filter/filter";

// Компонент ProductsPage: выводит список товаров по ID категории с возможностью фильтрации и сортировки
export default function ProductsPage() {
  // Извлекаем categoryId из параметров URL
  const { categoryId } = useParams();
  // Получаем параметры из URL (minPrice, maxPrice, includeDiscount, sortType и т. п.)
  const [searchParams] = useSearchParams();

  // Локальные состояния для загрузки, списка товаров, названия категории и возможных ошибок
  const [isLoading, setIsLoading] = useState(false);
  const [products, setProducts] = useState([]);
  const [categoryName, setCategoryName] = useState(null);
  const [error, setError] = useState(null);

  // При изменении categoryId подгружаем товары из соответствующей категории
  useEffect(() => {
    setIsLoading(true);
    fetch(`https://ptshp.onrender.com/categories/${categoryId}`)
      .then((res) => res.json())
      .then((response) => {
        console.log(response);
        if (response.status !== "ERR") {
          // Если нет ошибки, записываем массив товаров и название категории
          setProducts(response.data);
          setCategoryName(response.category.title);
        } else {
          // Если произошла ошибка, ставим products="error", чтобы отобразить NotFound
          setProducts("error");
        }
      })
      .catch((err) => {
        console.error("Error fetching data: ", err);
        setError("An error occurred fetching data. Please try again later.");
      })
      .finally(() => {
        setIsLoading(false);
      });
  }, [categoryId]);

  // Пока идёт загрузка, показываем "Loading..."
  if (isLoading) {
    return <p>Loading...</p>;
  }

  // Если products === "error", значит что-то пошло не так; выводим компонент NotFound
  if (products === "error") {
    return <NotFound />;
  }

  // Фильтруем и сортируем товары в соответствии с параметрами из URL
  const filteredProducts = sortProducts(products, searchParams);

  return (
    <div className={styles.productsPageWrap}>
      {/* "Хлебные крошки" (принципиальный маршрут: Главная -> Категории -> Текущая категория) */}
      <Carousel
        items={[
          { path: "/", label: "Main page" },
          { path: "/categories", label: "Categories" },
          { path: `/categories/${categoryId}`, label: categoryName, isActive: true },
        ]}
      />

      {/* Заголовок с названием категории */}
      <h2>{categoryName}</h2>
      {/* Компонент Filter для настройки сортировки и цены */}
      <Filter />

      {/* Если произошла какая-то ошибка, выводим сообщение об этом */}
      {error && (
        <p
          style={{
            color: "red",
            backgroundColor: "pink",
            padding: "10px",
            borderRadius: "5px",
          }}
        >
          {error}
        </p>
      )}

      {/* Сетка товаров. Если после фильтрации товары остались, рендерим ProductCard, иначе показываем "No products found" */}
      <div className={styles.productsGrid}>
        {filteredProducts.length > 0 ? (
          filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} addToCart={addToCart} />
          ))
        ) : (
          <p>No products found</p>
        )}
      </div>
    </div>
  );
}
