<script setup lang="ts">
import DashboardPageSidebar from '~/components/DashboardPageSidebar.vue';
import DashboardPageHeader from '~/components/DashboardPageHeader.vue';
import DashboardPageEmpty from '~/components/DashboardPageEmpty.vue';
import CreateSubjectPopup from '~/components/CreateSubjectPopup.vue';

definePageMeta ({
    middleware: 'auth'
})

const show = ref(false);

</script>

<template>
    <div class="dashboard">
        <DashboardPageSidebar />

        <main class="dashboard-content">
            <DashboardPageHeader title="Předměty" />

            <section class="dashboard-empty">
                  <DashboardPageEmpty
                    message="Zatím zde nemáte vytvořený žádný předmět"
                    button-text="Vytvořit nový předmět"
                    @create-subject="show = true"
                    />
            </section>
            
        </main>

    </div>

    <CreateSubjectPopup
    v-if="show"
    @close="show = false"
    />
    
</template>