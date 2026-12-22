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

<style scoped>
.subject-window {
    position: fixed;
    inset: 0;
    background-color: rgba(0, 0, 0, 0.65);
    display: flex;
    justify-content: center;
    align-items: center;
    z-index: 1000;
}

.subject-inside {
    background-color: var(--background-2);
    border-radius: 20px;
    padding: 35px;
    max-width: 90%;
    width: 480px;
    box-sizing: border-box;
}

.subject-inside h2 {
    color: var(--white-text);
    font-weight: 400;
    font-size: 24px;
    margin: 0 0 30px;
}

.create-subject-form {
    display: flex;
    flex-direction: column;
    gap: 40px;
}

.edit-subject-input {
    display: flex;
    flex-direction: column;
    gap: 5px;
    color: var(--white-text);
}

.edit-subject-input input {
    border: 2px solid var(--line-color);
    background: none;
    color: var(--white-text);
    width: 100%;
    height: 40px;
    border-radius: 15px;
    outline: none;
    padding: 0 12px;
    box-sizing: border-box;
}

.subject-form-bottom {
    display: flex;
    gap: 80px;
    justify-content: space-between;
}

.subject-save-btn {
    flex: 1;
    background-color: var(--button-bg);
    border: none;
    color: var(--white-text);
    padding: 15px 20px;
    border-radius: 15px;
    cursor: pointer;
    transition: 0.5s all ease;
}

.subject-save-btn:hover {
    background-color: var(--white-text);
    color: var(--button-bg);
}

.subject-cancel-btn {
    flex: 1;
    background-color: var(--line-color);
    border: none;
    color: var(--white-text);
    padding: 15px 20px;
    border-radius: 15px;
    cursor: pointer;
    transition: 0.5s all ease;
}

.subject-cancel-btn:hover {
    background-color: var(--white-text);
    color: var(--line-color);
}

@media (max-width: 480px) {
    .subject-inside {
        padding: 30px;
    }
    .subject-inside h2 {
        font-size: 16px;
    }
    .edit-subject-input label {
        font-size: 14px;
    }
    .edit-subject-input input {
        height: 35px;
    }
    .subject-form-bottom {
        gap: 50px;
    }
    .subject-save-btn,
    .subject-cancel-btn {
        padding: 13px 20px;
    }
}
</style>