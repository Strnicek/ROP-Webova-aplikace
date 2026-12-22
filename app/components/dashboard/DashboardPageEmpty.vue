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

        <button @click="emit('create-subject')" class="subject-btn">
            + {{ buttonText }}
        </button>

    </div>

</template>

<style scoped>
.empty-state {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 25px;
}

.empty-state p {
    font-size: 24px;
    margin: 0;
}

.subject-btn {
    padding: 12px 18px;
    background-color: var(--button-bg);
    color: white;
    border: none;
    border-radius: 10px;
    cursor: pointer;
    transition: 0.5s all ease;
}

.subject-btn:hover {
    background-color: var(--white-text);
    color: var(--button-bg);
}

.empty-text {
    color: var(--white-text);
}
</style>
