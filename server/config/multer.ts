import multer from 'multer';
import path from 'path';
import crypto from 'crypto';

// Somente imagens raster são aceitas. SVG fica de fora porque pode conter
// JavaScript e seria servido pelo mesmo domínio da API (XSS armazenado).
const ALLOWED_MIME_TYPES: Record<string, string> = {
    'image/jpeg': '.jpg',
    'image/png': '.png',
    'image/webp': '.webp',
};

export const UPLOADS_FOLDER = path.resolve(__dirname, '..', 'uploads');

export default {
    storage: multer.diskStorage({
        destination: UPLOADS_FOLDER,
        filename(request, file, callback) {
            // Nome 100% gerado pelo servidor: não reaproveita o originalname
            // enviado pelo cliente.
            const hash = crypto.randomBytes(16).toString('hex');
            callback(null, `${hash}${ALLOWED_MIME_TYPES[file.mimetype]}`);
        },
    }),
    limits: {
        fileSize: 2 * 1024 * 1024, // 2 MB
        files: 1,
        fields: 20,
        fieldSize: 100 * 1024,
    },
    fileFilter(request, file, callback) {
        if (!ALLOWED_MIME_TYPES[file.mimetype]) {
            return callback(new multer.MulterError('LIMIT_UNEXPECTED_FILE', file.fieldname));
        }
        return callback(null, true);
    },
} satisfies multer.Options;
