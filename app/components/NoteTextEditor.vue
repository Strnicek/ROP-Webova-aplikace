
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
