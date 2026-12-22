
<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue';
import { Editor, EditorContent } from '@tiptap/vue-3';
import StarterKit from '@tiptap/starter-kit';

const props = defineProps({
    modelValue: {
        type: String,
        default: ''
    }
});

const emit = defineEmits(['update:modelValue']);

const editor = ref(null);

const isFullscreen = ref(false);

function toggleFullscreen() {
    isFullscreen.value = !isFullscreen.value;
}

onMounted(() => {
    editor.value = new Editor({
        extensions: [
            StarterKit
        ],

        content: props.modelValue,

        onUpdate: ({ editor }) => {
            emit('update:modelValue', editor.getHTML());
        }
    });
});

onBeforeUnmount(() => {
    editor.value?.destroy();
});
</script>

<template>
    <div v-if="editor" class="note-text-editor" :class="{ 'editor-fullscreen': isFullscreen }">

        <div class="editor-toolbar">

            <button
                type="button"
                @click="editor.chain().focus().toggleBold().run()"
                :class="{ active: editor.isActive('bold') }"
            >
                <b>B</b>
            </button>

            <button
                type="button"
                @click="editor.chain().focus().toggleItalic().run()"
                :class="{ active: editor.isActive('italic') }"
            >
                <i>I</i>
            </button>

            <button
                type="button"
                @click="editor.chain().focus().toggleHeading({ level: 2 }).run()"
                :class="{ active: editor.isActive('heading', { level: 2 }) }"
            >
                H2
            </button>

            <button
                type="button"
                @click="editor.chain().focus().toggleBulletList().run()"
                :class="{ active: editor.isActive('bulletList') }"
            >
                • Seznam
            </button>

            <button
                type="button"
                @click="editor.chain().focus().toggleOrderedList().run()"
                :class="{ active: editor.isActive('orderedList') }"
            >
                1. Seznam
            </button>

            <button
                type="button"
                class="editor-fullscreen-btn"
                @click="toggleFullscreen"
                :title="isFullscreen ? 'Zmenšit editor' : 'Zvětšit editor'"
            >
                {{ isFullscreen ? '⤡' : '⤢' }}
            </button>

        </div>

        <EditorContent :editor="editor" />

    </div>
</template>

<style scoped>
.note-text-editor {
    border: 1px solid #353052;
    border-radius: 10px;
    overflow: hidden;
}

.editor-toolbar {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
    padding: 10px;
    border-bottom: 1px solid #353052;
    background-color: #211e3b;
}

.editor-toolbar button {
    background: transparent;
    border: none;
    color: white;
    padding: 8px 10px;
    cursor: pointer;
    border-radius: 5px;
}

.editor-toolbar button:hover,
.editor-toolbar button.active {
    background-color: #432663;
}

:deep(.tiptap) {
    padding: 15px;
    min-height: 150px;
    max-height: 150px;
    overflow-y: auto;
    outline: none;
    color: white;
    line-height: 1.6;
}

:deep(.tiptap h2) {
    font-size: 22px;
    margin: 12px 0;
}

:deep(.tiptap p) {
    margin: 8px 0;
}

:deep(.tiptap ul),
:deep(.tiptap ol) {
    padding-left: 25px;
}

.editor-fullscreen-btn {
    margin-left: auto;
}

.note-text-editor.editor-fullscreen {
    position: fixed;
    inset: 0;
    z-index: 2000;
    width: 100%;
    height: 100dvh;
    display: flex;
    flex-direction: column;
    background-color: var(--background-2);
    border: none;
    border-radius: 0;
}

:deep(.note-text-editor.editor-fullscreen .tiptap) {
    flex: 1;
    min-height: 0;
    max-height: none;
    overflow-y: auto;
    padding: 30px;
}

:deep(.note-text-editor.editor-fullscreen > div:last-child) {
    flex: 1;
    min-height: 0;
    display: flex;
    flex-direction: column;
    overflow: hidden;
}
</style>
