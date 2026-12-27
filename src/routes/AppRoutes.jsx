import { BrowserRouter, Routes, Route } from 'react-router-dom';
import AppLayout from "../layouts/AppLayout"
import Dashboard from '../pages/workspace/Dashboard';
import MenuPage from '../pages/workspace/MenuPage';
import CategoriesPage from '../pages/workspace/CategoriesPage';
import OrdersPage from '../pages/workspace/OrdersPage';
import CustomersPage from '../pages/workspace/CustomersPage';
import PaymentPage from '../pages/workspace/PaymentPage';
import ReviewsPage from '../pages/workspace/ReviewsPage';
import AccountPage from '../pages/preferences/AccountPage';
import SettingsPage from '../pages/preferences/SettingsPage';
import HelpDeskPage from '../pages/preferences/HelpDeskPage';
import ErrorPage from '../pages/workspace/ErrorPage';

function AppRoutes() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<AppLayout />}>
                    <Route path="/" element={<Dashboard />} />
                    <Route path="/products" element={<MenuPage />} />
                    <Route path="/categories" element={<CategoriesPage />} />
                    <Route path="/orders" element={<OrdersPage />} />
                    <Route path="/customers" element={<CustomersPage />} />
                    <Route path="/payments" element={<PaymentPage />} />
                    <Route path="/reviews" element={<ReviewsPage />} />
                    <Route path="/accounts" element={<AccountPage />} />
                    <Route path="/settings" element={<SettingsPage />} />
                    <Route path="/helps" element={<HelpDeskPage />} />
                </Route>
                <Route path="*" element={<ErrorPage />} />
            </Routes>
        </BrowserRouter>
    )
}

export default AppRoutes
