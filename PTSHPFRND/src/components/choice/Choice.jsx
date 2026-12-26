import React, { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { Box, Typography } from "@mui/material";

export default function Choice() {
  const [images, setImages] = useState([]);
  const containerRef = useRef(null);

  // Загружаем категории
  useEffect(() => {
    fetch("https://ptshp.onrender.com/categories/all")
      .then((res) => {
        if (!res.ok) {
          throw new Error(`Error! status: ${res.status}`);
        }
        return res.json();
      })
      .then((data) => setImages(data))
      .catch((error) => {
        console.error("There was an error fetching the data!", error);
      });
  }, []);

  // Обработчик движения курсора по контейнеру
  const handleMouseMove = (e) => {
    // На сенсорных экранах ленту листают пальцем
    if (!window.matchMedia("(hover: hover)").matches) return;

    const container = containerRef.current;
    if (!container) return;

    // Позиция контейнера относительно окна
    const rect = container.getBoundingClientRect();
    // Текущая X-координата курсора внутри контейнера
    const x = e.clientX - rect.left;

    // Максимальная прокрутка по горизонтали
    const maxScrollLeft = container.scrollWidth - container.clientWidth;

    // Доля (0..1), где находится курсор по ширине контейнера
    const scrollRatio = x / container.clientWidth;

    // Прокрутка = доля * максимально возможная прокрутка
    container.scrollLeft = scrollRatio * maxScrollLeft;
  };

  return (
    <Box sx={{ maxWidth: 1440, margin: "0 auto", my: 10, px: 2 }}>
      {/* Заголовок и кнопка "All categories" */}
      <Box
        sx={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          mx: 3,
          mb: 5,
        }}
      >
        <Typography
          variant="h3"
          sx={{
            fontSize: "clamp(28px, 6vw, 64px)",
            fontWeight: 700,
            textAlign: "left",
            mr: 3,
          }}
        >
          Categories
        </Typography>
        <Box sx={{ flex: 1, borderBottom: "1px solid #DDDDDD" }} />
        <Link to="/categories">
          <Box
            sx={{
              whiteSpace: "nowrap",
              fontSize: "clamp(10px, 1.5vw, 16px)",
              fontWeight: 500,
              color: "var(--text-primary)",
              border: "1px solid #0D50FF",
              borderRadius: "6px",
              padding: "8px 16px",
              ml: 3,
              ":hover": { backgroundColor: "#10e8" },
              ":active": { color: "#282828" },
            }}
          >
            All categories
          </Box>
        </Link>
      </Box>

      {/* Контейнер с категориями */}
      <Box
        ref={containerRef}
        sx={{
          display: "flex",
          overflowX: "hidden",
          "@media (hover: none)": {
            overflowX: "auto",
            scrollSnapType: "x proximity",
            scrollbarWidth: "none",
            "&::-webkit-scrollbar": { display: "none" },
          },
          overflowY: "visible",
          cursor: "pointer",
          minHeight: "420px",
        }}
        onMouseMove={handleMouseMove}
      >
        {images.map((category) => (
          <Box
            key={category.id}
            sx={{
              width: { xs: 260, sm: 300 },
              scrollSnapAlign: "start",
              mx: { xs: 1, sm: 2 },
              textAlign: "center",
              flexShrink: 0,
            }}
          >
            <Link to={`/categories/${category.id}`}>
              <Box
                component="img"
                src={`https://ptshp.onrender.com${category.image}`}
                alt={category.title}
                sx={{
                  width: "100%",
                  height: "350px",
                  borderRadius: "8px",
                  objectFit: "cover",
                }}
              />
              <Typography
                sx={{
                  mt: 2,
                  color: "var(--text-primary)",
                  fontSize: "clamp(12px, 1.8vw, 20px)",
                  fontWeight: 500,
                  textTransform: "none",
                  ":hover": { textDecoration: "underline" },
                  ":active": { color: "#282828" },
                }}
              >
                {category.title}
              </Typography>
            </Link>
          </Box>
        ))}
      </Box>
    </Box>
  );
}
