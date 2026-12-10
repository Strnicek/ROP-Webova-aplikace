import { db } from '../../../prisma/db';
import { getUserFromSession } from '../../utils/auth';
import sanitizeHtml from 'sanitize-html';

export default defineEventHandler(async (event) => {

    const user = await getUserFromSession(event);

    if(!user) {
        throw createError({
            statusCode: 401,
            statusMessage: 'Nejste přihlášen.'
        });
    }

    const body = await readBody(event);

    const subjectId = Number(body?.subjectId);
    const name = body?.name.trim();
    const content = body?.content;

    if(!Number.isInteger(subjectId) || subjectId <= 0) {
        throw createError({
            statusCode: 400,
            statusMessage: 'Neplatný předmět.'
        });
    }

    if(typeof name !== 'string' || !name.trim()) {
        throw createError({
            statusCode: 400,
            statusMessage: 'Zadejte název zápisku.'
        });
    }

    if(typeof content !== 'string') {
        throw createError({
            statusCode: 400,
            statusMessage: 'Neplatý obsah zápisků.'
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

    const cleanContent = sanitizeHtml(content, {
        allowedTags: [
            'p', 'br', 'strong', 'em', 's',
            'h1', 'h2', 'h3', 'h4',
            'ul', 'ol', 'li', 'blockquote',
            'pre', 'code', 'hr'
        ],
        allowedAttributes: {}
    });

    const plainText = sanitizeHtml(cleanContent, {
        allowedTags: [],
        allowedAttributes: {}
    }).replace(/\u00a0/g, ' ').trim();

    if (!plainText) {
        throw createError({
            statusCode: 400,
            statusMessage: 'Obsah zápisku nesmí být prázdný.'
        });
    }

    const note = await db.orm.public.Note.create({
        subjectId: subjectId,
        title: name.trim(),
        content: cleanContent
    });

    return {
        message: 'Zápisek byl úspěšně uložen.',
        note: note
    };

});