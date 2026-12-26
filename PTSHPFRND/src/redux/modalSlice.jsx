import { createSlice } from "@reduxjs/toolkit";

// Начальное состояние для модального окна
// isOpen — флаг, открыто ли окно; title — заголовок; price — цена (при необходимости)
const initialState = {
  isOpen: false,
  title: null,
  price: null,
};

const modalSlice = createSlice({
  name: "modal",
  initialState,
  reducers: {
    // Открывает модальное окно, передавая title и price через payload
    openModal: (state, { payload }) => {
      state.isOpen = true;
      state.title = payload.title;
      state.price = payload.price;
    },
    // Закрывает модальное окно и сбрасывает состояние
    closeModal: (state) => {
      state.isOpen = false;
      state.title = null;
      state.contentId = null;
    },
  },
});

// Экспортируем экшены и редьюсер, чтобы использовать в приложении
export const { openModal, closeModal } = modalSlice.actions;
export default modalSlice.reducer;
