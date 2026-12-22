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

    const body = await readBody(event);
  
    if(typeof body?.name !== 'string') {
        throw createError({
            statusCode: 400,
            statusMessage: 'Zadejte platný název předmětu.'
        });
    }

    const name = body?.name?.trim();

    if(!name) {
        throw createError({
            statusCode: 400,
            statusMessage: 'Zadejte název předmětu.'
        });
    }

    const subjectExist = await db.orm.public.Subject
        .where({
            userId: user.id,
            name: name
        })
        .first();

    if(subjectExist) {
        throw createError({
            statusCode: 409,
            statusMessage: 'Předmět s tímto názvem už existuje, zadejte jiný název.'
        });
    }

    const subject = await db.orm.public.Subject.create({
        userId: user.id,
        name: name
    });

    return {
        message: 'Předmět byl úspěšně vytvořen.',
        subject: subject
    };

});