import { createSlice } from "@reduxjs/toolkit";

// Начальное состояние корзины. 
// Пытаемся получить состояние из localStorage, чтобы сохранять товары при перезагрузке страницы.
const initialState = {
  items: JSON.parse(localStorage.getItem("cartItems")) || [],
};

// Создаём slice Redux для управления корзиной
const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    // Экшен "addToCart": добавляет товар в корзину или увеличивает количество, если товар уже есть
    addToCart: (state, action) => {
      const { id, title, image, price, discont_price, quantity } = action.payload;
      const existingItem = state.items.find((item) => item.id === id);

      if (existingItem) {
        // Если товар уже в корзине, просто увеличиваем его количество
        state.items = state.items.map((item) => {
          if (item.id === id) {
            item.quantity += quantity || 1;
          }
          return item;
        });
      } else {
        // Иначе добавляем новый товар в список
        state.items.push({
          id,
          quantity: quantity || 1,
          title,
          image,
          price,
          discont_price,
        });
      }
    },

    // Экшен "changeQuantity": увеличивает или уменьшает количество товара по переданному методу
    changeQuantity: (state, { payload }) => {
      const { method, value, id } = payload;
      state.items = state.items.map((item) => {
        if (item.id === id) {
          // "decrement" - уменьшаем, "plus" - увеличиваем
          if (method === "decrement") {
            item.quantity -= item.quantity - value >= 0 ? value : 0;
          } else {
            item.quantity += value;
          }
        }
        return item;
      });
    },

    // Экшен "updateQuantity": напрямую устанавливает количество для конкретного товара
    updateQuantity: (state, action) => {
      const { id, quantity } = action.payload;
      state.items = state.items.map((item) => {
        if (item.id === id) {
          item.quantity = quantity;
        }
        return item;
      });
    },

    // Экшен "removeItem": удаляет товар из корзины по ID
    removeItem: (state, action) => {
      const { id } = action.payload;
      state.items = state.items.filter((item) => item.id !== id);
    },

    // Экшен "clearCart": полностью очищает корзину
    clearCart: (state) => {
      state.items = [];
    },
  },
});

// Экспортируем сгенерированные экшены и сам редьюсер
export const {
  addToCart,
  changeQuantity,
  updateQuantity,
  removeItem,
  clearCart,
} = cartSlice.actions;

export default cartSlice.reducer;
