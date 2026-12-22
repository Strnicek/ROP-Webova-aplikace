<script setup>

import { onMounted, onBeforeUnmount } from 'vue';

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

const emit = defineEmits(['close']);

function formatDate(date) {
    return new Date(date).toLocaleDateString('cs-CZ');
}

</script>

<template>
    <article class="note-inside-window" @click.self="emit('close')">
        <section class="note-inside-popup" role="dialog" aria-modal="true" :aria-label="note.title">
            <div class="note-inside-header">
                <div>
                    <h2>{{ note.title }}</h2>
                    <p> {{ subjectName }} · {{ formatDate(note.createdAt) }}</p>
                </div>

                <button type="button" @click="emit('close')" class="note-close-btn">
                     ✕
                </button>
            </div>

            <div class="note-inside-content" v-html="note.content"></div>

        </section>
    </article>
</template>

<style scoped>
.note-inside-window {
    position: fixed;
    inset: 0;
    z-index: 1500;
    display: flex;
    justify-content: center;
    align-items: center;
    padding: 20px;
    background-color: rgba(0, 0, 0, 0.7);
}

.note-inside-popup {
    width: 850px;
    max-width: 100%;
    max-height: 85vh;
    display: flex;
    flex-direction: column;
    background-color: var(--background-2);
    border: 1px solid var(--line-color);
    border-radius: 15px;
    padding: 30px;
    box-sizing: border-box;
    color: var(--white-text);
}

.note-inside-header {
    display: flex;
    justify-content: space-between;
    align-items: flex-start;
    gap: 20px;
    padding-bottom: 20px;
    border-bottom: 1px solid var(--line-color);
}

.note-inside-header h2 {
    font-size: 25px;
}

.note-inside-header p {
    font-size: 13px;
}

.note-close-btn {
    background: transparent;
    border: none;
    color: var(--white-text);
    font-size: 25px;
    cursor: pointer;
}

.note-inside-content {
    flex: 1;
    min-height: 0;
    overflow-y: auto;
    padding: 25px 5px;
    line-height: 1.5;
    overflow-wrap: anywhere;
}

:deep(.note-inside-content p) {
    margin: 10px 0;
}

:deep(.note-inside-content h1),
:deep(.note-inside-content h2),
:deep(.note-inside-content h3) {
    margin: 20px 0 10px;
}

:deep(.note-inside-content ul),
:deep(.note-inside-content ol) {
    padding-left: 30px;
    margin: 10px 0;
}

:deep(.note-inside-content blockquote) {
    border-left: 3px solid #65438e;
    padding-left: 15px;
    color: #a5a3b8;
}

:deep(.note-inside-content pre) {
    padding: 15px;
    background-color: #211e3b;
    border-radius: 8px;
    overflow-x: auto;
}
</style>