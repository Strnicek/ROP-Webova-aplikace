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