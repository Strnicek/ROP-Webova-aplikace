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
            statusMessage: 'Neplatné ID zápisku.'
        });
    }

    const note = await db.orm.public.Note
        .where({ id: id,})
        .first();

    if(!note) {
        throw createError({
            statusCode: 404,
            statusMessage: 'Zápisek nebyl nalezen.'
        });
    }

    const subject = await db.orm.public.Subject
        .where({
            id: note.subjectId,
            userId: user.id
        })
        .first();

    if (!subject) {
        throw createError({
            statusCode: 403,
            statusMessage: 'Nemáte oprávnění smazat tento zápisek.'
        });
    }

    await db.orm.public.Note
        .where({id: id})
        .deleteAll();

    return {
        message: 'Zápisek byl úspěšně smazán.'
    };
})