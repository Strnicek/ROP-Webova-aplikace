<script setup>
import { ref } from 'vue';
import NoteTextEditor from './NoteTextEditor.vue';

const props = defineProps({
    note: {
        type: Object,
        required: true
    },
    subjectName: {
        type: String,
        required: true
    }
});

const emit = defineEmits(['close', 'save']);

const name = ref(props.note.title);
const content = ref(props.note.content);

const saving = ref(false);

async function saveNote() {
    if(saving.value) {
        return;
    }

    try {
        saving.value = true;

        const response = await $fetch(`/api/notes/${props.note.id}`, {
            method: 'PATCH',
            body: {
                name: name.value,
                content: content.value
            }
        });

        emit('save', response.note);
    }
    catch(error) {
        alert(error.data?.statusMessage || 'Nepodařilo se upravit zápisek.');
    }
    finally {
        saving.value = false;
    }
}
</script>

<template>
    <article class="noteUpdate-window" @click.self="emit('close')">
        <div class="noteUpdate-popup">
            <section class="title-flex">
                <h2> Upravit zápisek </h2>
                <p class="noteUpdate-subtitle"> Upravte název nebo obsah svého zápisku. </p>
            </section>

            <form @submit.prevent="saveNote" class="noteUpdate-form">
                <div class="input-flex">
                    <label for="edit-note-name"> Název zápisku: </label>
                    <input
                        id="edit-note-name"
                        type="text"
                        v-model="name"
                        class="note-input"
                        required
                    >
                </div>

                <div class="input-flex">
                    <label> Předmět: </label>
                    <input
                        type="text"
                        :value="subjectName"
                        class="note-input"
                        readonly
                    >
                </div>

                <div class="input-flex">
                    <label> Obsah zápisků: </label>
                    <NoteTextEditor v-model="content" />
                </div>

                <div class="noteUpdate-btns">
                    <button type="submit" class="note-submit-btn" :disabled="saving">
                        {{ saving ? 'Ukládání...' : 'Uložit změny' }}
                    </button>

                    <button type="button" class="note-cancel-btn" @click="emit('close')">
                        Zrušit
                    </button>
                </div>
            </form>
        </div>
    </article>
</template>