<script setup>
import { ref, onMounted } from 'vue';
import DashboardPageSidebar from '~/components/dashboard/DashboardPageSidebar.vue';
import DashboardPageHeader from '~/components/dashboard/DashboardPageHeader.vue';
import DashboardPageEmpty from '~/components/dashboard/DashboardPageEmpty.vue';
import CreateSubjectPopup from '~/components/subjects/CreateSubjectPopup.vue';
import EditSubjectPopup from '~/components/subjects/EditSubjectPopup.vue';

definePageMeta ({
    middleware: 'auth'
})

const show = ref(false);
const subjects = ref([]);
const loadingSubjects = ref(true);
const editingSubject = ref(null);

async function loadSubjects() {
    
    try {
        const response = await $fetch('/api/subjects');
        subjects.value = response.subjects;
    }
    catch(error) {
        alert(error.data?.statusMessage || 'Nepodařilo se načíst předměty.');
    }
    finally {
        loadingSubjects.value = false;
    }
}

onMounted(() => {
    loadSubjects();
});

async function addSubject(name) {
   
    try{
        const response = await $fetch('/api/subjects', {
            method: 'POST',
            body: {
                name: name
            }
        });

        subjects.value.push(response.subject);
    }
    catch(error) {
        alert(error.data?.statusMessage || 'Nepodařilo se vytvořit předmět.');
    }
}

async function deleteSubject(subject) {
     const confirmed = confirm(
        `Opravdu chcete smazat předmět ${subject.name}?\n\n` +
        'Smažou se také všechny jeho zápisky, testy a výsledky. ' +
        'Tuto akci nelze vrátit.'
    );

    if(!confirmed) {
        return;
    }

    try {
        
        await $fetch(`/api/subjects/${subject.id}`, {
            method: 'DELETE'
        });

        subjects.value = subjects.value.filter(
            item => item.id !== subject.id
        );
    }
    catch(error) {
         alert(error.data?.statusMessage || 'Nepodařilo se smazat předmět.');
    }
}

function editSubject(subject) {
    editingSubject.value = subject;
}

async function updateSubjectName(data) {
    try {
        const response = await $fetch(`/api/subjects/${data.id}`, {
            method: 'PATCH',
            body: {
                name: data.name
            }
        });

        const index = subjects.value.findIndex(subject => subject.id === data.id);

        if(index !== -1) {
            subjects.value[index] = response.subject;
        }

        editingSubject.value = null;
    }
    catch(error) {
        alert(error.data?.statusMessage || 'Nepodařilo se upravit předmět.');
    }
}

</script>

