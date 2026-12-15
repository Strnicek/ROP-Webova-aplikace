<script setup>
import { ref } from 'vue';

const props = defineProps({
    subject: {
        type: Object,
        required: true
    }
});

const emit = defineEmits(['close', 'save']);

const subjectName = ref(props.subject.name);

function saveNewName() {
    const name = subjectName.value.trim();

    if(!name) {
        return;
    }

    emit('save', {
        id: props.subject.id,
        name: name
    });
}
</script>

<template>
    <div class="subject-window">
        <div class="subject-inside">
            <h2> Vytvořte si svůj vlastní předmět </h2>

            <form @submit.prevent="saveNewName" class="create-subject-form">
                <div class="edit-subject-input">
                    <label for="subject-name"> Název: </label>
                    <input
                        id="edit-subject-name"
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