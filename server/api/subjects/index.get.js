import { db } from '../../../prisma/db';
import { getUserFromSession } from '../../utils/auth';

export default defineEventHandler(async (event) => {

    const user = await getUserFromSession(event);

    if(!user) {
        throw createError({
            statusCode: 401,
            statusMessage: 'Nejste přihlášen.'
        });
    }

    const subjects = await db.orm.public.Subject
        .where({userId: user.id})
        .all();
    
    return {
        subjects: subjects
    };

});