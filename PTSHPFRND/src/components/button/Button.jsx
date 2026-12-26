import { useState } from "react";
import styles from "./Button.module.css";
import { Link } from "react-router-dom";
import React from "react";

// Компонент Button: выводит ссылку или кнопку с временным активным состоянием
export default function Button({ children, onClick, isActive, isLink, to, activeText = "Added" }) {
  // Если isLink === true, рендерим ссылку
  if (isLink) {
    return (
      <Link
        className={isActive ? `${styles.btn} ${styles.btnActive}` : styles.btn}
        to={to}
      >
        {children}
      </Link>
    );
  }

  // Локальное состояние для управления временной "активностью" кнопки
  const [localActive, setLocalActive] = useState(isActive === true);

  // Обработчик клика: вызывает переданную onClick-функцию, включает "активность" на 3 секунды
  const handleClick = (e) => {
    onClick(e);
    setLocalActive(true);
    setTimeout(() => {
      setLocalActive(false);
    }, 3000);
  };

  // Рендер обычной кнопки. Зависимо от localActive показывает либо children, либо activeText
  return (
    <button
      className={localActive ? `${styles.btn} ${styles.btnActive}` : styles.btn}
      onClick={handleClick}
    >
      {localActive ? activeText : children}
    </button>
  );
}
