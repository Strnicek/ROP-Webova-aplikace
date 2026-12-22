<script setup>
import { ref } from 'vue';
import NoteTextEditor from './NoteTextEditor.vue';

const emit = defineEmits(['close', 'save']);

const props = defineProps({
    subjectId: {
        type: Number,
        required: true
    },
    subjectName: {
        type: String,
        required: true
    }
});

const name = ref('');
const content = ref('');
const active = ref('text');
const saving = ref(false);

async function saveNote() {

    if(active.value !== 'text') {
        alert("Nahrávání fotografií zatím není dostupné.");
        return;
    }

    if(saving.value) {
        return;
    }

    try {
        saving.value = true;

        const response = await $fetch('/api/notes', {
            method: 'POST',
            body: {
                subjectId: props.subjectId,
                name: name.value,
                content: content.value
            }
        });

        emit('save', response.note);
    }
    catch(error) {
        alert(error.data?.statusMessage || 'Nepodařilo se uložit zápisek.');
    }
    finally {
        saving.value = false;
    }

}
</script>

<template>
    <article class="noteAdd-window" @click.self="emit('close')">
        <div class="noteAdd-inside">
            <section class="title-flex">
                <h2 class="note-title"> Přidat nové zápisky </h2>
                <p class="note-subtitle"> Nahrajte své studijní materiály, nebo je zapište ručně.</p>
            </section>

            <section class="note-mode-btns">
                <button type="button" :class="{active: active === 'text'}" @click="active = 'text'"> Textový zápis </button>
                <button type="button" :class="{active: active === 'photo'}" @click="active = 'photo'"> Fotografie </button>
            </section>

            <form @submit.prevent="saveNote" class="noteAdd-form">
                <div class="input-flex">
                    <label for="note-name"> Název zápisků: </label>
                    <input type="text"
                           id="note-name" 
                           v-model="name" 
                           placeholder="Pojmenujte si zápisky" 
                           class="note-input"
                           required>
                </div>

                <div class="input-flex">
                    <label> Předmět: </label>
                    <input type="text" :value="subjectName" readonly class="note-input">
                </div>

                <div v-if="active === 'text'" class="input-flex">
                    <label for="note-content"> Obsah zápisků: </label>
                    <NoteTextEditor v-model="content" />
                </div>

                <div v-else class="input-photo">
                    <label> Přetáhněte sem obrázek, nebo klikněte pro výběr souboru </label>
                    <input id="photo-note" type="file" accept="image/*">
                </div>

                <div class="noteAdd-btns">
                    <button type="submit" class="note-submit-btn" :disabled="saving">
                         {{ saving ? 'Ukládání...' : 'Uložit' }} 
                    </button>
                    <button type="button" @click="emit('close')" class="note-cancel-btn"> Zrušit </button>
                </div>
            </form>

        </div>
    </article>
</template>

<style scoped>
.noteAdd-window {
    position: fixed;
    inset: 0;
    background-color: rgba(0, 0, 0, 0.65);
    display: flex;
    justify-content: center;
    align-items: center;
    padding: 16px;
    z-index: 1000;
}

.noteAdd-inside {
    width: 450px;
    max-width: 100%;
    max-height: 90dvh;
    overflow-y: auto;
    padding: 30px;
    background-color: var(--background-2);
    box-sizing: border-box;
    border-radius: 15px;
}

.note-title {
    color: var(--white-text);
    font-size: 24px;
    font-weight: 400;
}

.note-subtitle {
    color: var(--white-text);
    font-size: 12px;
}

.title-flex {
    display: flex;
    flex-direction: column;
    gap: 5px;
}

.note-mode-btns {
    display: flex;
    margin-top: 20px;
    padding: 5px;
    border: 2px solid var(--line-color);
    width: 100%;
    border-radius: 15px;
    margin-bottom: 25px;
}

.note-mode-btns button {
    flex: 1;
    padding: 12px 8px;
    background: transparent;
    border-radius: 15px;
    border: none;
    color: var(--white-text);
    cursor: pointer;
}

.note-mode-btns button.active {
    background-color: var(--line-color);
}

.noteAdd-form {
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

.input-photo {
    min-height: 170px;
    border: 2px dashed var(--line-color);
    border-radius: 15px;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    text-align: center;
    padding: 20px;
}

.input-photo label {
    color: var(--white-text);
    font-size: 14px;
    cursor: pointer;
}

.input-photo input {
    display: none;
}

.noteAdd-btns {
    display: flex;
    gap: 40px;
    margin-top: 10px;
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