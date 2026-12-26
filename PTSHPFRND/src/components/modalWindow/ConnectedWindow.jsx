import { useSelector, useDispatch } from "react-redux";
import { closeModal } from "../../redux/modalSlice";
import React from "react";
import Modal from "./Modal";

// Компонент ConnectedWindow: управляет отображением модального окна, используя состояние из Redux
export default function ConnectedWindow() {
  // Извлекаем данные (isOpen, title) из хранилища Redux
  const { isOpen, title } = useSelector((state) => state.modal);
  // Получаем функцию dispatch для отправки экшенов в Redux
  const dispatch = useDispatch();

  // Закрываем модальное окно, отправив экшен closeModal
  function handleClose() {
    dispatch(closeModal());
  }

  return (
    <>
      <Modal isOpen={isOpen} onClose={handleClose}>
        <div>
          <h2>{title}</h2>
          <div>
            <p>Your order has been successfully placed on the website.</p>
            <p>A manager will contact you shortly to confirm your order.</p>
          </div>
        </div>
      </Modal>
    </>
  );
}
