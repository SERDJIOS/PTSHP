import { useParams } from "react-router-dom";
import React, { useEffect, useState } from "react";
import styles from "./ProductDetails.module.css";
import { addToCart } from "../../redux/cartSlice";
import { useDispatch } from "react-redux";
import Carousel from "../../components/carousel/carousel";
import NotFound from "../NotFound/NotFound";
import Button from "../../components/button/Button";

// Компонент ProductDetails: отображает страницу с деталями товара
export default function ProductDetails() {
  // Достаём productId из параметров URL
  const { productId } = useParams();

  // Локальное состояние для хранения данных о продукте, названии категории, загрузки и возможной ошибки
  const [product, setProduct] = useState(null);
  const [categoryName, setCategoryName] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  // Состояние для управления "раскрытием" описания
  const [isExpanded, setIsExpanded] = useState(false);
  // Состояние для управления количеством добавляемых единиц товара
  const [quantity, setQuantity] = useState(1);

  // Получаем dispatch из Redux
  const dispatch = useDispatch();

  // При монтировании компонента запрашиваем данные о товаре и затем о категории
  useEffect(() => {
    setIsLoading(true);

    fetch(`https://ptshp.onrender.com/products/${productId}`)
      .then((response) => response.json())
      .then((data) => {
        if (
          Array.isArray(data) &&
          data.length > 0 &&
          typeof data[0] === "object"
        ) {
          setProduct(data[0]);

          // Запрашиваем название категории, используя categoryId из продукта
          fetch(`https://ptshp.onrender.com/categories/${data[0].categoryId}`)
            .then((res) => res.json())
            .then((categoryRes) => {
              setCategoryName(categoryRes.category.title);
            })
            .catch((err) => {
              console.error("Error fetching category data:", err);
            });
        } else {
          console.log("No valid product data received");
        }
      })
      .catch((err) => {
        console.error("Error fetching product data:", err);
        setError("An error occurred fetching data. Please try again later.");
      })
      .finally(() => {
        setIsLoading(false);
      });
  }, [productId]);

  // Уменьшаем количество, если оно больше 1
  const handleDecrement = () => {
    if (quantity > 1) {
      setQuantity((prev) => prev - 1);
    }
  };

  // Увеличиваем количество
  const handleIncrement = () => {
    setQuantity((prev) => prev + 1);
  };

  // Переключаем режим чтения описания: "полный" или "обрезанный"
  const toggleReadMore = () => {
    setIsExpanded(!isExpanded);
  };

  // Пока данные подгружаются, показываем "Loading..."
  if (isLoading) {
    return <p>Loading...</p>;
  }

  // Если возникла ошибка, выводим её
  if (error) {
    return <p>{error}</p>;
  }

  // Если товар не найден, показываем страницу NotFound
  if (!product) {
    return <NotFound />;
  }

  // Расчёт основных данных о товаре
  const { title, price, discont_price, image, description } = product;
  const realPrice = discont_price || price;    // Цена "со скидкой" или обычная
  const oldPrice = discont_price ? price : null; // Оригинальная цена, если скидка есть
  const discountPercentage = discont_price
    ? Math.round(((price - discont_price) / price) * 100)
    : null;

  // Обрезаем описание для режима "Read more"
  const truncatedDescription =
    description.length > 683 ? `${description.slice(0, 683)}...` : description;

  return (
    <div className={styles.ProductDetailsPage}>
      {/* "Хлебные крошки" с путём: Главная -> Категории -> Текущий товар */}
      <Carousel
        items={[
          { path: "/", label: "Main page" },
          { path: "/categories", label: "Categories" },
          {
            path: `/categories/${product.categoryId}`,
            label: categoryName,
            // Если categoryName не загрузилось, считаем пункт активным
            isActive: categoryName === false,
          },
          { path: "", label: product.title, isActive: true, type: "title" },
        ]}
      />

      <div className={styles.ProductDetailsPageBox}>
        <div className={styles.ProductDetailsPageBox_item}>
          <div className={styles.ProductDetailsPageBox_itemImg_right}>
            {/* Изображение товара */}
            <img src={`https://ptshp.onrender.com${image}`} alt={title} />
          </div>

          <div className={styles.ProductDetailsPageBox_itemInfo}>
            {/* Заголовок товара */}
            <div className={styles.ProductDetailsPageBox_itemInfo_title}>
              <h4>{title}</h4>
            </div>

            {/* Блок с ценами и процентом скидки (если есть) */}
            <div className={styles.ProductDetailsPageBox_itemInfo_price}>
              <p className={styles.realPrice}>${realPrice}</p>
              {oldPrice && <p className={styles.discountPrice}>${oldPrice}</p>}
              {discountPercentage && (
                <div className={styles.discountPercent}>
                  <p>{discountPercentage}%</p>
                </div>
              )}
            </div>

            {/* Кнопки изменения количества и добавления в корзину */}
            <div className={styles.ProductDetailsPageBox_itemInfo_buttonsBox}>
              <div
                className={styles.ProductDetailsPageBox_itemInfo_buttonsCounter}
              >
                <button style={{ zIndex: 1 }} onClick={handleDecrement}>
                  -
                </button>
                <input
                  style={{ position: "relative", right: "5px" }}
                  type="number"
                  min="1"
                  value={quantity}
                  onChange={(e) =>
                    setQuantity(Math.max(1, parseInt(e.target.value) || 1))
                  }
                />
                <button
                  style={{ position: "relative", right: "10px" }}
                  onClick={handleIncrement}
                >
                  +
                </button>
              </div>

              {/* Кнопка добавления в корзину (Redux) */}
              <div
                className={
                  styles.ProductDetailsPageBox_itemInfo_buttonsAddButton
                }
              >
                <Button
                  activeText="Added"
                  onClick={(e) => {
                    e.preventDefault();
                    dispatch(addToCart({ ...product, quantity }));
                  }}
                >
                  Add to cart
                </Button>
              </div>
            </div>

            {/* Блок описания товара с возможностью показать больше/меньше */}
            <div className={styles.ProductDetailsPageBox_itemInfo_description}>
              <h6>Description</h6>
              {description.length < 683 ? (
                // Если описание короче определённой длины, выводим его целиком
                description
              ) : (
                // Иначе показываем "Read more / Read less"
                <>
                  <p>{isExpanded ? description : truncatedDescription}</p>
                  <button onClick={toggleReadMore}>
                    {isExpanded ? "Read less" : "Read more"}
                  </button>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
