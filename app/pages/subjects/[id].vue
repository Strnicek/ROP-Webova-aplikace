<script setup>
import DashboardPageSidebar from '~/components/DashboardPageSidebar.vue';
import DashboardPageHeader from '~/components/DashboardPageHeader.vue';
import CreateMaterialPopup from '~/components/CreateMaterialPopup.vue';

definePageMeta({
    middleware: 'auth'
});

const route = useRoute();
const subjectId = Number(route.params.id);

const subjectName = 'Matematika';

const show = ref(false);

function onNoteSaved(note) {
    console.log('Uložený zápisek:', note);

    show.value = false;
}

</script>
<template>
    <div class="dashboard">
        <DashboardPageSidebar />

        <main class="dashboard-content">
            <DashboardPageHeader :title="`Předměty | ${subjectName}`" />

            <section class="dashboard-empty">
                  <DashboardPageEmpty2
                    message="V tomto předmětu nemáte uložené žádné materiály."
                    button-text="Přidat nové zápisky"
                    @create-note="show = true"
                    />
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
</template>