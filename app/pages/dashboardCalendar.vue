<script setup>
import DashboardPageSidebar from '~/components/dashboard/DashboardPageSidebar.vue';
import DashboardPageHeader from '~/components/dashboard/DashboardPageHeader.vue';
import DashboardPageCalendar from '~/components/dashboard/DashboardPageCalendar.vue';

definePageMeta({
    middleware: 'auth'
});
</script>

<template>
    <div class="dashboard">

        <DashboardPageSidebar />

        <main class="dashboard-content">
            <DashboardPageHeader title="Kalednář" />

            <DashboardPageCalendar />
        </main>
    </div>
</template>