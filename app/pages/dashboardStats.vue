<script setup>
import DashboardPageSidebar from '~/components/dashboard/DashboardPageSidebar.vue';
import DashboardPageHeader from '~/components/dashboard/DashboardPageHeader.vue';
import DashboardStatisticsCards from '~/components/dashboard/DashboardPageStats.vue';

definePageMeta({
    middleware: 'auth'
});
</script>

<template>
    <div class="dashboard"> 
        <DashboardPageSidebar />

        <main class="dashboard-content">
            <DashboardPageHeader title="Statistiky vašeho učení" />
            <DashboardPageStats />
        </main>
    </div>

</template>

<style scoped>
.dashboard-content {
    margin-left: 250px;
    min-height: 100vh;
    padding: 80px 45px 30px;
    box-sizing: border-box;
}

@media (max-width: 1100px) {

    .dashboard-content {
        padding: 75px 25px 30px;
    }
}
@media (max-width: 768px) {
    .dashboard-content {
        margin-left: 0;
        width: 100%;
    }
}
</style>