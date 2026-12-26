import React, { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { Box, Typography } from "@mui/material";
import ProductCard from "../productCard/ProductCard";
import { addToCart } from "../../redux/cartSlice";

export default function ChoiceSale() {
  const [products, setProducts] = useState([]);
  const containerRef = useRef(null);

  // 1. Загружаем товары
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await fetch("https://ptshp.onrender.com/products/all");
        if (!response.ok) {
          throw new Error(`Error! Status: ${response.status}`);
        }
        const data = await response.json();
        setProducts(data);
      } catch (error) {
        console.error("Error fetching data:", error);
      }
    };

    fetchProducts();
  }, []);

  // 2. Фильтруем товары, у которых есть скидка
  const discountedProducts = products.filter(
    (product) => product.discont_price
  );

  // 3. Логика прокрутки при движении курсора
  const handleMouseMove = (e) => {
    // На сенсорных экранах ленту листают пальцем
    if (!window.matchMedia("(hover: hover)").matches) return;

    const container = containerRef.current;
    if (!container) return;

    const rect = container.getBoundingClientRect();
    const x = e.clientX - rect.left;

    const maxScrollLeft = container.scrollWidth - container.clientWidth;
    const scrollRatio = x / container.clientWidth;

    container.scrollLeft = scrollRatio * maxScrollLeft;
  };

  return (
    <Box sx={{ maxWidth: 1440, maxHeight: 540, flexGrow: 1, m: "0 auto", mt: 10, p: "10px 16px" }}>
      {/* Заголовок "Sale" и ссылка "All sales" */}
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
          Sale
        </Typography>
        <Box sx={{ width: "100%", borderBottom: "1px solid #DDDDDD"  }} />
        <Link to="/discounted-products">
          <Box
            sx={{
              whiteSpace: "nowrap",
              fontSize: "clamp(10px, 1.5vw, 16px)",
              fontWeight: 500,
              color: "var(--text-primary)",
              border: "1px solid #0D50FF",
              borderRadius: "6px",
              padding: "8px 16px",
              minWidth: "fit-content",
              ":hover": { backgroundColor: "#10e8" },
              ":active": { color: "#282828" },
              ml: 3,
            }}
          >
            All sales
          </Box>
        </Link>
      </Box>

      {/* Горизонтальный контейнер с товарами со скидкой */}
      <Box sx={{ position: "relative", px: { xs: 0, sm: 3 } }}>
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
            cursor: "pointer",
          }}
          onMouseMove={handleMouseMove}
        >
          {discountedProducts.map((product) => (
            <Box
              key={product.id}
              sx={{
                width: { xs: 260, sm: 300 },
                scrollSnapAlign: "start",
                mx: { xs: 1, sm: 2 },
                flexShrink: 0,
              }}
            >
              <ProductCard product={product} addToCart={addToCart} />
            </Box>
          ))}
        </Box>
      </Box>
    </Box>
  );
}
