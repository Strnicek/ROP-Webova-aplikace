<script setup>
import DashboardPageSidebar from '~/components/dashboard/DashboardPageSidebar.vue';
import DashboardPageHeader from '~/components/dashboard/DashboardPageHeader.vue';
import CreateMaterialPopup from '~/components/notes/CreateMaterialPopup.vue';
import NoteInsidePopup from '~/components/notes/NoteInsidePopup.vue';
import EditNotePopup from '~/components/notes/EditNotePopup.vue';

definePageMeta({
    middleware: 'auth'
});

const route = useRoute();
const subjectId = Number(route.params.id);

const subjectName = ref('');
const show = ref(false);


async function loadSubject() {
    try {
        const response = await $fetch(`/api/subjects/${subjectId}`);
        subjectName.value = response.subject.name;
    }
    catch(error) {
        alert(error.data?.statusMessage || 'Nepodařilo se načíst předmět.');
    }
}


function onNoteSaved(note) {
    notes.value.unshift(note);
    show.value = false;
}

const notes = ref([]);
const loading = ref(true);
const loadError = ref('');

async function loadNotes() {
    
    try {
        loading.value = true;
        loadError.value = '';

         const response = await $fetch(`/api/subjects/${subjectId}/notes`);

         notes.value = response.notes;
    }
    catch(error) {
        loadError.value = error.data?.statusMessage || 'Nepodařilo se načíst zápisky.';
    }
    finally {
        loading.value = false;
    }
}

onMounted(() => {
    loadNotes();
    loadSubject();
});

function getPreview(content) {
    return content
        .replace(/<[^>]*>/g, ' ')
        .replace(/\s+/g, ' ')
        .trim()
        .slice(0, 120) + '...';
}

function formatDate(date) {
    return new Date(date).toLocaleDateString('cs-CZ');
}

const selectedNote = ref(null);
const editingNote = ref(null);

function editNote(note) {
    editingNote.value = note;
}

function updateNote(updatedNote) {
    const index = notes.value.findIndex(
        note => note.id === updatedNote.id
    );

    if(index !== -1) {
        notes.value[index] = updatedNote;
    }

    editingNote.value = null;
}

