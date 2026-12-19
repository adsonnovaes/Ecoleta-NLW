import express from 'express';
import {celebrate, Joi} from 'celebrate';

import multer from 'multer';
import multerConfig from '../config/multer';

import PointsController from './controllers/PointsController'
import ItemsController from './controllers/ItemsController';

// padrões metodos: index(listagem), show( exibir um único registro), create, update, delete

const routes = express.Router();
const upload = multer(multerConfig);

const pointController = new PointsController();
const itemsController = new ItemsController();



routes.get('/items', itemsController.index);

// validação 
routes.post('/points', upload.single('image'), celebrate({
    body: Joi.object().keys({
        name: Joi.string().trim().required().max(255),
        email: Joi.string().required().email().max(255),
        whatsapp: Joi.string().required().pattern(/^\d{8,15}$/),
        latitude: Joi.number().required().min(-90).max(90),
        longitude: Joi.number().required().min(-180).max(180),
        city: Joi.string().trim().required().max(255),
        uf: Joi.string().required().length(2),
        items: Joi.string().required().pattern(/^\d+(\s*,\s*\d+)*$/),
    })
}, {
    abortEarly: false
}) 
,pointController.create);

routes.get('/points', pointController.index);
routes.get('/points/:id',pointController.show);

export default routes;