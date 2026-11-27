import React from 'react';
import { NavLink } from 'react-router-dom';
import {
  MdDashboard,
  MdTrendingUp,
  MdAttachMoney,
  MdShoppingCart,
  MdPeople,
  MdInventory,
  MdClose,
  MdShield,
  MdLogout,
  MdCheckCircle,
  MdAddBox,
  MdRateReview,
  MdLayers,
  MdFactCheck,
  MdCategory,
  MdFolderOpen,
  MdCloudUpload,
  MdStorefront,
  MdNewReleases,
  MdAutorenew,
  MdLocalShipping,
  MdDoneAll,
  MdCancel,
  MdAssignmentReturn,
  MdBrandingWatermark,
  MdSwapHoriz,
  MdPayment,
  MdPersonSearch,
  MdBlock,
  MdAssignmentTurnedIn,
  MdDirectionsBike,
  MdLocationOn,
  MdCampaign,
  MdViewCarousel,
  MdConfirmationNumber,
  MdFlashOn,
  MdLocalOffer,
  MdNotificationsActive,
  MdShare,
  MdMilitaryTech,
  MdAccountBalanceWallet,
  MdReceipt,
  MdReceiptLong,
  MdAccountBalance,
  MdWeb,
  MdArticle,
  MdQuestionAnswer,
  MdRssFeed,
  MdContactPhone,
  MdSystemUpdate,
  MdSettings,
  MdPerson,
  MdLock,
  MdTranslate,
  MdCurrencyRupee,
  MdSecurity,
  MdSms,
  MdKey,
  MdHistory,
  MdEmail,
  MdAssessment,
  MdCardMembership,
  MdCompare,
  MdCardGiftcard,
  MdStars,
  MdCasino,
  MdRedeem,
  MdAutoAwesome,
  MdLiveTv,
  MdSmartToy,
  MdTrendingDown,
  MdBusiness,
} from 'react-icons/md';