async function deleteNote(note) {
    const potvrzeni = confirm(
        `Opravdu chcete smazat zápisek "${note.title}"?`
    );

    if(!potvrzeni) {
        return;
    }

    try {
        await $fetch(`/api/notes/${note.id}`, {
            method: 'DELETE'
        });

        notes.value = notes.value.filter(
            item => item.id !== note.id
        );

        alert('Zápisek byl úspěšně smazán.');
    }
    catch(error) {
        alert(error.data?.statusMessage || 'Nepodařilo se smazat zápisek.');
    }
}
</script>
<template>
    <div class="dashboard">
        <DashboardPageSidebar />

        <main class="dashboard-content">
            <DashboardPageHeader :title="`Předměty | ${subjectName}`" />

            <section v-if="loading" class="dashboard-empty">
                 <p> Načítání zápisků... </p>
            </section>

            <section v-else-if="loadError" class="dashboard-empty">
                <p> {{ loadError }} </p>
                <button @click="loadNotes"> Zkusit znovu </button>
            </section>

            <section v-else-if="notes.length === 0" class="dashboard-empty">
                <DashboardPageEmpty2
                    message="V tomto předmětu nemáte uložené žádné materiály."
                    button-text="Přidat nové zápisky"
                    @create-note="show = true" 
                />
            </section>

            <section v-else class="dashboard-notes">
                <div class="notes-top">
                    <button type="button" @click="show = true" class="subject-btn">
                        + Přidat nové zápisky
                    </button>
                </div>

                <div class="notes-list">
                    <article 
                        v-for="note in notes" 
                        :key="note.id" 
                        class="notes-card"
                        role="button"
                        tabindex="0"
                        @click="selectedNote = note">
                
                        <div class="note-icon">
                            <svg width="50" height="64" viewBox="0 0 56 70" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M14 56H42V49H14V56ZM14 42H42V35H14V42ZM7 70C5.075 70 3.42708 69.3146 2.05625 67.9437C0.685417 66.5729 0 64.925 0 63V7C0 5.075 0.685417 3.42708 2.05625 2.05625C3.42708 0.685417 5.075 0 7 0H35L56 21V63C56 64.925 55.3146 66.5729 53.9437 67.9437C52.5729 69.3146 50.925 70 49 70H7ZM31.5 24.5V7H7V63H49V24.5H31.5Z" fill="#29294A"/>
                            </svg>
                        </div>

                        <div class="note-info">
                            <h3> {{ note.title }} </h3>
                            <p> {{ getPreview(note.content) }}</p>
                        </div>

                        <div class="note-meta">
                            <div class="note-date">
                                <svg width="28" height="32" viewBox="0 0 33 37" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M3.66667 36.6667C2.65833 36.6667 1.79514 36.3076 1.07708 35.5896C0.359028 34.8715 0 34.0083 0 33V7.33333C0 6.325 0.359028 5.46181 1.07708 4.74375C1.79514 4.02569 2.65833 3.66667 3.66667 3.66667H5.5V0H9.16667V3.66667H23.8333V0H27.5V3.66667H29.3333C30.3417 3.66667 31.2049 4.02569 31.9229 4.74375C32.641 5.46181 33 6.325 33 7.33333V33C33 34.0083 32.641 34.8715 31.9229 35.5896C31.2049 36.3076 30.3417 36.6667 29.3333 36.6667H3.66667ZM3.66667 33H29.3333V14.6667H3.66667V33ZM3.66667 11H29.3333V7.33333H3.66667V11ZM16.5 22C15.9806 22 15.5451 21.8243 15.1938 21.4729C14.8424 21.1215 14.6667 20.6861 14.6667 20.1667C14.6667 19.6472 14.8424 19.2118 15.1938 18.8604C15.5451 18.509 15.9806 18.3333 16.5 18.3333C17.0194 18.3333 17.4549 18.509 17.8062 18.8604C18.1576 19.2118 18.3333 19.6472 18.3333 20.1667C18.3333 20.6861 18.1576 21.1215 17.8062 21.4729C17.4549 21.8243 17.0194 22 16.5 22ZM7.86042 21.4729C7.50903 21.1215 7.33333 20.6861 7.33333 20.1667C7.33333 19.6472 7.50903 19.2118 7.86042 18.8604C8.21181 18.509 8.64722 18.3333 9.16667 18.3333C9.68611 18.3333 10.1215 18.509 10.4729 18.8604C10.8243 19.2118 11 19.6472 11 20.1667C11 20.6861 10.8243 21.1215 10.4729 21.4729C10.1215 21.8243 9.68611 22 9.16667 22C8.64722 22 8.21181 21.8243 7.86042 21.4729ZM23.8333 22C23.3139 22 22.8785 21.8243 22.5271 21.4729C22.1757 21.1215 22 20.6861 22 20.1667C22 19.6472 22.1757 19.2118 22.5271 18.8604C22.8785 18.509 23.3139 18.3333 23.8333 18.3333C24.3528 18.3333 24.7882 18.509 25.1396 18.8604C25.491 19.2118 25.6667 19.6472 25.6667 20.1667C25.6667 20.6861 25.491 21.1215 25.1396 21.4729C24.7882 21.8243 24.3528 22 23.8333 22ZM16.5 29.3333C15.9806 29.3333 15.5451 29.1576 15.1938 28.8062C14.8424 28.4549 14.6667 28.0194 14.6667 27.5C14.6667 26.9806 14.8424 26.5451 15.1938 26.1937C15.5451 25.8424 15.9806 25.6667 16.5 25.6667C17.0194 25.6667 17.4549 25.8424 17.8062 26.1937C18.1576 26.5451 18.3333 26.9806 18.3333 27.5C18.3333 28.0194 18.1576 28.4549 17.8062 28.8062C17.4549 29.1576 17.0194 29.3333 16.5 29.3333ZM7.86042 28.8062C7.50903 28.4549 7.33333 28.0194 7.33333 27.5C7.33333 26.9806 7.50903 26.5451 7.86042 26.1937C8.21181 25.8424 8.64722 25.6667 9.16667 25.6667C9.68611 25.6667 10.1215 25.8424 10.4729 26.1937C10.8243 26.5451 11 26.9806 11 27.5C11 28.0194 10.8243 28.4549 10.4729 28.8062C10.1215 29.1576 9.68611 29.3333 9.16667 29.3333C8.64722 29.3333 8.21181 29.1576 7.86042 28.8062ZM23.8333 29.3333C23.3139 29.3333 22.8785 29.1576 22.5271 28.8062C22.1757 28.4549 22 28.0194 22 27.5C22 26.9806 22.1757 26.5451 22.5271 26.1937C22.8785 25.8424 23.3139 25.6667 23.8333 25.6667C24.3528 25.6667 24.7882 25.8424 25.1396 26.1937C25.491 26.5451 25.6667 26.9806 25.6667 27.5C25.6667 28.0194 25.491 28.4549 25.1396 28.8062C24.7882 29.1576 24.3528 29.3333 23.8333 29.3333Z" fill="#E3E3E3"/>
                                </svg>

                                <span>{{ formatDate(note.createdAt) }}</span>
                            </div>

                            <span class="note-subject">{{ subjectName }}</span>
                        </div>

                        <div class="note-icons">
                            <button type="button" title="Upravit zápisky" @click.stop="editNote(note)">
                                <svg width="19" height="18" viewBox="0 0 19 18" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M7.05 18L9.05 16H19V18H7.05ZM2 16H3.425L13.2 6.225L11.775 4.8L2 14.575V16ZM0 18V13.75L13.2 0.575C13.3833 0.391667 13.6 0.25 13.85 0.15C14.1 0.05 14.3583 0 14.625 0C14.8917 0 15.1458 0.0541667 15.3875 0.1625C15.6292 0.270833 15.85 0.416667 16.05 0.6L17.425 2C17.6083 2.2 17.75 2.42083 17.85 2.6625C17.95 2.90417 18 3.15 18 3.4C18 3.66667 17.9542 3.92083 17.8625 4.1625C17.7708 4.40417 17.625 4.625 17.425 4.825L4.25 18H0ZM12.475 5.525L11.775 4.8L13.2 6.225L12.475 5.525Z" fill="#E3E3E3"/>
                                </svg>
                            </button>

                             <button type="button" title="Smazat zápisky" @click.stop="deleteNote(note)">
                                <svg width="16" height="18" viewBox="0 0 16 18" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M3 18C2.45 18 1.97917 17.8042 1.5875 17.4125C1.19583 17.0208 1 16.55 1 16V3H0V1H5V0H11V1H16V3H15V16C15 16.55 14.8042 17.0208 14.4125 17.4125C14.0208 17.8042 13.55 18 13 18H3ZM13 3H3V16H13V3ZM5 14H7V5H5V14ZM9 14H11V5H9V14Z" fill="#E3E3E3"/>
                                </svg>
                            </button>

                            <button type="button" title="Další možnosti" @click.stop="">
                                <svg width="4" height="16" viewBox="0 0 4 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M2 16C1.45 16 0.979167 15.8042 0.5875 15.4125C0.195833 15.0208 0 14.55 0 14C0 13.45 0.195833 12.9792 0.5875 12.5875C0.979167 12.1958 1.45 12 2 12C2.55 12 3.02083 12.1958 3.4125 12.5875C3.80417 12.9792 4 13.45 4 14C4 14.55 3.80417 15.0208 3.4125 15.4125C3.02083 15.8042 2.55 16 2 16ZM2 10C1.45 10 0.979167 9.80417 0.5875 9.4125C0.195833 9.02083 0 8.55 0 8C0 7.45 0.195833 6.97917 0.5875 6.5875C0.979167 6.19583 1.45 6 2 6C2.55 6 3.02083 6.19583 3.4125 6.5875C3.80417 6.97917 4 7.45 4 8C4 8.55 3.80417 9.02083 3.4125 9.4125C3.02083 9.80417 2.55 10 2 10ZM2 4C1.45 4 0.979167 3.80417 0.5875 3.4125C0.195833 3.02083 0 2.55 0 2C0 1.45 0.195833 0.979167 0.5875 0.5875C0.979167 0.195833 1.45 0 2 0C2.55 0 3.02083 0.195833 3.4125 0.5875C3.80417 0.979167 4 1.45 4 2C4 2.55 3.80417 3.02083 3.4125 3.4125C3.02083 3.80417 2.55 4 2 4Z" fill="#E3E3E3"/>
                                </svg>
                            </button>
                        </div>
                    </article>
                </div>
            </section>
        </main>
    </div>

    <CreateMaterialPopup
    v-if="show"
    :subject-id="subjectId"
    :subject-name="subjectName"
    @close="show = false"
    @save="onNoteSaved"
    />

    <NoteInsidePopup
    v-if="selectedNote"
    :note="selectedNote"
    :subject-name="subjectName"
    @close="selectedNote = null"
    />

    <EditNotePopup
    v-if="editingNote"
    :note="editingNote"
    :subject-name="subjectName"
    @close="editingNote = null"
    @save="updateNote"
    />
