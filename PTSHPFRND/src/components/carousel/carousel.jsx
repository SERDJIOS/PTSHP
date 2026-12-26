import React from "react";
import { Link } from "react-router-dom";
import styles from "./Carousel.module.css";

// Компонент Carousel: выводит список навигационных элементов ("хлебные крошки") с разделителями
export default function Carousel({ items }) {
  return (
    <div className={styles.carouselContainer}>
      {
        // Проверяем, что items — это массив и в нём есть элементы
        Array.isArray(items) && items.length > 0 ? (
          items.map((item, index) => (
            <React.Fragment key={index}>
              {/*
                Перед каждым элементом, кроме первого, выводим разделитель
                (например, вертикальную линию)
              */}
              {index > 0 && <div className={styles.carouselSeparator}></div>}

              {/*
                Если элемент активный, показываем его в виде <span>.
                Если нет, показываем ссылку <Link>.
              */}
              {item.isActive ? (
                <span className={`${styles.carouselItem} ${styles.carouselActive}`}>
                  {/* Если метка короче 15 символов, показываем полностью; иначе обрезаем */}
                  {item.label && item.label.length <= 15
                    ? item.label
                    : `${JSON.stringify(item.label).slice(1, 15)}...`}
                </span>
              ) : (
                <Link to={item.path} className={styles.carouselItem}>
                  {item.label && item.label.length <= 15
                    ? item.label
                    : `${JSON.stringify(item.label).slice(1, 15)}...`}
                </Link>
              )}
            </React.Fragment>
          ))
        ) : (
          // Если массив не передан или пуст, выводим заглушку
          <span>No breadcrumbs available</span>
        )
      }
    </div>
  );
}
