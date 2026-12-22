<script setup>
import DashboardPageSidebar from '~/components/dashboard/DashboardPageSidebar.vue';
import DashboardPageHeader from '~/components/dashboard/DashboardPageHeader.vue';

definePageMeta({
    middleware: 'auth'
});
</script>

<template>
    <div class="dashboard">
        <DashboardPageSidebar />

        <main class="dashboard-content tests-page-content">
            <DashboardPageHeader title="Historie vyplněných testů" />

            <section class="tests-container">
                <div class="tests-filter">
                    <select>
                        <option> Všechny předměty </option>
                    </select>
                </div>

                <div class="tests-empty">
                    <p> Zatím jste nevyplnili žádné testy! </p>
                </div>
            </section>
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
.tests-page-content {
    display: flex;
    flex-direction: column;
}
.tests-container {
    display: flex;
    flex: 1;
    flex-direction: column;
    width: 100%;
    margin-top: 20px;
}
.tests-filter {
    display: flex;
    justify-content: end;
    margin-bottom: 20px;
}
.tests-filter select {
    background-color: var(--button-bg);
    border: none;
    border-radius: 10px;
    padding: 10px 20px;
    color: var(--white-text);
    cursor: pointer;
}
.tests-empty {
    display: flex;
    flex: 1;
    width: 100%;
    border: 1px solid var(--line-color);
    border-radius: 10px;
    box-sizing: border-box;
    justify-content: center;
    align-items: center;
}
.tests-empty p {
    color: var(--white-text);
    font-size: 18px;
    text-align: center;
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
    .tests-filter {
        justify-content: start;
    }
    .tests-empty p {
        font-size: 15px;
    }

}
</style>