<script setup lang="ts">
import RegisterPageLeft from '~/components/auth/RegisterPageLeft.vue';
import RegisterPageRight from '~/components/auth/RegisterPageRight.vue';

</script>

<template>
    <article class="login-center">
         <section class="login-flex">
            <RegisterPageLeft />
            <RegisterPageRight />

        </section>
    </article>
</template>