import { lazy } from 'react';
import { Route, Routes, useParams } from 'react-router';
import { Layout } from './components/layout/Layout/Layout';
import { RequireAuth } from './components/layout/RequireAuth';
import { ScrollToTop } from './components/layout/ScrollToTop';

const UiPage = lazy(() =>
  import('./pages/UiPage/UiPage').then((module) => ({ default: module.UiPage })),
);
const NotFoundPage = lazy(() =>
  import('./pages/NotFoundPage/NotFoundPage').then((module) => ({
    default: module.NotFoundPage,
  })),
);
const PlaceholderPage = lazy(() =>
  import('./pages/PlaceholderPage/PlaceholderPage').then((module) => ({
    default: module.PlaceholderPage,
  })),
);
const HomePage = lazy(() =>
  import('./pages/HomePage/HomePage').then((module) => ({
    default: module.HomePage,
  })),
);
const CategoryPage = lazy(() =>
  import('./pages/CategoryPage/CategoryPage').then((module) => ({
    default: module.CategoryPage,
  })),
);
const SearchPage = lazy(() =>
  import('./pages/SearchPage/SearchPage').then((module) => ({
    default: module.SearchPage,
  })),
);
const ProductPage = lazy(() =>
  import('./pages/ProductPage/ProductPage').then((module) => ({
    default: module.ProductPage,
  })),
);
const CartPage = lazy(() =>
  import('./pages/CartPage/CartPage').then((module) => ({
    default: module.CartPage,
  })),
);
const CheckoutPage = lazy(() =>
  import('./pages/CheckoutPage/CheckoutPage').then((module) => ({
    default: module.CheckoutPage,
  })),
);
const SignUpPage = lazy(() =>
  import('./pages/SignUpPage/SignUpPage').then((module) => ({
    default: module.SignUpPage,
  })),
);
const LoginPage = lazy(() =>
  import('./pages/LoginPage/LoginPage').then((module) => ({
    default: module.LoginPage,
  })),
);
const ProfilePage = lazy(() =>
  import('./pages/ProfilePage/ProfilePage').then((module) => ({
    default: module.ProfilePage,
  })),
);

const stylesList = ['all', 'casual', 'formal', 'party', 'gym'];

function CategoryRoute() {
  const { style } = useParams();
  if (!style || !stylesList.includes(style)) {
    return <NotFoundPage />;
  }
  return <CategoryPage />;
}

export function App() {
  return (
    <>
      <ScrollToTop />
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/category/:style" element={<CategoryRoute />} />
          <Route path="/product/:id" element={<ProductPage />} />
          <Route path="/search" element={<SearchPage />} />
          <Route path="/cart" element={<CartPage />} />
          <Route path="/sign-up" element={<SignUpPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route
            path="/profile"
            element={
              <RequireAuth>
                <ProfilePage />
              </RequireAuth>
            }
          />
          <Route path="/checkout" element={<CheckoutPage />} />
          <Route path="/order/:number" element={<PlaceholderPage title="Order" />} />
          <Route path="/ui" element={<UiPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </>
  );
}
