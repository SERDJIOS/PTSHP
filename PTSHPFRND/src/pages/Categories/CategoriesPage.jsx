import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import React from "react";
import styles from "./CategoriesPage.module.css";
import Carousel from "../../components/carousel/carousel";

// Компонент CategoriesPage: выводит список категорий и "хлебные крошки" через Carousel
export default function CategoriesPage() {
  // Локальное состояние для хранения списка категорий
  const [categories, setCategories] = useState([]);

  // При монтировании компонента подгружаем категории с сервера
  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const response = await fetch("http://localhost:3333/categories/all");
        const json = await response.json();
        setCategories(json);
      } catch (error) {
        console.error("Error fetching categories:", error);
      }
    };

    fetchCategories();
  }, []);

  return (
    <div className={styles.CategoriesPage}>
      {/* Используем Carousel для отображения пути: Главная -> Категории */}
      <Carousel
        items={[
          { path: "/", label: "Main page" },
          { path: "/categories", label: "Categories", isActive: true },
        ]}
      />

      <h2>Categories Page</h2>

      {/* Выводим список категорий в виде карточек с картинкой и названием */}
      <div className={styles.CategoriesPageBox}>
        {categories.map((category) => (
          <Link key={category.id} to={`/categories/${category.id}`}>
            <div className={styles.CategoriesPage_itemBox}>
              <img
                src={`http://localhost:3333${category.image}`}
                alt={category.title}
                className={styles.CategoriesPage_item}
              />
              <p>{category.title}</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
