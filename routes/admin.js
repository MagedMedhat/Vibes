const express=require('express');
const adminController=require('../controllers/admin');
const isAuth=require('../middleware/is-auth');
const router=express.Router();

router.get('/add-item',isAuth,adminController.getAdditem)
router.post('/add-item',isAuth,adminController.postAddItem);
router.get('/manage-items',isAuth,adminController.getItems)
router.get('/edit-item/:itemId',isAuth,adminController.getEditItem);
router.get('/allOrders',isAuth,adminController.getAllOrders);
router.post('/edit-item',isAuth,adminController.postEditItem);
router.post('/delete-item',isAuth,adminController.postDeleteItem);
module.exports=router;