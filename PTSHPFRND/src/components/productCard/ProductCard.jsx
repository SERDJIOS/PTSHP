import React from "react";
import { Link } from "react-router-dom";
import { useDispatch } from "react-redux";
import { addToCart } from "../../redux/cartSlice";
import Button from "../button/Button";
import styles from "./ProductCard.module.css";

// Компонент ProductCard: карточка товара с кнопкой добавления в корзину и меткой скидки
const ProductCard = ({ product }) => {
  const dispatch = useDispatch();

  // Обработчик клика по кнопке "Add to cart"
  const handleAddToCart = (event) => {
    // Предотвращаем переход по ссылке при клике на кнопку
    event.stopPropagation();
    event.preventDefault();
    // Отправляем действие добавления товара в корзину через Redux
    dispatch(addToCart({ ...product, quantity: 1 }));
  };

  // Рассчитываем процент скидки, если discont_price задан
  const discountPercentage = product.discont_price
    ? Math.round(
        ((product.price - product.discont_price) / product.price) * 100
      )
    : null;

  return (
    <div className={styles.productCard}>
      {/* Ссылка на страницу конкретного продукта */}
      <Link to={`/products/${product.id}`} className={styles.productCard_link}>
        <div className={styles.productCard_imgBox}>
          {/* Изображение товара */}
          <img
            src={`https://ptshp.onrender.com${product.image}`}
            alt={product.title}
            className={styles.productCard_img}
          />
          {/* Если есть скидочная цена, показываем метку скидки */}
          {product.discont_price && (
            <div className={styles.discountLabel}>
              <p>{discountPercentage}%</p>
            </div>
          )}
          {/* Блок с кнопкой добавления в корзину */}
          <div className={styles.productCard_buttonBox}>
            <Button activeText="Added" onClick={handleAddToCart}>
              Add to cart
            </Button>
          </div>
        </div>

        {/* Информация о товаре: заголовок и цены */}
        <div className={styles.productCard_info}>
          <h3 className={styles.productCard_title}>{product.title}</h3>
          <div className={styles.productCard_priceBox}>
            {product.discont_price ? (
              <>
                {/* Текущая (скидочная) цена */}
                <span className={styles.currentPrice}>
                  ${product.discont_price}
                </span>
                {/* Оригинальная, зачёркнутая цена */}
                <span className={styles.originalPrice}>${product.price}</span>
              </>
            ) : (
              // Если скидки нет, показываем обычную цену
              <span className={styles.currentPrice}>${product.price}</span>
            )}
          </div>
        </div>
      </Link>
    </div>
  );
};

export default ProductCard;
