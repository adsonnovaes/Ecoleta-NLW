import { Response, Request } from 'express';
import knex from '../database/connection';
import { APP_URL } from '../config/app';
// request body : criação e edição, pra preencher os dados

// query params: para filtros e paginações
class PointsController{

    async index(request: Request,response: Response){
        const {city,uf,items} = request.query;

        const parsedItems = String(items).split(',').map(item => Number(item.trim()));

        const points = await knex('points').join('point_items', 'points.id', '=', 'point_items.point_id').whereIn('point_items.item_id', parsedItems).where('city', String(city)).where('uf', String(uf)).distinct().select('points.*');

        const serializedPoints = points.map(point =>{
            return {
                ...point,
                image_url: `${APP_URL}/uploads/${encodeURIComponent(point.image)}`,
            };
        });
    

        return response.json(serializedPoints);

    }

    async show(request: Request,response: Response) {
        const { id } = request.params;

        const point = await knex('points').where('id',id).first();
        
        if(!point){
            return response.status(400).json({mensege: 'Point not found.'});
        }

        const serializedPoint = {
                ...point,
                image_url: `${APP_URL}/uploads/${encodeURIComponent(point.image)}`,
        };

        const items = await knex('items').join('point_items', 'items.id', '=', 'point_items.item_id').where('point_items.point_id', id).select('items.title');

        return response.json({point: serializedPoint, items});
    }

    async create (request: Request,response: Response) {
        const {
            name,email, whatsapp, latitude, longitude,
            city, uf, items
        } = request.body;

        if (!request.file) {
            return response.status(400).json({ message: 'Image is required.' });
        }

        const point = {
            image: request.file.filename, name, email, whatsapp,
            latitude, longitude, city, uf
        }

        const pointItemIds = String(items)
            .split(',')
            .map((item: string) => Number(item.trim()))
            .filter((item_id: number) => Number.isInteger(item_id) && item_id > 0);

        const trx = await knex.transaction();

        try {
            const insertedIds = await trx('points').insert(point);

            const point_id = insertedIds[0];

            const pointItems = pointItemIds.map((item_id: number) => {
                return {
                    item_id,
                    point_id,
                }
            })

            await trx('point_items').insert(pointItems);

            await trx.commit();

            return response.json({
                id: point_id,
                ...point,
            })
        } catch (error) {
            await trx.rollback();
            throw error;
        }
    }
}

export default PointsController;