export const Sidebar = ({ isCollapsed, isMobileOpen, onCloseMobile }) => {
  const navLinks = [
    {
      section: 'Main',
      items: [
        { name: 'Admin Dashboard', path: '/dashboard', icon: MdDashboard },
      ],
    },
    {
      section: 'Seller Management',
      items: [
        { name: 'All Sellers', path: '/sellers/all', icon: MdStorefront },
        { name: 'Add Seller', path: '/sellers/add', icon: MdAddBox },
        { name: 'Seller Approvals', path: '/sellers/approval', icon: MdFactCheck },
        { name: 'Commission Engine', path: '/sellers/commission', icon: MdAttachMoney },
        { name: 'Seller Settlements', path: '/sellers/payments', icon: MdPayment },
      ],
    },
    {
      section: 'Delivery & Logistics',
      items: [
        { name: 'Delivery Partners', path: '/delivery/all', icon: MdLocalShipping },
        { name: 'Add Delivery Partner', path: '/delivery/add', icon: MdAddBox },
        { name: 'Assign Orders', path: '/delivery/assign', icon: MdAssignmentTurnedIn },
        { name: 'Live GPS Tracking', path: '/delivery/tracking', icon: MdDirectionsBike },
        { name: 'Delivery Zones', path: '/delivery/zones', icon: MdLocationOn },
        { name: 'Shipping Rates', path: '/delivery/charges', icon: MdAttachMoney },
      ],
    },
    {
      section: 'Marketing & Growth',
      items: [
        { name: 'Promotional Banners', path: '/marketing/banners', icon: MdViewCarousel },
        { name: 'Coupons & Vouchers', path: '/marketing/coupons', icon: MdConfirmationNumber },
        { name: 'Flash Sales Drops', path: '/marketing/flash-sales', icon: MdFlashOn },
        { name: 'Deals & Bank Offers', path: '/marketing/offers', icon: MdLocalOffer },
        { name: 'Push Broadcasts', path: '/marketing/notifications', icon: MdNotificationsActive },
        { name: 'Refer & Earn', path: '/marketing/referrals', icon: MdShare },
        { name: 'Loyalty Rewards', path: '/marketing/loyalty', icon: MdMilitaryTech },
      ],
    },
    {
      section: 'Finance & Accounts',
      items: [
        { name: 'All Transactions', path: '/finance/transactions', icon: MdReceipt },
        { name: 'Payment Gateways', path: '/finance/payments', icon: MdPayment },
        { name: 'Customer Refunds', path: '/orders/refunds', icon: MdSwapHoriz },
        { name: 'Wallet Escrow', path: '/finance/wallets', icon: MdAccountBalanceWallet },
        { name: 'Seller Payouts', path: '/sellers/payments', icon: MdAttachMoney },
        { name: 'Commission Reports', path: '/finance/commissions', icon: MdReceiptLong },
        { name: 'GST & Tax (GSTR-8)', path: '/finance/taxes', icon: MdAccountBalance },
        { name: 'Tax Invoices', path: '/finance/invoices', icon: MdReceipt },
      ],
    },
    {
      section: 'Website & App CMS',
      items: [
        { name: 'Home Page Layout', path: '/cms/home', icon: MdWeb },
        { name: 'Slider Carousel', path: '/cms/sliders', icon: MdViewCarousel },
        { name: 'Static Legal Pages', path: '/cms/static-pages', icon: MdArticle },
        { name: 'Help FAQ Center', path: '/cms/faq', icon: MdQuestionAnswer },
        { name: 'Stories & Blog CMS', path: '/cms/blogs', icon: MdRssFeed },
        { name: 'Contact Information', path: '/cms/contact', icon: MdContactPhone },
        { name: 'App Version Control', path: '/cms/app-version', icon: MdSystemUpdate },
      ],
    },
    {
      section: 'Order Management',
      items: [
        { name: 'All Orders', path: '/orders/all', icon: MdShoppingCart },
        { name: 'New Orders', path: '/orders/new', icon: MdNewReleases },
        { name: 'Processing Orders', path: '/orders/processing', icon: MdAutorenew },
        { name: 'Shipped Orders', path: '/orders/shipped', icon: MdLocalShipping },
        { name: 'Delivered Orders', path: '/orders/delivered', icon: MdDoneAll },
        { name: 'Cancelled Orders', path: '/orders/cancelled', icon: MdCancel },
        { name: 'Return Requests', path: '/orders/returns', icon: MdAssignmentReturn },
        { name: 'Exchange Requests', path: '/orders/exchanges', icon: MdSwapHoriz },
        { name: 'Refund Management', path: '/orders/refunds', icon: MdPayment },
      ],
    },
    {
      section: 'Customer Management',
      items: [
        { name: 'All Customers', path: '/customers/all', icon: MdPeople },
        { name: 'Account Moderation', path: '/customers/block', icon: MdBlock },
      ],
    },
    {
      section: 'Product Management',
      items: [
        { name: 'All Products', path: '/products/all', icon: MdInventory },
        { name: 'Add Product', path: '/products/add', icon: MdAddBox },
        { name: 'Product Approvals', path: '/products/approval', icon: MdFactCheck },
        { name: 'Product Reviews', path: '/products/reviews', icon: MdRateReview },
        { name: 'Inventory & Stock', path: '/products/stock', icon: MdLayers },
        { name: 'Bulk Product Upload', path: '/products/bulk-upload', icon: MdCloudUpload },
      ],
    },
    {
      section: 'Category & Brand',
      items: [
        { name: 'All Categories', path: '/categories/all', icon: MdCategory },
        { name: 'Add Category', path: '/categories/add', icon: MdAddBox },
        { name: 'Subcategories', path: '/categories/subcategories', icon: MdFolderOpen },
        { name: 'All Brands', path: '/brands/all', icon: MdBrandingWatermark },
        { name: 'Add Brand', path: '/brands/add', icon: MdAddBox },
        { name: 'Manage Brands', path: '/brands/manage', icon: MdStorefront },
      ],
    },
    {
      section: 'Analytics Engine',
      items: [
        { name: 'Sales Analytics', path: '/analytics/sales', icon: MdTrendingUp },
        { name: 'Revenue Analytics', path: '/analytics/revenue', icon: MdAttachMoney },
        { name: 'Order Analytics', path: '/analytics/orders', icon: MdShoppingCart },
        { name: 'Customer Analytics', path: '/analytics/customers', icon: MdPeople },
        { name: 'Product Analytics', path: '/analytics/products', icon: MdRateReview },
      ],
    },
    {
      section: 'Reports & Audits',
      items: [
        { name: 'Sales Reports', path: '/reports/sales', icon: MdTrendingUp },
        { name: 'Order Reports', path: '/reports/orders', icon: MdShoppingCart },
        { name: 'Product Reports', path: '/reports/products', icon: MdAssessment },
        { name: 'Customer Reports', path: '/reports/customers', icon: MdPeople },
        { name: 'Seller Reports', path: '/reports/sellers', icon: MdStorefront },
        { name: 'Delivery Reports', path: '/reports/delivery', icon: MdLocalShipping },
        { name: 'Payment Reports', path: '/reports/payments', icon: MdPayment },
        { name: 'Inventory Reports', path: '/reports/inventory', icon: MdLayers },
      ],
    },
    {
      section: 'Extra Advanced Features',
      items: [
        { name: 'Membership Plans', path: '/advanced/membership', icon: MdCardMembership },
        { name: 'Subscription Plans', path: '/advanced/subscriptions', icon: MdAutorenew },
        { name: 'Compare Products', path: '/advanced/compare', icon: MdCompare },
        { name: 'Product Q&A', path: '/advanced/product-qa', icon: MdQuestionAnswer },
        { name: 'Gift Cards', path: '/advanced/gift-cards', icon: MdCardGiftcard },
        { name: 'Refer & Earn', path: '/advanced/refer-earn', icon: MdShare },
        { name: 'Reward Points', path: '/advanced/rewards', icon: MdStars },
        { name: 'Spin & Win', path: '/advanced/spin-win', icon: MdCasino },
        { name: 'Scratch Cards', path: '/advanced/scratch-cards', icon: MdRedeem },
        { name: 'Store Locator', path: '/advanced/store-locator', icon: MdLocationOn },
        { name: 'Recently Viewed', path: '/advanced/recently-viewed', icon: MdHistory },
        { name: 'AI Recommendations', path: '/advanced/recommendations', icon: MdAutoAwesome },
        { name: 'Live Shopping', path: '/advanced/live-shopping', icon: MdLiveTv },
        { name: 'AI Shopping Concierge', path: '/advanced/ai-assistant', icon: MdSmartToy },
        { name: 'Price Drop Alerts', path: '/advanced/price-drop-alerts', icon: MdTrendingDown },
        { name: 'Back In Stock Alerts', path: '/advanced/back-in-stock', icon: MdInventory },
        { name: 'Language Engine', path: '/advanced/languages', icon: MdTranslate },
        { name: 'Multi-Currency', path: '/advanced/currencies', icon: MdCurrencyRupee },
        { name: 'B2B Wholesale Hub', path: '/advanced/wholesale', icon: MdBusiness },
      ],
    },
    {
      section: 'System Settings',
      items: [
        { name: 'General Settings', path: '/settings/general', icon: MdSettings },
        { name: 'Profile Settings', path: '/settings/profile', icon: MdPerson },
        { name: 'Roles & Permissions', path: '/settings/roles', icon: MdSecurity },
        { name: 'Staff Management', path: '/settings/staff', icon: MdPeople },
        { name: 'Language Settings', path: '/settings/languages', icon: MdTranslate },
        { name: 'Currency Settings', path: '/settings/currencies', icon: MdCurrencyRupee },
        { name: 'Payment Gateways', path: '/settings/payment-gateways', icon: MdPayment },
        { name: 'Shipping Settings', path: '/settings/shipping', icon: MdLocalShipping },
        { name: 'Tax & GST Rules', path: '/settings/taxes', icon: MdAccountBalance },
        { name: 'Email SMTP Setup', path: '/settings/email', icon: MdEmail },
        { name: 'SMS & DLT Gateway', path: '/settings/sms', icon: MdSms },
        { name: 'Notification Rules', path: '/settings/notifications', icon: MdNotificationsActive },
        { name: 'API & Integrations', path: '/settings/api', icon: MdKey },
        { name: 'Security & 2FA', path: '/settings/security', icon: MdSecurity },
        { name: 'Activity Audit Logs', path: '/settings/activity-logs', icon: MdHistory },
      ],
    },
  ];

  return (
    <>
      {isMobileOpen && (
        <div className="sidebar-backdrop d-lg-none" onClick={onCloseMobile} />
      )}

      <aside
        className={`admin-sidebar ${isCollapsed ? 'collapsed' : ''} ${
          isMobileOpen ? 'mobile-open' : ''
        }`}
      >
        {/* Brand Header */}
        <div className="sidebar-brand d-flex align-items-center justify-content-between">
          <div className="d-flex align-items-center gap-3 overflow-hidden">
            <div className="brand-icon-box">
              <MdShield className="text-white" size={24} />
            </div>
            {!isCollapsed && (
              <div className="text-truncate">
                <div className="d-flex align-items-center gap-1">
                  <span className="brand-name">ShopKart</span>
                  <MdCheckCircle className="text-warning" size={16} />
                </div>
                <div style={{ fontSize: '11px', color: '#94A3B8', fontWeight: 500 }}>
                  Super Admin Panel
                </div>
              </div>
            )}
          </div>

          <button
            className="btn btn-sm btn-link text-white d-lg-none p-0"
            onClick={onCloseMobile}
          >
            <MdClose size={22} />
          </button>
        </div>

        {/* Sidebar Nav Links */}
        <div className="admin-sidebar-menu">
          {navLinks.map((group, gIdx) => (
            <div key={gIdx} className="mb-3">
              {!isCollapsed && (
                <div className="menu-section-label">{group.section}</div>
              )}
              {group.items.map((item, iIdx) => {
                const IconComponent = item.icon;
                return (
                  <NavLink
                    key={iIdx}
                    to={item.path}
                    className={({ isActive }) =>
                      `admin-nav-item ${isActive ? 'active' : ''}`
                    }
                    onClick={onCloseMobile}
                    title={isCollapsed ? item.name : ''}
                  >
                    <IconComponent size={19} className="flex-shrink-0" />
                    {!isCollapsed && <span>{item.name}</span>}
                  </NavLink>
                );
              })}
            </div>
          ))}
        </div>

        {/* Bottom Quick Logout */}
        {!isCollapsed && (
          <div className="p-3 border-top border-secondary border-opacity-25">
            <NavLink
              to="/login"
              className="admin-nav-item text-danger hover-danger"
              style={{ margin: 0 }}
            >
              <MdLogout size={18} />
              <span>Exit Admin Portal</span>
            </NavLink>
          </div>
        )}
      </aside>
    </>
  );
};
