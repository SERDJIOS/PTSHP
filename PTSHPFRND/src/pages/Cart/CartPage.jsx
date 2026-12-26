// CartPage.jsx
import React, { useState } from "react";
import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import {
  changeQuantity,
  removeItem,
  updateQuantity,
} from "../../redux/cartSlice";
import styles from "./CartPage.module.css";
import OrderForm from "../../components/OrderForm/OrderForm";

// Компонент CartPage: отображает корзину, суммарную стоимость, количество товаров и форму оформления заказа
export default function CartPage() {
  const dispatch = useDispatch();
  // Извлекаем товары из хранилища Redux
  const cartItems = useSelector((state) => state.cart.items);

  // Локальное состояние для формы заказа
  const [form, setForm] = useState({ name: "", phone: "", email: "" });

  // Подсчитываем общее количество товаров
  const totalQuantity = cartItems.reduce(
    (total, item) => total + item.quantity,
    0
  );

  // Подсчитываем суммарную стоимость (с учётом скидочной цены, если есть)
  const totalPrice = cartItems.reduce(
    (total, item) =>
      item.discont_price === null
        ? total + item.price * item.quantity
        : total + item.discont_price * item.quantity,
    0
  );

  // Уменьшение или увеличение количества
  const handleChangeQuantity = (method, id) => {
    dispatch(changeQuantity({ method, value: 1, id }));
  };

  // Изменение количества через поле ввода
  const handleChangeInput = (id, currentValue) => {
    dispatch(updateQuantity({ id, quantity: currentValue }));
  };

  // Формирование данных для заказа, включая выбранные товары
  const orderData = {
    name: form.name,
    phone: form.phone,
    email: form.email,
    products: cartItems.map((item) => ({
      id: item.id,
      quantity: item.quantity,
      title: item.title,
      price: item.price,
      discont_price: item.discont_price || item.price,
      totalPrice: (item.discont_price || item.price) * item.quantity,
    })),
  };

  return (
    <div className={styles.ShoppingCart}>
      {/* Шапка корзины */}
      <div className={styles.ShoppingCartHeader}>
        <h2 className={styles.ShoppingCartHeaderTitle}>Shopping cart</h2>
        <span className={styles.ShoppingCartHeaderLine}></span>
        <Link to="/products">
          <div className={styles.ShoppingCartHeaderButton}>
            Back to the store
          </div>
        </Link>
      </div>

      {/* Если корзина пуста, выводим сообщение и кнопку для возврата к покупкам */}
      {cartItems.length === 0 ? (
        <div>
          <p className={styles.ShoppingCartEmptyWarning}>
            Looks like you have no items in your basket currently.
          </p>
          <Link className={styles.ShoppingCartContinueBtn} to="/products">
            <div className={styles.ShoppingCartContinueBtnBtn}>
              Continue shopping
            </div>
          </Link>
        </div>
      ) : (
        // Если в корзине есть товары, показываем список и детали заказа
        <div className={styles.ShoppingCartItemsBox}>
          <div className={styles.ShoppingCartItemsLeft}>
            {cartItems.map((item) => (
              <div className={styles.ShoppingCartItem} key={item.id}>
                <div className={styles.ShoppingCartItemImage}>
                  <img
                    src={`https://ptshp.onrender.com${item.image}`}
                    alt={item.title}
                  />
                </div>
                <div className={styles.ShoppingCartItemInfo}>
                  <div className={styles.ShoppingCartItemInfoLeft}>
                    <h4>{item.title}</h4>
                    {/* Управление количеством и показ цены */}
                    <div className={styles.ShoppingCartItemPrice}>
                      <div className={styles.ShoppingCartItemQuantity}>
                        <button
                          style={{ zIndex: 1 }}
                          onClick={() =>
                            handleChangeQuantity("decrement", item.id)
                          }
                        >
                          -
                        </button>
                        <input
                          style={{ position: "relative", right: "5px" }}
                          type="number"
                          min="1"
                          onChange={(e) =>
                            handleChangeInput(item.id, e.target.value)
                          }
                          value={item.quantity}
                        />
                        <button
                          style={{ position: "relative", right: "10px" }}
                          onClick={() => handleChangeQuantity("plus", item.id)}
                        >
                          +
                        </button>
                      </div>
                      {/* Показ цены: если есть скидка, показываем обе цены */}
                      <div className={styles.ShoppingCartItemPriceValue}>
                        {item.discont_price ? (
                          <>
                            <p className={styles.ShoppingCartDiscountPrice}>
                              ${item.discont_price * item.quantity}
                            </p>
                            <p className={styles.ShoppingCartDefaultPrice}>
                              ${item.price * item.quantity}
                            </p>
                          </>
                        ) : (
                          <p className={styles.ShoppingCartDiscountPrice}>
                            ${item.price * item.quantity}
                          </p>
                        )}
                      </div>
                    </div>
                  </div>
                  {/* Кнопка удаления товара из корзины */}
                  <div className={styles.ShoppingCartDeleteButtonBox}>
                    <button
                      className={styles.ShoppingCartDeleteButton}
                      onClick={() => dispatch(removeItem({ id: item.id }))}
                    >
                      X
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Правая панель с суммарными данными и формой заказа */}
          <div className={styles.ShoppingCartItemsRight}>
            <h3>Order details</h3>
            <p>{totalQuantity} items</p>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
              }}
            >
              <p>Total</p>
              <span className={styles.ShoppingCartTotalPrice}>
                ${totalPrice}
              </span>
            </div>

            {/* Форма заказа (имя, телефон, email), связанная с состоянием form */}
            <OrderForm
              orderData={orderData}
              form={form}
              onInputChange={(e) =>
                setForm({ ...form, [e.target.name]: e.target.value })
              }
            />
          </div>
        </div>
      )}
    </div>
  );
}
