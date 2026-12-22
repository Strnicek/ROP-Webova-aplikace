<script setup>

defineProps({
    title: String
});

</script>

<template>

    <div class="section-header">

        <h1 class="nav-title">{{ title }}</h1>

    </div>

</template>

<style scoped>
.section-header {
    width: 100%;
    border-bottom: 2px solid var(--button-bg);
    padding-bottom: 15px;
}
.section-header h1 {
    margin: 0;
    font-size: 34px;
}
.nav-title {
    color: var(--white-text);
}

@media (max-width: 768px) {
    .section-header h1 {
        font-size: 28px;
    }
}
@media (max-width: 480px) {
    .section-header h1 {
        font-size: 20px;
    }
}
</style>
