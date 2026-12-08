import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { CartProvider } from './context/CartContext';
import ProtectedRoute from './auth/ProtectedRoute';
import { ROLES } from './auth/permisos';

// Layouts
import StoreLayout from './components/layout/StoreLayout';
import AdminLayout from './components/admin/AdminLayout';

// Páginas de Tienda (src/pages/store/)
import Home from './pages/store/Home';
import Productos from './pages/store/Productos';
import Ofertas from './pages/store/Ofertas';
import Categorias from './pages/store/Categorias';
import DetalleProducto from './pages/store/DetalleProducto';
import Carrito from './pages/store/Carrito';
import Checkout from './pages/store/Checkout';
import CompraExitosa from './pages/store/CompraExitosa';
import PagoFallido from './pages/store/PagoFallido';
import MisCompras from './pages/store/MisCompras';
import Login from './pages/store/Login';
import Registro from './pages/store/Registro';
import Nosotros from './pages/store/Nosotros';
import Blogs from './pages/store/Blogs';
import Contacto from './pages/store/Contacto';

// Páginas adicionales de servicios y bienestar de mascotas conservadas del proyecto
import Servicios from './pages/Servicios';
import Mascotas from './pages/Mascotas';
import Salud from './pages/Salud';
import Asesoria from './pages/Asesoria';
import Entrega from './pages/Entrega';

// Páginas de Administración (src/pages/admin/)
import Dashboard from './pages/admin/Dashboard';
import ProductosAdmin from './pages/admin/ProductosAdmin';
import CategoriasAdmin from './pages/admin/CategoriasAdmin';
import Ordenes from './pages/admin/Ordenes';
import UsuariosAdmin from './pages/admin/UsuariosAdmin';
import Reportes from './pages/admin/Reportes';
import Perfil from './pages/admin/Perfil';

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <CartProvider>
          <Routes>
            {/* Rutas públicas y de cliente con StoreLayout */}
            <Route element={<StoreLayout />}>
              <Route path="/" element={<Home />} />
              <Route path="/productos" element={<Productos />} />
              <Route path="/productos/:id" element={<DetalleProducto />} />
              <Route path="/ofertas" element={<Ofertas />} />
              <Route path="/categorias" element={<Categorias />} />
              <Route path="/carrito" element={<Carrito />} />
              <Route path="/checkout" element={<Checkout />} />
              <Route path="/compra-exitosa" element={<CompraExitosa />} />
              <Route path="/pago-fallido" element={<PagoFallido />} />
              <Route
                path="/mis-compras"
                element={
                  <ProtectedRoute>
                    <MisCompras />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/perfil"
                element={
                  <ProtectedRoute>
                    <main style={{ maxWidth: '800px', margin: '30px auto' }}>
                      <Perfil />
                    </main>
                  </ProtectedRoute>
                }
              />
              <Route path="/login" element={<Login />} />
              <Route path="/registro" element={<Registro />} />
              <Route path="/nosotros" element={<Nosotros />} />
              <Route path="/blogs" element={<Blogs />} />
              <Route path="/contacto" element={<Contacto />} />
              <Route path="/servicios" element={<Servicios />} />
              <Route path="/mascotas" element={<Mascotas />} />
              <Route path="/salud" element={<Salud />} />
              <Route path="/asesoria" element={<Asesoria />} />
              <Route path="/entrega" element={<Entrega />} />
            </Route>

            {/* Rutas protegidas del Panel de Administración (/admin/...) */}
            <Route
              path="/admin"
              element={
                <ProtectedRoute roles={[ROLES.ADMIN, ROLES.VENDEDOR]}>
                  <AdminLayout />
                </ProtectedRoute>
              }
            >
              <Route index element={<Dashboard />} />
              <Route path="productos" element={<ProductosAdmin />} />
              <Route path="categorias" element={<CategoriasAdmin />} />
              <Route path="ordenes" element={<Ordenes />} />
              <Route path="reportes" element={<Reportes />} />
              <Route path="perfil" element={<Perfil />} />
              <Route
                path="usuarios"
                element={
                  <ProtectedRoute roles={[ROLES.ADMIN]}>
                    <UsuariosAdmin />
                  </ProtectedRoute>
                }
              />
            </Route>
          </Routes>
        </CartProvider>
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;
