import fs from 'fs';
import express, { NextFunction, Request, Response } from 'express';
import cors from 'cors';
import helmet from 'helmet';
import multer from 'multer';
import { errors } from 'celebrate';
import routes from './routes';
import { UPLOADS_FOLDER } from '../config/multer';
import { CORS_ORIGIN, PORT } from './config/app';

const app = express();

app.disable('x-powered-by');
// Mantém o parser de query do Express 4 (qs): o app mobile envia
// items[]=1&items[]=2 ao filtrar pontos.
app.set('query parser', 'extended');
// As imagens são exibidas pelo front (outra origem), por isso cross-origin.
app.use(helmet({ crossOriginResourcePolicy: { policy: 'cross-origin' } }));
app.use(cors({ origin: CORS_ORIGIN }));
app.use(express.json({ limit: '100kb' }));
app.use(routes);

app.use('/uploads', express.static(UPLOADS_FOLDER, {
    dotfiles: 'deny',
    index: false,
}));

// Se a requisição falhar (validação, banco etc.), remove a imagem já gravada
// para não acumular arquivos órfãos em uploads/.
app.use((error: Error, request: Request, response: Response, next: NextFunction) => {
    if (request.file?.path) {
        fs.unlink(request.file.path, () => {});
    }
    next(error);
});

app.use(errors());

// eslint-disable-next-line @typescript-eslint/no-unused-vars
app.use((error: Error, request: Request, response: Response, next: NextFunction) => {
    if (error instanceof multer.MulterError) {
        return response.status(400).json({ message: 'Invalid upload: only JPEG, PNG or WEBP images up to 2 MB are allowed.' });
    }

    console.error(error);
    return response.status(500).json({ message: 'Internal server error.' });
});

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
