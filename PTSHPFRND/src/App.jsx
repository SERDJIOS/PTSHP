import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Provider as ReduxProvider } from "react-redux";
import store from "./redux/store";

// Компоненты приложения
import Header from "./components/Header/Header";
import Footer from "./components/Footer/Footer";
import ModalWindow from "./components/modalWindow/ConnectedWindow";

// Страницы

import HomePage from "./pages/Home/HomePage";
import CategoriesPage from "./pages/Categories/CategoriesPage";
import ProductsPage from "./pages/Products/ProductsPage/ProductsPage";
import AllProducts from "./pages/Products/All/AllProducts";
import SaleProducts from "./pages/Products/Sale/SaleProducts";
import ProductDetails from "./pages/ProductDetails/ProductDetails";
import Cart from "./pages/Cart/CartPage";
import NotFound from "./pages/NotFound/NotFound";
import "./App.css";

function App() {
  return (

    <ReduxProvider store={store}>
      <BrowserRouter>
        <Header />
        <div className="container">
          <Routes>
        
            <Route path="/" element={<HomePage />} />
            <Route path="categories" element={<CategoriesPage />} />
            <Route
              path="categories/:categoryId"
              element={<ProductsPage />}
            />
            <Route path="products" element={<AllProducts />} />
            <Route
              path="discounted-products"
              element={<SaleProducts />}
            />
            <Route
              path="products/:productId"
              element={<ProductDetails />}
            />
            <Route path="cart" element={<Cart />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
          <Footer />
        </div>
        <ModalWindow/>
      </BrowserRouter>
    </ReduxProvider>
  );
}

export default App;
