import { configureStore } from "@reduxjs/toolkit";
import modalSlice from "./modalSlice";
import cartReducer from "./cartSlice";

// Создаём и настраиваем хранилище Redux
const store = configureStore({
  // Собираем все редьюсеры в одном месте
  reducer: {
    modal: modalSlice, // Управление состоянием модального окна
    cart: cartReducer, // Управление состоянием корзины
  },
  // Включаем Redux DevTools
  devTools: true,
});

// Подписываемся на изменения в хранилище
// и сохраняем состояние корзины в localStorage
store.subscribe(() => {
  localStorage.setItem("cartItems", JSON.stringify(store.getState().cart.items));
});

export default store;
