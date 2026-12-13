import { db } from '../../../../../prisma/db';
import { getUserFromSession } from '../../../../utils/auth';

export default defineEventHandler(async (event) => {

    const user = await getUserFromSession(event);

    if(!user) {
        throw createError({
            statusCode: 401,
            statusMessage: 'Nejste přihlášen.'
        });
    }

    const subjectId = Number(getRouterParam(event, 'id'));

    if(!Number.isInteger(subjectId) || subjectId <= 0) {
        throw createError({
            statusCode: 400,
            statusMessage: 'Neplatné ID předmětu.'
        });
    }

    const subject = await db.orm.public.Subject
        .where({
            id: subjectId,
            userId: user.id
        })
        .first();

    if(!subject) {
        throw createError({
            statusCode: 404,
            statusMessage: 'Předmět nebyl nalezen.'
        });
    }

    const notes = await db.orm.public.Note 
        .where({
            subjectId: subjectId
        })
        .all();

    return { notes: notes };

});