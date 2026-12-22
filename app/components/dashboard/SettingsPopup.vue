<script setup>
import {ref} from 'vue';

const emit = defineEmits(['close']);

const password = ref('');
const loading = ref(false);
const errorMessage = ref('');
const successMessage = ref('');

const statusLoading = ref(true);
const twoFactorEnabled = ref(false);

async function TwoFactorStatus() {
    statusLoading.value = true;
    
    try{
        const response = await $fetch('/api/auth/status-email-2fa');
        twoFactorEnabled.value = response.enabled;
    }
    catch(error) {
        errorMessage.value = 'Nepodařilo se načíst stav dvoufázového ověřování.';
    }
    finally {
        statusLoading.value = false;
    }
}

async function switchTwoFactor() {

    errorMessage.value = '';
    successMessage.value = '';

    if(!password.value) {
        errorMessage.value = 'Zadejte své heslo.';
        return;
    }

    loading.value = true;

    try {
        const url = twoFactorEnabled.value ? '/api/auth/delete-email-2fa' : '/api/auth/enable-email-2fa';

        const response = await $fetch(url, {
            method: 'POST',
            body: {
                password: password.value
            }
        });

        successMessage.value = response.message;
        password.value = '';

        twoFactorEnabled.value = !twoFactorEnabled.value;
    }
    catch(error) {
        errorMessage.value = error.data?.statusMessage || 'Nepodařilo se zapnout ověřování.';
    }
    finally {
        loading.value = false;
    }
    
}

onMounted(() => {
    TwoFactorStatus();
});
</script>

<template>
    <div class="setting-window" @click.self="emit('close')">
        <div class="settings-inside">
            <button type="button" class="close-btn" @click="emit('close')">  ✕ </button>

            <h2> Nastavení účtu </h2>

            <div class="settings-inside-flex">
                <h3> Dvoufázové ověření </h3>

                <p>
                    Při přihlašování bude na váš e-mail zaslán
                    šestimístný ověřovací kód.
                </p>

                <p v-if="!statusLoading"> Stav: <strong> {{twoFactorEnabled ? 'Zapnuto' : 'Vypnuto'}}</strong></p>
            </div>

            <p v-if="statusLoading"> Načítám nastavení...</p>

            <form v-else class="settings-form" @submit.prevent="switchTwoFactor">
                <label for="two-factor-password"> Potvrďte své heslo: </label>

                <input
                    id="two-factor-password"
                    type="password"
                    v-model="password"
                    placeholder="Zadejte své heslo"
                    required
                >

                <p v-if="errorMessage" class="error-message">
                    {{ errorMessage }}
                </p>

                <p v-if="successMessage" class="success-message">
                    {{ successMessage }}
                </p>

                <button type="submit" :disabled="loading" class="two-factor-btn">
                    {{ loading ? 'Ukládám' : twoFactorEnabled ? 'Vypnout 2FA' : 'Zapnout 2FA' }}
                </button>
            </form>
        </div>

    </div>
</template>

<style scoped>
.setting-window {
    position: fixed;
    inset: 0;
    background-color: rgba(0, 0, 0, 0.65);
    display: flex;
    justify-content: center;
    align-items: center;
    z-index: 1000;
}

.settings-inside {
    position: relative;
    display: flex;
    flex-direction: column;
    gap: 15px;
    width: 450px;
    max-width: 90%;
    padding: 40px;
    background-color: var(--background-2);
    color: var(--white-text);
    border-radius: 20px;
    box-sizing: border-box;
}

.settings-inside-flex {
    display: flex;
    flex-direction: column;
    gap: 10px;
}

.close-btn {
    position: absolute;
    top: 15px;
    right: 20px;
    background: none;
    border: none;
    color: var(--white-text);
    font-size: 20px;
    cursor: pointer;
}

.settings-inside h2 {
    margin-top: 0;
    font-size: 24px;
}

.settings-inside p {
    color: var(--small-text);
    font-size: 12px;
}

.settings-form {
    display: flex;
    flex-direction: column;
    gap: 15px;
    margin-top: 20px;
}

.settings-form input {
    background-color: var(--line-color);
    border: 1px solid rgba(255, 255, 255, 0.1);
    color: var(--white-text);
    height: 40px;
    padding: 0 12px;
    border-radius: 15px;
    outline: none;
    font-size: 16px;
}

.two-factor-btn {
    background-color: var(--button-bg);
    color: var(--white-text);
    border: none;
    padding: 15px;
    border-radius: 15px;
    font-size: 16px;
    cursor: pointer;
    margin-top: 10px;
    width: 100%;
    transition: 0.3s all ease;
}

.two-factor-btn:hover {
    background-color: var(--white-text);
    color: var(--button-bg);
    transform: scale(1.03);
}

@media (max-width: 480px) {
    .settings-inside {
        padding: 40px 30px;
    }
    .settings-inside h2 {
        font-size: 20px;
    }
    .settings-inside-flex h3 {
        font-size: 17px;
    }
    .settings-form input {
        height: 35px;
    }
    .two-factor-btn {
        padding: 14px;
    }
}
</style>