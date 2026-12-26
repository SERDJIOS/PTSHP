import React, { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { Box, Typography } from "@mui/material";

// Скорость автопрокрутки на телефоне, пикселей в секунду
const AUTO_SCROLL_SPEED = 75;
// Пауза после касания, прежде чем лента снова поедет, мс
const RESUME_DELAY = 2000;

export default function Choice() {
  const [images, setImages] = useState([]);
  const [isTouch] = useState(() => window.matchMedia("(hover: none)").matches);
  const containerRef = useRef(null);

  // На телефоне список выводится дважды, чтобы лента крутилась по кругу без рывка
  const items = isTouch ? [...images, ...images] : images;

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

  // Медленная автопрокрутка на сенсорных экранах; касание ставит её на паузу
  useEffect(() => {
    const container = containerRef.current;
    if (!isTouch || !container || images.length === 0) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let frame;
    let timer;
    let lastTime = null;
    let paused = false;
    let position = container.scrollLeft;

    const step = (time) => {
      if (!paused && lastTime !== null) {
        // Ширина одного полного набора категорий
        const loopWidth =
          container.children[images.length].offsetLeft -
          container.children[0].offsetLeft;
        // Ограничиваем шаг, чтобы лента не прыгала после возврата на вкладку
        const delta = Math.min(time - lastTime, 50);
        position += (AUTO_SCROLL_SPEED * delta) / 1000;
        if (position >= loopWidth) position -= loopWidth;
        container.scrollLeft = position;
      }
      lastTime = time;
      frame = requestAnimationFrame(step);
    };

    const pause = () => {
      paused = true;
      clearTimeout(timer);
    };
    const resumeLater = () => {
      clearTimeout(timer);
      timer = setTimeout(() => {
        position = container.scrollLeft;
        paused = false;
      }, RESUME_DELAY);
    };
    let touching = false;
    const handleTouchStart = () => {
      touching = true;
      pause();
    };
    const handleTouchEnd = () => {
      touching = false;
      resumeLater();
    };
    // Пока лента докатывается по инерции, отсчёт паузы начинается заново
    const handleScroll = () => {
      if (paused && !touching) resumeLater();
    };

    container.addEventListener("touchstart", handleTouchStart, { passive: true });
    container.addEventListener("touchend", handleTouchEnd);
    container.addEventListener("touchcancel", handleTouchEnd);
    container.addEventListener("scroll", handleScroll, { passive: true });
    frame = requestAnimationFrame(step);

    return () => {
      cancelAnimationFrame(frame);
      clearTimeout(timer);
      container.removeEventListener("touchstart", handleTouchStart);
      container.removeEventListener("touchend", handleTouchEnd);
      container.removeEventListener("touchcancel", handleTouchEnd);
      container.removeEventListener("scroll", handleScroll);
    };
  }, [images, isTouch]);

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
            scrollbarWidth: "none",
            "&::-webkit-scrollbar": { display: "none" },
          },
          overflowY: "visible",
          cursor: "pointer",
          minHeight: "420px",
        }}
        onMouseMove={handleMouseMove}
      >
        {items.map((category, index) => (
          <Box
            key={index}
            aria-hidden={index >= images.length || undefined}
            sx={{
              width: { xs: 260, sm: 300 },
              mx: { xs: 1, sm: 2 },
              textAlign: "center",
              flexShrink: 0,
            }}
          >
            <Link
              to={`/categories/${category.id}`}
              tabIndex={index >= images.length ? -1 : undefined}
            >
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
