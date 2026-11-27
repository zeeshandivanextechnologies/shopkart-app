import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import MainLayout from './layouts/MainLayout';

// Auth View
import AdminLogin from './pages/auth/AdminLogin';

// Main Dashboard
import AdminDashboard from './pages/dashboard/AdminDashboard';

// Product Management (8 to 16)
import AllProducts from './pages/products/AllProducts';
import AddProduct from './pages/products/AddProduct';
import EditProduct from './pages/products/EditProduct';
import ProductDetails from './pages/products/ProductDetails';
import ProductApproval from './pages/products/ProductApproval';
import ProductVariants from './pages/products/ProductVariants';
import ProductReviews from './pages/products/ProductReviews';
import ProductStock from './pages/products/ProductStock';
import BulkProductUpload from './pages/products/BulkProductUpload';

// Category & Brand Management (17 to 23)
import AllCategories from './pages/categories/AllCategories';
import AddCategory from './pages/categories/AddCategory';
import EditCategory from './pages/categories/EditCategory';
import Subcategories from './pages/categories/Subcategories';
import AllBrands from './pages/brands/AllBrands';
import AddBrand from './pages/brands/AddBrand';
import ManageBrands from './pages/brands/ManageBrands';

// Order Management (24 to 32)
import {
  AllOrders,
  NewOrders,
  ProcessingOrders,
  ShippedOrders,
  DeliveredOrders,
  CancelledOrders,
  ReturnRequests,
} from './pages/orders/OrderPages';
import ExchangeRequests from './pages/orders/ExchangeRequests';
import RefundManagement from './pages/orders/RefundManagement';

// Customer Management (33 to 37)
import AllCustomers from './pages/customers/AllCustomers';
import CustomerDetails from './pages/customers/CustomerDetails';
import CustomerOrders from './pages/customers/CustomerOrders';
import CustomerReviews from './pages/customers/CustomerReviews';
import BlockUnblockCustomer from './pages/customers/BlockUnblockCustomer';

// Seller Management (38 to 44)
import AllSellers from './pages/sellers/AllSellers';
import AddSeller from './pages/sellers/AddSeller';
import SellerDetails from './pages/sellers/SellerDetails';
import SellerKYC from './pages/sellers/SellerKYC';
import SellerApproval from './pages/sellers/SellerApproval';
import SellerCommission from './pages/sellers/SellerCommission';
import SellerPayments from './pages/sellers/SellerPayments';

// Delivery Management (45 to 50)
import AllDeliveryPartners from './pages/delivery/AllDeliveryPartners';
import AddDeliveryPartner from './pages/delivery/AddDeliveryPartner';
import AssignOrders from './pages/delivery/AssignOrders';
import DeliveryTracking from './pages/delivery/DeliveryTracking';
import DeliveryZones from './pages/delivery/DeliveryZones';
import DeliveryCharges from './pages/delivery/DeliveryCharges';

// Marketing Management (51 to 57)
import BannerManagement from './pages/marketing/BannerManagement';
import CouponManagement from './pages/marketing/CouponManagement';
import FlashSaleManagement from './pages/marketing/FlashSaleManagement';
import OffersManagement from './pages/marketing/OffersManagement';
import PushNotifications from './pages/marketing/PushNotifications';
import ReferralManagement from './pages/marketing/ReferralManagement';
import LoyaltyProgram from './pages/marketing/LoyaltyProgram';

// Finance Management (58 to 65)
import AllTransactions from './pages/finance/AllTransactions';
import PaymentManagement from './pages/finance/PaymentManagement';
import WalletManagement from './pages/finance/WalletManagement';
import CommissionReports from './pages/finance/CommissionReports';
import GSTTaxManagement from './pages/finance/GSTTaxManagement';
import InvoiceManagement from './pages/finance/InvoiceManagement';

