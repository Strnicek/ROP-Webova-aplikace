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