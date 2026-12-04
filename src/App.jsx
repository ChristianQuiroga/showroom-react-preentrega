import { Routes, Route } from "react-router-dom";
import ProtectedRoute from "./components/ProtectedRoute/ProtectedRoute";

import Layout from "./components/Layout/Layout";
import ItemListContainerProductos from "./components/Product/ItemListContainer/ItemListContainerProductos";
import ProductDetail from "./components/Product/ProductDetail/ProductDetail";

import FormularioContainer from "./components/FormularioContainer/FormularioContainer";
import TeamListContainer from "./components/Team/TeamListContainer/TeamListContainer";
import CartPage from "./pages/Cart/CartPage";

import Home from "./pages/Home/Home";
import LoginPage from "./pages/Auth/LoginPage";
import RegisterPage from "./pages/Auth/RegisterPage";

import { CouponManagement } from "./components/CouponManagement/CouponManagement";
import { ProductManagementContainer } from "./components/ProductManagement/ProductManagementContainer";

function App() {
  return (
    /*<Layout>
      <ItemListContainerProductos />
      <FormularioContainer />
    </Layout>
    */

    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />

        <Route path="/productos" element={<ItemListContainerProductos />} />

        <Route path="/producto/:id" element={<ProductDetail />} />

        <Route
          path="/nosotros"
          element={<TeamListContainer Mensaje="Nuestro equipo" />}
        />

        <Route path="/contacto" element={<h1>Contacto</h1>} />

        <Route path="carrito" element={<CartPage />} />

        <Route path="/login" element={<LoginPage />} />
        <Route path="/registro" element={<RegisterPage />} />

        <Route
          path="/alta"
          element={
            <ProtectedRoute allowedRoles={["admin"]}>
              <FormularioContainer />
            </ProtectedRoute>
          }
        />

        <Route
          path="/admin/productos"
          element={
            <ProtectedRoute allowedRoles={["admin"]}>
              <ProductManagementContainer />
            </ProtectedRoute>
          }
        />

        <Route
          path="/admin/cupones"
          element={
            <ProtectedRoute allowedRoles={["admin"]}>
              <CouponManagement />
            </ProtectedRoute>
          }
        />

        <Route path="*" element={<h1>Página No econtrada</h1>} />
      </Route>
    </Routes>
  );
}

export default App;
