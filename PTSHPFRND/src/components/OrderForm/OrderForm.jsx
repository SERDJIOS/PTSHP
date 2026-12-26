import React from "react";
import { useForm } from "react-hook-form";
import { useDispatch } from "react-redux";
import { openModal } from "../../redux/modalSlice";
import { clearCart } from "../../redux/cartSlice";
import { Box, TextField, Button, Snackbar, Alert } from "@mui/material";
import styles from "./OrderForm.module.css";

export default function OrderForm({ orderData, form = {}, onInputChange }) {
  // Инициализация react-hook-form
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  // Локальные состояния для MUI Alert и индикатора загрузки
  const [showAlert, setShowAlert] = React.useState(false);
  const [isLoading, setIsLoading] = React.useState(false);
  const [isSubmitted, setIsSubmitted] = React.useState(false);

  // Подключаем Redux
  const dispatch = useDispatch();

  // Сабмит формы
  const onSubmit = async (data) => {
    setIsLoading(true);
    try {
      // Отправка запроса на сервер
      const response = await fetch("https://ptshp.onrender.com/order/send", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, products: orderData.products }),
      });

      if (!response.ok) {
        throw new Error(`HTTP error! Status: ${response.status}`);
      }

      const result = await response.json();
      console.log("Server response:", result);

      // Показываем Alert на несколько секунд
      setShowAlert(true);
      setIsSubmitted(true);
      setTimeout(() => setShowAlert(false), 3000);

      // Вызываем функцию, которая открывает модальное «Congratulations!»
      handlePlaceOrder();
    } catch (error) {
      console.error("Error submitting form", error);
    } finally {
      setIsLoading(false);
    }
  };

  // Действия после успешного заказа
  function handlePlaceOrder() {
    // Открываем модальное окно
    dispatch(openModal({ title: "Congratulations!" }));
    // Через секунду очищаем корзину (можно настроить другое время)
    setTimeout(() => {
      dispatch(clearCart());
    }, 1000);
  }

  // Начальные значения полей (если нужно контролировать их извне)
  const nameValue = form?.name || "";
  const phoneValue = form?.phone || "";
  const emailValue = form?.email || "";

  return (
    <Box className={styles.container}>
      <form onSubmit={handleSubmit(onSubmit)} className={styles.form}>
        {/* Поле "Name" */}
        <TextField
          {...register("name", {
            required: "Name is required",
            minLength: {
              value: 2,
              message: "Name must be at least 2 characters",
            },
          })}
          error={!!errors.name}
          helperText={errors.name && errors.name.message}
          label="Name"
          variant="outlined"
          fullWidth
          margin="dense"
          value={nameValue}
          onChange={onInputChange}
          name="name"
          FormHelperTextProps={{ style: { fontSize: "20px" } }}
        />

        {/* Поле "Phone" */}
        <TextField
          {...register("phone", {
            required: "Phone is required",
            minLength: {
              value: 16,
              message: "Phone must be at least 16 characters",
            },
          })}
          error={!!errors.phone}
          helperText={errors.phone && errors.phone.message}
          label="Phone"
          variant="outlined"
          fullWidth
          margin="dense"
          value={phoneValue}
          onChange={onInputChange}
          name="phone"
          FormHelperTextProps={{ style: { fontSize: "20px" } }}
        />

        {/* Поле "Email" */}
        <TextField
          {...register("email", {
            required: "Email is required",
            pattern: {
              value: /\S+@\S+\.\S+/,
              message: "Entered value does not match email format",
            },
          })}
          error={!!errors.email}
          helperText={errors.email && errors.email.message}
          label="Email"
          variant="outlined"
          fullWidth
          margin="dense"
          value={emailValue}
          onChange={onInputChange}
          name="email"
          FormHelperTextProps={{ style: { fontSize: "20px" } }}
        />

        {/* Кнопка отправки формы */}
        <Button
          type="submit"
          sx={{
            width: "100%",
            height: "58px",
            fontSize: "20px",
            marginTop: "32px",
            textTransform: "none",
            boxShadow: "none",
            transition: "all 0.3s",

            backgroundColor: "#0D50FF",
            color: "#ffffff",

            "&:hover": {
              backgroundColor: "#282828",
              color: "#ffffff",
              boxShadow: "none",
            },

            "&:active": {
              backgroundColor: "#333333",
              color: "#ffffff",
            },

            "&.Mui-disabled": {
              backgroundColor: "#f1f1f1",
              color: "#999999",
            },
          }}
        >
          {isSubmitted
            ? "The Order is Placed"
            : isLoading
            ? "Submitting..."
            : "Order"}
        </Button>
      </form>

      {/* Всплывающее уведомление о подтверждении отправки (MUI Snackbar) */}
      {showAlert && (
        <Snackbar open={showAlert}>
          <Alert severity="success">Form submitted successfully!</Alert>
        </Snackbar>
      )}
    </Box>
  );
}
