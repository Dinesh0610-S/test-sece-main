const multer = require('multer');
const path = require('path');
const mongoose = require('mongoose');

const storage = multer.diskStorage({
    destination: 'uploads/',
    filename: (req, file, cb) => {
        const uniqueName = Date.now() + '-' + Math.round(Math.random() * 1E9) + path.extname(file.originalname);
        cb(null, uniqueName);
    }
});

const upload = multer({ 
    storage,
    fileFilter: (req, file, cb) => {
        if (file.mimetype.startsWith('image/')) {
            cb(null, true);
        } else {
            cb(new Error('Only images allowed'), false);
        }
    }
});

const productSchema = new mongoose.Schema({
    title: { type: String, required: true },
    price: { type: Number, required: true },
    imagePath: { type: String, required: true }
});

const productModel = mongoose.model('products', productSchema);

app.post('/products', upload.single('image'), async (req, res) => {
    try {
        const { title, price } = req.body;
        if (!req.file) {
            return res.status(400).json({ error: 'Image required' });
        }

        const product = new productModel({
            title,
            price: parseFloat(price),
            imagePath: req.file.path
        });

        await product.save();
        res.status(201).json({ 
            message: 'Product created',
            product,
            imageUrl: `${req.protocol}://${req.get('host')}/${req.file.path}`
        });
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
});

app.use('/uploads', express.static('uploads'));

module.exports = { upload, productModel };