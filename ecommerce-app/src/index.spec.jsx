import { cleanup } from '@testing-library/react';

afterEach(() => {
  cleanup();
});

import './utils/validaciones.spec.jsx';
import './auth/permisos.spec.jsx';
import './services/api.spec.jsx';
import './context/AuthContext.spec.jsx';
import './context/CartContext.spec.jsx';
import './components/common/Boton.spec.jsx';
import './components/common/MensajeError.spec.jsx';
import './components/store/SearchBar.spec.jsx';
import './components/store/CartTable.spec.jsx';
import './components/store/ProductList.spec.jsx';
import './components/store/FormularioCheckout.spec.jsx';
import './pages/store/Login.spec.jsx';
import './pages/store/Checkout.spec.jsx';
import './pages/admin/Admin.spec.jsx';
