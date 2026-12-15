<script setup>
import { ref } from 'vue';

const emit = defineEmits(['close', 'save']);

const subjectName = ref('');

function saveSubject() {
    const name = subjectName.value.trim();

    if (!name) {
        return;
    }

    emit('save', name);
    emit('close');

}
</script>

<template>
    <div class="subject-window">
        <div class="subject-inside">
            <h2> Vytvořte si svůj vlastní předmět </h2>

            <form @submit.prevent="saveSubject" class="create-subject-form">
                <div class="subject-input">
                    <label for="subject-name"> Název: </label>
                    <input
                        id="subject-name"
                        type="text"
                        v-model="subjectName"
                        placeholder="Zadejte název předmětu"
                        required
                    >
                </div>

                <div class="subject-form-bottom">
                    <button type="submit" class="subject-save-btn"> Uložit </button>

                    <button type="button" class="subject-cancel-btn" @click="emit('close')"> Zrušit </button>
                </div>
                
            </form>
        </div>
    </div>
</template>