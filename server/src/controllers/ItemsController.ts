import { Response, Request } from 'express';
import knex from '../database/connection';
import { APP_URL } from '../config/app';

class ItemsController {
    async index (request: Request,response: Response){
        const items = await knex('items').select('*'); 
    
        const serializedItems = items.map(item =>{
            return {
                id: item.id,
                title: item.title,
                image_url: `${APP_URL}/uploads/${encodeURIComponent(item.image)}`,
            };
        });
    
        return response.json(serializedItems)
    }
}

export default ItemsController;