import { db } from '../../../prisma/db';
import { getUserFromSession } from '../../utils/auth';

export default defineEventHandler(async (event) => {

    const user = await getUserFromSession(event);

    if (!user) {
        throw createError({
            statusCode: 401,
            statusMessage: 'Nejste přihlášen.'
        });
    }

    const id = Number(getRouterParam(event, 'id'));

    if (!Number.isInteger(id) || id <= 0) {
        throw createError({
            statusCode: 400,
            statusMessage: 'Neplatné ID předmětu.'
        });
    }

    const body = await readBody(event);
    const name = body?.name?.trim();

    if(typeof name !== 'string' || !name) {
        throw createError({
            statusCode: 400,
            statusMessage: 'Zadejte název předmětu.'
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

    const subjectExist = await db.orm.public.Subject
        .where({
            userId: user.id,
            name: name
        })
        .first();

    if(subjectExist && subjectExist.id !== id) {
        throw createError({
            statusCode: 409,
            statusMessage: 'Předmět s tímto názvem již existuje.'
        });
    }

    await db.orm.public.Subject
        .where({
            id: id,
            userId: user.id
        })
        .update({
            name: name
        });

    const updateSubject = await db.orm.public.Subject
        .where({
            id: id,
            userId: user.id
        })
        .first();
    
    return {
        message: 'Název předmětu byl úspěšně změněn.',
        subject: updateSubject
    };

});