</template>

<style scoped>
.dashboard-content {
    margin-left: 250px;
    min-height: 100vh;
    padding: 80px 45px 30px;
    box-sizing: border-box;
}

.dashboard-empty {
    min-height: calc(100vh - 170px);
    display: flex;
    justify-content: center;
    align-items: center;
}

.dashboard-notes {
    margin-top: 15px;
    width: 100%;
}

.notes-top {
    display: flex;
    justify-content: flex-end;
    margin-bottom: 30px;
}

.notes-list {
    display: flex;
    flex-direction: column;
    gap: 25px;
}
.notes-card {
    display: grid;
    grid-template-columns: 55px minmax(0, 0.9fr) minmax(260px, 1fr) 150px;
    align-items: center;
    gap: 20px;
    padding: 25px;
    border: 1px solid var(--line-color);
    border-radius: 15px;
    min-height: 100px;
    transition: 0.5s all ease;
    cursor: pointer;
}

.notes-card:hover {
    transform: scale(1.01);
}

.note-icon {
    font-size: 35px;
}

.note-info h3 {
    color: var(--white-text);
    font-size: 22px;
    font-weight: 350;
    margin: 0 0 10px;
}

.note-info p {
    color: var(--small-text);
    font-size: 13px;
    margin: 0;
}

