import styles from "./Modal.module.css";
import React from "react";
import xImg from "../../assets/kreuz.svg";

// Компонент Modal: универсальное модальное окно
export default function Modal({ isOpen, onClose, children }) {
  // Предотвращаем всплытие события при клике внутри модального контента
  function stopPropagation(e) {
    e.stopPropagation();
  }

  // Отображаем модальное окно, если isOpen === true
  if (isOpen) {
    return (
      <div className={styles.Modal} onClick={onClose}>
        <div className={styles.ModalContent} onClick={stopPropagation}>
          {/* Дочерний контент модального окна (текст, форма и т. п.) */}
          {children}

          {/* Кнопка закрытия (иконка крестика) */}
          <button className={styles.closeBtn} onClick={onClose}>
            <img className={styles.closeBtn_img} src={xImg} alt="close" />
          </button>
        </div>
      </div>
    );
  } else {
    // Если окно не открыто, ничего не рендерим
    return null;
  }
}
