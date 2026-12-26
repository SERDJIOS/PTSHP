import React, { useState } from "react";
import { useForm } from "react-hook-form";
import {
  Box,
  Button,
  CircularProgress,
  Snackbar,
  Alert,
  TextField,
} from "@mui/material";
import petsForm from "../../assets/petsForm.svg";
import styles from "./DiscountForm.module.css";

// Компонент DiscountForm: форма для получения 5% скидки на первый заказ
export default function DiscountForm() {
  // Хук useForm для контроля и валидации формы
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  // Управление состояниями загрузки, показа уведомления и отправки формы
  const [isLoading, setIsLoading] = useState(false);
  const [showAlert, setShowAlert] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  // Обработчик отправки формы
  const onSubmit = async (data) => {
    setIsLoading(true);
    try {
      // Отправляем данные формы на сервер
      const response = await fetch("https://ptshp.onrender.com/sale/send", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      // Проверяем успешность запроса
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      // Парсим ответ
      await response.json();

      // Если запрос успешен, показываем уведомление и статус "Отправлено"
      setShowAlert(true);
      setIsSubmitted(true);
      setTimeout(() => setShowAlert(false), 3000);
    } catch (error) {
      console.error("Error submitting form", error);
    } finally {
      setIsLoading(false);
    }
  };

  // Вывод JSX-разметки формы
  return (
    <div className={styles.container}>
      <h2 className={styles.title}>5% off on the first order</h2>

      <div className={styles.content}>
        {/* Левая часть с изображением */}
        <div className={styles.imageWrapper}>
          <img src={petsForm} alt="pets" className={styles.image} />
        </div>

        {/* Правая часть с формой */}
        <div className={styles.formWrapper}>
          <Box
            component="form"
            onSubmit={handleSubmit(onSubmit)}
            className={styles.form}
          >
            {/* Поле ввода "Name" */}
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
            />

            {/* Поле ввода "Phone" */}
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
            />

            {/* Поле ввода "Email" */}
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
            />

            {/* Кнопка отправки формы */}
            <Button
              type="submit"
              variant="contained"
              disabled={isLoading}
              endIcon={isLoading && <CircularProgress size={20} />}
              sx={{
                width: "100%",
                height: "58px",
                fontSize: "20px",
                marginTop: "32px",
                textTransform: "none",

                transition: "all 0.3s",
                backgroundColor: "#ffffff",
                color: "#282828",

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
                ? "Request Submitted"
                : isLoading
                ? "Submitting..."
                : "Get a discount"}
            </Button>
          </Box>
        </div>
      </div>

      {/* Всплывающее уведомление о подтверждении отправки формы */}
      {showAlert && (
        <Snackbar open={showAlert}>
          <Alert severity="success">Form submitted successfully!</Alert>
        </Snackbar>
      )}
    </div>
  );
}