<template>
    <div class="dashboard">
        <DashboardPageSidebar />

        <main class="dashboard-content">
            <DashboardPageHeader title="Předměty" />

            <section v-if="loadingSubjects" class="dashboard-empty">
                <p> Načítání předmětů... </p>
            </section>

            <section v-if="subjects.length === 0" class="dashboard-empty">
                  <DashboardPageEmpty
                    message="Zatím zde nemáte vytvořený žádný předmět"
                    button-text="Vytvořit nový předmět"
                    @create-subject="show = true"
                    />
            </section>

            <section v-else class="dashboard-subjects">
                <div class="subjects-top">
                    <button type="button" class="subject-btn" @click="show = true">
                        + Vytvořit nový předmět
                    </button>
                </div>

                <div class="subjects-grid">
                    <div v-for="subject in subjects" :key="subject.id" class="subject-card" @click="navigateTo(`/subjects/${subject.id}`)">

                        <div class="subject-actions">
                            <button type="button" class="subject-action-btn" title="Upravit předmět" @click.stop="editSubject(subject)" >
                                <svg width="19" height="18" viewBox="0 0 19 18" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M7.05 18L9.05 16H19V18H7.05ZM2 16H3.425L13.2 6.225L11.775 4.8L2 14.575V16ZM0 18V13.75L13.2 0.575C13.3833 0.391667 13.6 0.25 13.85 0.15C14.1 0.05 14.3583 0 14.625 0C14.8917 0 15.1458 0.0541667 15.3875 0.1625C15.6292 0.270833 15.85 0.416667 16.05 0.6L17.425 2C17.6083 2.2 17.75 2.42083 17.85 2.6625C17.95 2.90417 18 3.15 18 3.4C18 3.66667 17.9542 3.92083 17.8625 4.1625C17.7708 4.40417 17.625 4.625 17.425 4.825L4.25 18H0ZM12.475 5.525L11.775 4.8L13.2 6.225L12.475 5.525Z" fill="#E3E3E3"/>
                                </svg>
                            </button>

                            <button type="button" class="subject-action-btn" title="Smazat předmět" @click.stop="deleteSubject(subject)">
                                <svg width="16" height="18" viewBox="0 0 16 18" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M3 18C2.45 18 1.97917 17.8042 1.5875 17.4125C1.19583 17.0208 1 16.55 1 16V3H0V1H5V0H11V1H16V3H15V16C15 16.55 14.8042 17.0208 14.4125 17.4125C14.0208 17.8042 13.55 18 13 18H3ZM13 3H3V16H13V3ZM5 14H7V5H5V14ZM9 14H11V5H9V14Z" fill="#E3E3E3"/>
                                </svg>
                            </button>

                        </div>

                        <p>{{ subject.name }}</p>
                    </div>
                    
                </div>
                
            </section>
            
        </main>

    </div>

    <CreateSubjectPopup
    v-if="show"
    @close="show = false"
    @save="addSubject"
    />

    <EditSubjectPopup
    v-if="editingSubject"
    :subject="editingSubject"
    @save="updateSubjectName"
    @close="editingSubject = null"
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

.dashboard-subjects {
    width: 100%;
    margin-top: 15px;
}

.subjects-top {
    display: flex;
    justify-content: flex-end;
    margin-bottom: 35px;
}

.subjects-grid {
    display: grid;
    grid-template-columns: repeat(4, minmax(0, 1fr));
    gap: 25px;
}

.subject-card {
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    background-color: var(--background-2);
    border-radius: 12px;
    padding: 20px;
    min-height: 170px;
    box-sizing: border-box;
    cursor: pointer;
    transition: 0.5s all ease;
}

.subject-card:hover {
    border: 2px solid var(--line-color);
    transform: scale(1.05);
}

.subject-actions {
    display: flex;
    justify-content: flex-end;
    gap: 10px;
}

.subject-action-btn {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 30px;
    height: 30px;
    border: 2px solid var(--line-color);
    color: var(--white-text);
    cursor: pointer;
    border-radius: 5px;
    padding: 5px;
    background: none;
    transition: 0.5s all ease;
}

.subject-action-btn:hover {
    background-color: var(--line-color);
}

.subject-card p {
    color: var(--white-text);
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
        padding: 70px 25px 30px;
    }
    .subjects-grid {
        grid-template-columns: repeat(2, minmax(0, 1fr));
        gap: 20px;
    }
}

@media (max-width: 768px) {
    .dashboard-content {
        margin-left: 0;
        width: 100%;
        min-width: 0;
        padding: 85px 20px 30px;
    }
    .dashboard-subjects {
        margin-top: 20px;
    }
    .subjects-top {
        justify-content: start;
        margin-bottom: 25px;
    }
    .subjects-grid {
        grid-template-columns: repeat(2, minmax(0, 1fr));
        gap: 15px;
    }
    .subject-card {
        min-height: 150px;
        padding: 15px;
    }
    .subject-actions {
        gap: 5px;
    }
    .subject-action-btn {
        flex-shrink: 0;
    }
}

@media (max-width: 380px) {
    .dashboard-content {
        padding-left: 30px;
        padding-right: 30px;
    }
    .subjects-grid {
        grid-template-columns: 1fr;
    }
}
</style>