import { Router } from 'express';
import { authenticate, authorizeRole } from '../middlewares/authMiddleware.js';
import {
  adminLogin,
  getAdminProfile,
  getDashboardOverview,
  getAdminProducts,
  getAdminOrders,
  getAdminCustomers,
  getAdminSellers,
} from '../controllers/adminController.js';

const router = Router();

// Public Admin Auth
router.post('/auth/login', adminLogin);

// Protected Super Admin Routes (Requires valid JWT + Role ADMIN)
router.use(authenticate);
router.use(authorizeRole('ADMIN'));

router.get('/auth/me', getAdminProfile);
router.get('/dashboard/overview', getDashboardOverview);
router.get('/products', getAdminProducts);
router.get('/orders', getAdminOrders);
router.get('/customers', getAdminCustomers);
router.get('/sellers', getAdminSellers);

export default router;
