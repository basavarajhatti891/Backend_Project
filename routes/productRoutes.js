const express = require('express');

const authMiddleware = require('../middleware/authmiddlewere');
const adminMiddleware = require('../middleware/adminMiddleware');
const { addProducts, getProducts, deleteProduct, updateProduct } = require('../controllers/ProductController');




const router = express.Router()



router.post('/addProduct',authMiddleware,adminMiddleware,addProducts)
router.get('/getproduct',getProducts)
router.delete('/deleteproduct/:id',deleteProduct)
router.put('/updateproduct/:id',updateProduct) // Assuming you want to reuse addProducts for updates
 


module.exports = router;