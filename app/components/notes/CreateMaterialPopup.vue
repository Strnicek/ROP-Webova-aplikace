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