const express = require('express');
const { registerUser, loginUser, getUsers } = require('./controllers/authController');
const { protect } = require('./middleware/authMiddleware');
const { admin } = require('./middleware/adminMiddleware');

console.log('registerUser:', typeof registerUser);
console.log('loginUser:', typeof loginUser);
console.log('getUsers:', typeof getUsers);
console.log('protect:', typeof protect);
console.log('admin:', typeof admin);

const router = express.Router();
console.log('Router created:', router.constructor.name);

router.post('/register', registerUser);
router.post('/login', loginUser);
router.get('/users', protect, admin, getUsers);

console.log('Routes added, router type:', router.constructor.name);
console.log('Router.use exists:', typeof router.use);
console.log('Final router:', typeof router);