// Website & App Management (66 to 72)
import HomePageManagement from './pages/cms/HomePageManagement';
import SliderManagement from './pages/cms/SliderManagement';
import StaticPages from './pages/cms/StaticPages';
import FAQManagement from './pages/cms/FAQManagement';
import BlogManagement from './pages/cms/BlogManagement';
import ContactInformation from './pages/cms/ContactInformation';
import AppVersionManagement from './pages/cms/AppVersionManagement';

// System Settings (73 to 87)
import GeneralSettings from './pages/settings/GeneralSettings';
import ProfileSettings from './pages/settings/ProfileSettings';
import RolePermissionManagement from './pages/settings/RolePermissionManagement';
import StaffManagement from './pages/settings/StaffManagement';
import LanguageSettings from './pages/settings/LanguageSettings';
import CurrencySettings from './pages/settings/CurrencySettings';
import PaymentGatewaySettings from './pages/settings/PaymentGatewaySettings';
import ShippingSettings from './pages/settings/ShippingSettings';
import TaxSettings from './pages/settings/TaxSettings';
import EmailSettings from './pages/settings/EmailSettings';
import SMSSettings from './pages/settings/SMSSettings';
import NotificationSettings from './pages/settings/NotificationSettings';
import APISettings from './pages/settings/APISettings';
import SecuritySettings from './pages/settings/SecuritySettings';
import ActivityLogs from './pages/settings/ActivityLogs';

// Reports (88 to 95)
import SalesReports from './pages/reports/SalesReports';
import OrderReports from './pages/reports/OrderReports';
import ProductReports from './pages/reports/ProductReports';
import CustomerReports from './pages/reports/CustomerReports';
import SellerReports from './pages/reports/SellerReports';
import DeliveryReports from './pages/reports/DeliveryReports';
import PaymentReports from './pages/reports/PaymentReports';
import InventoryReports from './pages/reports/InventoryReports';

// Extra Advanced Features (96 to 114)
import MembershipPlans from './pages/advanced/MembershipPlans';
import SubscriptionPlans from './pages/advanced/SubscriptionPlans';
import CompareProducts from './pages/advanced/CompareProducts';
import ProductQA from './pages/advanced/ProductQA';
import GiftCards from './pages/advanced/GiftCards';
import ReferAndEarn from './pages/advanced/ReferAndEarn';
import RewardPoints from './pages/advanced/RewardPoints';
import SpinAndWin from './pages/advanced/SpinAndWin';
import ScratchCards from './pages/advanced/ScratchCards';
import StoreLocator from './pages/advanced/StoreLocator';
import RecentlyViewed from './pages/advanced/RecentlyViewed';
import PersonalizedRecommendations from './pages/advanced/PersonalizedRecommendations';
import LiveShopping from './pages/advanced/LiveShopping';
import AIShoppingAssistant from './pages/advanced/AIShoppingAssistant';
import PriceDropAlerts from './pages/advanced/PriceDropAlerts';
import BackInStockAlerts from './pages/advanced/BackInStockAlerts';
import MultiLanguageSelection from './pages/advanced/MultiLanguageSelection';
import MultiCurrencySelection from './pages/advanced/MultiCurrencySelection';
import WholesaleShopping from './pages/advanced/WholesaleShopping';

// Analytics Views
import SalesAnalytics from './pages/analytics/SalesAnalytics';
import RevenueAnalytics from './pages/analytics/RevenueAnalytics';
import OrderAnalytics from './pages/analytics/OrderAnalytics';
import CustomerAnalytics from './pages/analytics/CustomerAnalytics';
import ProductAnalytics from './pages/analytics/ProductAnalytics';

