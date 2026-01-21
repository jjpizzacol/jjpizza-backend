import express from 'express';
import multer from 'multer';
import { authenticateToken } from '../middleware/auth.js';
import { uploadFileToS3 } from '../services/s3Service.js';

const router = express.Router();

// Configuración de Multer (almacenamiento en memoria para pasar el buffer a S3)
const storage = multer.memoryStorage();
const upload = multer({
    storage,
    limits: {
        fileSize: 5 * 1024 * 1024, // Limite de 5MB
    },
    fileFilter: (req, file, cb) => {
        if (file.mimetype.startsWith('image/')) {
            cb(null, true);
        } else {
            cb(new Error('Solo se permiten imágenes'), false);
        }
    }
});

/**
 * @route   POST /api/upload
 * @desc    Upload product image to S3
 * @access  Private (Admin)
 */
router.post('/', authenticateToken, upload.single('image'), async (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).json({ message: 'No se envió ningún archivo' });
        }

        const imageUrl = await uploadFileToS3(req.file);
        
        res.status(200).json({ 
            message: 'Imagen subida con éxito',
            url: imageUrl 
        });
    } catch (error) {
        console.error('Upload route error:', error);
        res.status(500).json({ message: error.message || 'Error al procesar la subida' });
    }
});

export default router;
