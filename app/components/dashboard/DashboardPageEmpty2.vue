<script setup>
const emit = defineEmits(['create-note']);

defineProps({
    message: String,
    buttonText: String
});

</script>

<template>

    <div class="empty-state">

        <p class="empty-text">{{ message }}</p>

        <button @click="emit('create-note')" class="subject-btn">
            + {{ buttonText }}
        </button>

    </div>

</template>
