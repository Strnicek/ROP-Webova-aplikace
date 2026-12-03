<script setup>
import { ref } from 'vue';

const emit = defineEmits(['close', 'save']);

const name = ref('');
const content = ref('');
const active = ref('text');

function saveNote() {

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
                    <input type="text" value="Matematika" readonly class="note-input">
                </div>

                <div v-if="active === 'text'" class="input-flex">
                    <label for="note-content"> Obsah zápisků: </label>
                    <textarea v-model="content" id="note-content" placeholder="Sem napiště nebo vložte vaše zápisky" rows="7">

                    </textarea>
                </div>

                <div v-else class="input-photo">
                    <label> Přetáhněte sem obrázek, nebo klikněte pro výběr souboru </label>
                    <input id="photo-note" type="file" accept="image/*s">
                </div>

                <div class="noteAdd-btns">
                    <button type="submit" class="note-submit-btn"> Uložit </button>
                    <button type="button" @click="emit('close')" class="note-cancel-btn"> Zrušit </button>
                </div>
            </form>

        </div>
        

        
       
    </article>
</template>