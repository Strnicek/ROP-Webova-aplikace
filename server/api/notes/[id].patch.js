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

    const id = Number(getRouterParam(event, 'id'));

    if(!Number.isInteger(id) || id <= 0) {
        throw createError({
            statusCode: 400,
            statusMessage: 'Neplatné ID zápisku.'
        });
    }

    const body = await readBody(event);

    const name = body?.name;
    const content = body?.content;

    if(typeof name !== 'string' || !name.trim()) {
        throw createError({
            statusCode: 400,
            statusMessage: 'Zadejte název zápisku.'
        });
    }

    if(typeof content !== 'string') {
        throw createError({
            statusCode: 400,
            statusMessage: 'Neplatný obsah zápisku.'
        });
    }

    const note = await db.orm.public.Note
        .where({id: id})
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

    if(!subject) {
        throw createError({
            statusCode: 403,
            statusMessage: 'Nemáte oprávnění upravit tento zápisek.'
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

    if(!plainText) {
        throw createError({
            statusCode: 400,
            statusMessage: 'Obsah zápisku nesmí být prázdný.'
        });
    }

    await db.orm.public.Note
        .where({id: id})
        .update({
            title: name.trim(),
            content: cleanContent
        });

    const updateNote = await db.orm.public.Note
        .where({id: id})
        .first();

    return {
        message: 'Zápisek byl úspěšně upraven.',
        note: updateNote
    };
});