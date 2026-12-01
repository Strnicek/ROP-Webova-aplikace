import { db } from '../../../prisma/db';
import { getUserFromSession } from '../../utils/auth';

export default defineEventHandler(async (event) => {

    const user = getUserFromSession(event);

    if(!user) {
        throw createError({
            statusCode: 401,
            statusMessage: 'Nejste přihlášen.'
        });
    }

    const id = Number(getRouterParam(event, 'id'));

    if(!Number.isInteger(id) || id <= 0) {
        throw createError({
            statusCode: 400,
            statusMessage: 'Neplatné ID předmětu.'
        });
    }

    const subject = await db.orm.public.Subject
        .where({
            id: id, 
            userId: user.id
        })
        .first();

    if(!subject) {
        throw createError({
            statusCode: 404,
            statusMessage: 'Předmět nebyl nalezen.'
        });
    }

    await db.orm.public.Subject
        .where({
            id: id,
            userId: user.id
        })
        .deleteAll();

    return {
        message: 'Předmět byl úspěšně smazán.'
    };
})