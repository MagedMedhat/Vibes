const express=require('express');
const shopController=require('../controllers/shop');
const isAuth=require('../middleware/is-auth');

const router=express.Router();

router.get('/',shopController.getHomePage);
router.get('/menu',shopController.getMenuPage);
router.get('/menu/:itemId',shopController.getItem);
router.get('/cart',isAuth,shopController.getCart);
router.get('/cart-count',shopController.getCartCount);
router.get('/checkout',isAuth,shopController.getCheckout);
router.get('/orders',isAuth,shopController.getOrders);
router.post('/cart',isAuth,shopController.postCart);
router.post('/cart-increase',isAuth,shopController.postCartIncrease);
router.post('/cart-decrease',isAuth,shopController.postCartDecrease);
router.post('/cart-delete-item',isAuth,shopController.postCartDeleteItem);
router.post('/clear-cart',isAuth,shopController.postClearCart);
router.post('/create-order',isAuth,shopController.postOrder);
module.exports=router;