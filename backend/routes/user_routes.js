const express = require('express');
const multer = require('multer');
const { createUser, updateUser, deleteUser } = require('../controllers/user_controller');

const router = express.Router();
const storage = multer.memoryStorage();
const upload = multer({ storage });

router.post('/', upload.single('photo'), createUser);
router.put('/:id', upload.single('photo'), updateUser);
router.delete('/:id', deleteUser);

module.exports = router;
