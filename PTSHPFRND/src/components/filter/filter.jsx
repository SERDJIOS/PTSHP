import { useSearchParams } from "react-router-dom";
import { useState } from "react";
import styles from "./Filter.module.css";
import { ArrowVerticalIcon } from "../up_down/ui";
import React from "react";

// Компонент Filter: панель фильтров и сортировки по цене, новизне, включению скидки и т.д.
export default function Filter({ includedDiscount }) {
  // Хук useSearchParams для управления query-параметрами (например, ?minPrice=10&sortType=newest)
  const [searchParams, setSearchParams] = useSearchParams();
  // Состояние для управления видимостью выпадающего списка (сортировка)
  const [showDropdown, setShowDropdown] = useState(false);

  // Варианты отображения названий сортировок
  const nameParams = {
    default: "by default",
    newest: "newest",
    priceHighToLow: "price: high-low",
    priceLowToHigh: "price: low-high",
  };

  // Общая функция для изменения query-параметров в URL
  function handleChange(e) {
    const { name, value, type, checked } = e.target;
    const newSearchParams = new URLSearchParams(searchParams);
    // Если поле типа checkbox, сохраняем true/false строкой; иначе записываем value
    newSearchParams.set(name, type === "checkbox" ? String(checked) : value);
    setSearchParams(newSearchParams);
  }

  // Клик по основному блоку сортировки для показа/скрытия меню
  const handleSelectClick = () => {
    setShowDropdown(!showDropdown);
  };

  // Клик по конкретному варианту сортировки
  const handleOptionClick = (value) => {
    handleChange({ target: { name: "sortType", value, type: "select" } });
    setShowDropdown(false);
  };

  return (
    <div className={styles.filterWrap}>
      {/* Блок фильтра по цене: "от" и "до" */}
      <div className={styles.filterPriceWrap}>
        <label className={styles.filterPriceCaption}>
          Price
          <input
            placeholder="from"
            className={styles.filterMinPrice}
            name="minPrice"
            type="number"
            value={searchParams.get("minPrice") || ""}
            onChange={handleChange}
          />
        </label>
        <input
          placeholder="to"
          className={styles.filterMaxPrice}
          name="maxPrice"
          type="number"
          value={searchParams.get("maxPrice") || ""}
          onChange={handleChange}
        />
      </div>

      {/* Если передан параметр includedDiscount, показываем чекбокс включения скидки */}
      {includedDiscount !== "off" && (
        <div className={styles.filterDiscountWrap}>
          <label className={styles.filterDiscountCaption}>
            Include discount
            <input
              className={styles.filterDiscountCheck}
              name="includeDiscount"
              type="checkbox"
              onChange={handleChange}
              checked={searchParams.get("includeDiscount") === "true"}
            />
          </label>
        </div>
      )}

      {/* Блок сортировки с выпадающим меню */}
      <div
        className={`${styles.filterSortWrap} ${
          showDropdown ? styles.sortIsOpen : ""
        }`}
      >
        <label className={styles.filterSortCaption}>
          Sorted
          <div
            className={styles.filterSortDropdown}
            role="button"
            tabIndex={0}
            onClick={handleSelectClick}
            onKeyDown={(e) => {
              if (e.key === "Enter") handleSelectClick();
            }}
          >
            {
              // Если sortType уже есть в query-параметрах, показываем его название,
              // иначе выводим "by default"
              searchParams.get("sortType")
                ? nameParams[searchParams.get("sortType")]
                : "by default"
            }
            <ArrowVerticalIcon type={showDropdown ? "top" : "bottom"} />
          </div>
        </label>

        {/* Выпадающее меню с опциями сортировки */}
        {showDropdown && (
          <div className={styles.filterSortMenu}>
            <div onClick={() => handleOptionClick("default")}>by default</div>
            <div onClick={() => handleOptionClick("newest")}>newest</div>
            <div onClick={() => handleOptionClick("priceHighToLow")}>
              price: high-low
            </div>
            <div onClick={() => handleOptionClick("priceLowToHigh")}>
              price: low-high
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