.note-meta {
    border-left: 2px solid var(--line-color);
    padding-left: 35px;
    display: flex;
    flex-direction: column;
    justify-content: center;
    gap: 15px;
    color: var(--white-text);
}

.note-date {
    display: flex;
    align-items: center;
    gap: 18px;
    color: var(--white-text);
    font-size: 15px;
}

.note-subject {
    width: max-content;
    max-width: 100%;
    background-color: var(--line-color);
    color: var(--white-text);
    text-align: center;
    border-radius: 8px;
    padding: 5px 20px;
}

.note-icons {
    display: flex;
    justify-content: flex-end;
    align-self: start;
    gap: 15px;
}

.note-icons button {
    width: 30px;
    height: 30px;
    display: flex;
    justify-content: center;
    align-items: center;
    background: transparent;
    border: 2px solid var(--line-color);
    padding: 5px;
    border-radius: 5px;
    cursor: pointer;
    transition: 0.5s all ease;
}

.note-icons button:hover {
    background-color: var(--line-color);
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

@media (max-width: 1100px) {

    .dashboard-content {
        padding: 75px 25px 30px;
    }
    .notes-card {
        grid-template-columns: 45px minmax(0, 1fr) auto;
        gap: 15px;
        padding: 20px;
    }
    .note-meta {
        grid-column: 2;
        border-left: none;
        padding-left: 0;
        gap: 10px;
    }
    .note-icons {
        grid-column: 3;
        grid-row: 1 / 3;
    }
}
@media (max-width: 768px) {
    .dashboard-content {
        margin-left: 0;
        width: 100%;
    }
    .notes-top {
        justify-content: start;
    }
    .notes-card {
        grid-template-columns: 45px minmax(0, 1fr);
        gap: 10px;
        padding: 15px;
        min-width: 0;
    }
    .note-icon {
        grid-column: 1;
        grid-row: 1;
    }
    .note-icon svg {
        width: 40px;
        height: auto;
    }
    .note-info {
        grid-column: 2;
        grid-row: 1;
        min-width: 0;
    }
    .note-info p {
        display: -webkit-box;
        -webkit-line-clamp: 2;
        -webkit-box-orient: vertical;
        overflow: hidden;
        overflow-wrap: anywhere;
    }
    .note-info h3 {
        font-size: 17px;
    }
    .note-meta {
        grid-column: 1 / -1;
        grid-row: 2;
        border-left: none;
        border-top: 1px solid var(--line-color);
        padding: 12px 0 0;
        margin-top: 15px;
        gap: 20px;
    }
    .note-icons {
        grid-column: 1 / -1;
        grid-row: 3;
        justify-content: flex-end;
        align-self: center;
        gap: 10px;
    }
}
</style>