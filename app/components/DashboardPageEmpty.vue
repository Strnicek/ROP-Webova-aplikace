<script setup>
const emit = defineEmits(['create-subject']);

defineProps({
    message: String,
    buttonText: String
});

</script>

<template>

    <div class="empty-state">

        <p class="empty-text">{{ message }}</p>

        <button @click="emit('create-subject')" class="create-subject-btn">
            + {{ buttonText }}
        </button>

    </div>

</template>