export const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        {/* Independent Login View */}
        <Route path="/login" element={<AdminLogin />} />

        {/* Dashboard */}
        <Route
          path="/dashboard"
          element={
            <MainLayout>
              <AdminDashboard />
            </MainLayout>
          }
        />

        {/* Seller Management Modules (38 - 44) */}
        <Route path="/sellers/all" element={<MainLayout><AllSellers /></MainLayout>} />
        <Route path="/sellers/add" element={<MainLayout><AddSeller /></MainLayout>} />
        <Route path="/sellers/details/:id" element={<MainLayout><SellerDetails /></MainLayout>} />
        <Route path="/sellers/kyc/:id" element={<MainLayout><SellerKYC /></MainLayout>} />
        <Route path="/sellers/approval" element={<MainLayout><SellerApproval /></MainLayout>} />
        <Route path="/sellers/commission" element={<MainLayout><SellerCommission /></MainLayout>} />
        <Route path="/sellers/payments" element={<MainLayout><SellerPayments /></MainLayout>} />

        {/* Delivery Management Modules (45 - 50) */}
        <Route path="/delivery/all" element={<MainLayout><AllDeliveryPartners /></MainLayout>} />
        <Route path="/delivery/add" element={<MainLayout><AddDeliveryPartner /></MainLayout>} />
        <Route path="/delivery/assign" element={<MainLayout><AssignOrders /></MainLayout>} />
        <Route path="/delivery/tracking" element={<MainLayout><DeliveryTracking /></MainLayout>} />
        <Route path="/delivery/zones" element={<MainLayout><DeliveryZones /></MainLayout>} />
        <Route path="/delivery/charges" element={<MainLayout><DeliveryCharges /></MainLayout>} />

        {/* Marketing Management Modules (51 - 57) */}
        <Route path="/marketing/banners" element={<MainLayout><BannerManagement /></MainLayout>} />
        <Route path="/marketing/coupons" element={<MainLayout><CouponManagement /></MainLayout>} />
        <Route path="/marketing/flash-sales" element={<MainLayout><FlashSaleManagement /></MainLayout>} />
        <Route path="/marketing/offers" element={<MainLayout><OffersManagement /></MainLayout>} />
        <Route path="/marketing/notifications" element={<MainLayout><PushNotifications /></MainLayout>} />
        <Route path="/marketing/referrals" element={<MainLayout><ReferralManagement /></MainLayout>} />
        <Route path="/marketing/loyalty" element={<MainLayout><LoyaltyProgram /></MainLayout>} />

        {/* Finance Management Modules (58 - 65) */}
        <Route path="/finance/transactions" element={<MainLayout><AllTransactions /></MainLayout>} />
        <Route path="/finance/payments" element={<MainLayout><PaymentManagement /></MainLayout>} />
        <Route path="/finance/wallets" element={<MainLayout><WalletManagement /></MainLayout>} />
        <Route path="/finance/commissions" element={<MainLayout><CommissionReports /></MainLayout>} />
        <Route path="/finance/taxes" element={<MainLayout><GSTTaxManagement /></MainLayout>} />
        <Route path="/finance/invoices" element={<MainLayout><InvoiceManagement /></MainLayout>} />

        {/* Website & App Management Modules (66 - 72) */}
        <Route path="/cms/home" element={<MainLayout><HomePageManagement /></MainLayout>} />
        <Route path="/cms/sliders" element={<MainLayout><SliderManagement /></MainLayout>} />
        <Route path="/cms/static-pages" element={<MainLayout><StaticPages /></MainLayout>} />
        <Route path="/cms/faq" element={<MainLayout><FAQManagement /></MainLayout>} />
        <Route path="/cms/blogs" element={<MainLayout><BlogManagement /></MainLayout>} />
        <Route path="/cms/contact" element={<MainLayout><ContactInformation /></MainLayout>} />
        <Route path="/cms/app-version" element={<MainLayout><AppVersionManagement /></MainLayout>} />

        {/* System Settings Modules (73 - 87) */}
        <Route path="/settings/general" element={<MainLayout><GeneralSettings /></MainLayout>} />
        <Route path="/settings/profile" element={<MainLayout><ProfileSettings /></MainLayout>} />
        <Route path="/settings/roles" element={<MainLayout><RolePermissionManagement /></MainLayout>} />
        <Route path="/settings/staff" element={<MainLayout><StaffManagement /></MainLayout>} />
        <Route path="/settings/languages" element={<MainLayout><LanguageSettings /></MainLayout>} />
        <Route path="/settings/currencies" element={<MainLayout><CurrencySettings /></MainLayout>} />
        <Route path="/settings/payment-gateways" element={<MainLayout><PaymentGatewaySettings /></MainLayout>} />
        <Route path="/settings/shipping" element={<MainLayout><ShippingSettings /></MainLayout>} />
        <Route path="/settings/taxes" element={<MainLayout><TaxSettings /></MainLayout>} />
        <Route path="/settings/email" element={<MainLayout><EmailSettings /></MainLayout>} />
        <Route path="/settings/sms" element={<MainLayout><SMSSettings /></MainLayout>} />
        <Route path="/settings/notifications" element={<MainLayout><NotificationSettings /></MainLayout>} />
        <Route path="/settings/api" element={<MainLayout><APISettings /></MainLayout>} />
        <Route path="/settings/security" element={<MainLayout><SecuritySettings /></MainLayout>} />
        <Route path="/settings/activity-logs" element={<MainLayout><ActivityLogs /></MainLayout>} />

        {/* Reports Modules (88 - 95) */}
        <Route path="/reports/sales" element={<MainLayout><SalesReports /></MainLayout>} />
        <Route path="/reports/orders" element={<MainLayout><OrderReports /></MainLayout>} />
        <Route path="/reports/products" element={<MainLayout><ProductReports /></MainLayout>} />
        <Route path="/reports/customers" element={<MainLayout><CustomerReports /></MainLayout>} />
        <Route path="/reports/sellers" element={<MainLayout><SellerReports /></MainLayout>} />
        <Route path="/reports/delivery" element={<MainLayout><DeliveryReports /></MainLayout>} />
        <Route path="/reports/payments" element={<MainLayout><PaymentReports /></MainLayout>} />
        <Route path="/reports/inventory" element={<MainLayout><InventoryReports /></MainLayout>} />

        {/* Order Management Modules (24 - 32) */}
        <Route path="/orders/all" element={<MainLayout><AllOrders /></MainLayout>} />
        <Route path="/orders/new" element={<MainLayout><NewOrders /></MainLayout>} />
        <Route path="/orders/processing" element={<MainLayout><ProcessingOrders /></MainLayout>} />
        <Route path="/orders/shipped" element={<MainLayout><ShippedOrders /></MainLayout>} />
        <Route path="/orders/delivered" element={<MainLayout><DeliveredOrders /></MainLayout>} />
        <Route path="/orders/cancelled" element={<MainLayout><CancelledOrders /></MainLayout>} />
        <Route path="/orders/returns" element={<MainLayout><ReturnRequests /></MainLayout>} />
        <Route path="/orders/exchanges" element={<MainLayout><ExchangeRequests /></MainLayout>} />
        <Route path="/orders/refunds" element={<MainLayout><RefundManagement /></MainLayout>} />

        {/* Customer Management Modules (33 - 37) */}
        <Route path="/customers/all" element={<MainLayout><AllCustomers /></MainLayout>} />
        <Route path="/customers/details/:id" element={<MainLayout><CustomerDetails /></MainLayout>} />
        <Route path="/customers/orders/:id" element={<MainLayout><CustomerOrders /></MainLayout>} />
        <Route path="/customers/reviews/:id" element={<MainLayout><CustomerReviews /></MainLayout>} />
        <Route path="/customers/block" element={<MainLayout><BlockUnblockCustomer /></MainLayout>} />

        {/* Product Management Modules (8 - 16) */}
        <Route path="/products/all" element={<MainLayout><AllProducts /></MainLayout>} />
        <Route path="/products/add" element={<MainLayout><AddProduct /></MainLayout>} />
        <Route path="/products/edit/:id" element={<MainLayout><EditProduct /></MainLayout>} />
        <Route path="/products/details/:id" element={<MainLayout><ProductDetails /></MainLayout>} />
        <Route path="/products/approval" element={<MainLayout><ProductApproval /></MainLayout>} />
        <Route path="/products/variants/:id" element={<MainLayout><ProductVariants /></MainLayout>} />
        <Route path="/products/reviews" element={<MainLayout><ProductReviews /></MainLayout>} />
        <Route path="/products/stock" element={<MainLayout><ProductStock /></MainLayout>} />
        <Route path="/products/bulk-upload" element={<MainLayout><BulkProductUpload /></MainLayout>} />

        {/* Category & Brand Management Modules (17 - 23) */}
        <Route path="/categories/all" element={<MainLayout><AllCategories /></MainLayout>} />
        <Route path="/categories/add" element={<MainLayout><AddCategory /></MainLayout>} />
        <Route path="/categories/edit/:id" element={<MainLayout><EditCategory /></MainLayout>} />
        <Route path="/categories/subcategories" element={<MainLayout><Subcategories /></MainLayout>} />
        <Route path="/brands/all" element={<MainLayout><AllBrands /></MainLayout>} />
        <Route path="/brands/add" element={<MainLayout><AddBrand /></MainLayout>} />
        <Route path="/brands/manage" element={<MainLayout><ManageBrands /></MainLayout>} />

        {/* Analytics Views */}
        <Route path="/analytics/sales" element={<MainLayout><SalesAnalytics /></MainLayout>} />
        <Route path="/analytics/revenue" element={<MainLayout><RevenueAnalytics /></MainLayout>} />
        <Route path="/analytics/orders" element={<MainLayout><OrderAnalytics /></MainLayout>} />
        <Route path="/analytics/customers" element={<MainLayout><CustomerAnalytics /></MainLayout>} />
        <Route path="/analytics/products" element={<MainLayout><ProductAnalytics /></MainLayout>} />

        {/* Extra Advanced Pages */}
        <Route path="/advanced/membership" element={<MainLayout><MembershipPlans /></MainLayout>} />
        <Route path="/advanced/subscriptions" element={<MainLayout><SubscriptionPlans /></MainLayout>} />
        <Route path="/advanced/compare" element={<MainLayout><CompareProducts /></MainLayout>} />
        <Route path="/advanced/product-qa" element={<MainLayout><ProductQA /></MainLayout>} />
        <Route path="/advanced/gift-cards" element={<MainLayout><GiftCards /></MainLayout>} />
        <Route path="/advanced/refer-earn" element={<MainLayout><ReferAndEarn /></MainLayout>} />
        <Route path="/advanced/rewards" element={<MainLayout><RewardPoints /></MainLayout>} />
        <Route path="/advanced/spin-win" element={<MainLayout><SpinAndWin /></MainLayout>} />
        <Route path="/advanced/scratch-cards" element={<MainLayout><ScratchCards /></MainLayout>} />
        <Route path="/advanced/store-locator" element={<MainLayout><StoreLocator /></MainLayout>} />
        <Route path="/advanced/recently-viewed" element={<MainLayout><RecentlyViewed /></MainLayout>} />
        <Route path="/advanced/recommendations" element={<MainLayout><PersonalizedRecommendations /></MainLayout>} />
        <Route path="/advanced/live-shopping" element={<MainLayout><LiveShopping /></MainLayout>} />
        <Route path="/advanced/ai-assistant" element={<MainLayout><AIShoppingAssistant /></MainLayout>} />
        <Route path="/advanced/price-drop-alerts" element={<MainLayout><PriceDropAlerts /></MainLayout>} />
        <Route path="/advanced/back-in-stock" element={<MainLayout><BackInStockAlerts /></MainLayout>} />
        <Route path="/advanced/languages" element={<MainLayout><MultiLanguageSelection /></MainLayout>} />
        <Route path="/advanced/currencies" element={<MainLayout><MultiCurrencySelection /></MainLayout>} />
        <Route path="/advanced/wholesale" element={<MainLayout><WholesaleShopping /></MainLayout>} />

        {/* Default Redirect to Dashboard */}
        <Route path="*" element={<Navigate to="/dashboard" replace />} />
      </Routes>
    </BrowserRouter>
  );
};

export default App;
