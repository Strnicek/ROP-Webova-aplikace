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

<style scoped>
.noteUpdate-window {
    position: fixed;
    inset: 0;
    z-index: 1600;
    display: flex;
    justify-content: center;
    align-items: center;
    padding: 20px;
    box-sizing: border-box;
    background-color: rgba(0, 0, 0, 0.7);
}

.noteUpdate-popup {
    width: 500px;
    max-width: 100%;
    max-height: 90vh;
    overflow-y: auto;
    padding: 30px;
    box-sizing: border-box;
    background-color: var(--background-2);
    border: 1px solid var(--line-color);
    border-radius: 15px;
    color: var(--white-text);
    display: flex;
    flex-direction: column;
    gap: 20px;
}

.title-flex {
    display: flex;
    flex-direction: column;
    gap: 5px;
}

.noteUpdate-subtitle {
    font-size: 13px;
}

.noteUpdate-form {
    display: flex;
    flex-direction: column;
    gap: 20px;
}

.input-flex {
    display: flex;
    flex-direction: column;
    gap: 10px;
    color: var(--white-text);
}

.note-input {
    background-color: var(--line-color);
    border: 1px solid rgba(255, 255, 255, 0.1);
    color: var(--white-text);
    padding: 12px;
    border-radius: 15px;
    outline: none;
    font-size: 16px;
}

.noteUpdate-btns {
    display: flex;
    gap: 50px;
}

.note-submit-btn {
    flex: 1;
    color: var(--white-text);
    background-color: var(--button-bg);
    border: none;
    border-radius: 15px;
    padding: 15px 20px;
    cursor: pointer;
    transition: 0.5s all ease;
}

.note-submit-btn:hover {
    background-color: var(--white-text);
    color: var(--button-bg);
}

.note-cancel-btn {
    flex: 1;
    color: var(--white-text);
    background: var(--line-color);
    border: none;
    border-radius: 15px;
    padding: 10px 20px;
    cursor: pointer;
    transition: 0.5s all ease;
}

.note-cancel-btn:hover {
    background-color: var(--white-text);
    color: var(--line-color);
}
</style>