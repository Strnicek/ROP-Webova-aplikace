<script setup>
import { ref, computed } from 'vue';

const date = ref(new Date());
const selectedDate = ref(null);

const days = ['Po', 'Út', 'St', 'Čt', 'Pá', 'So', 'Ne'];
const months = [
    'Leden', 'Únor', 'Březen', 'Duben',
    'Květen', 'Červen', 'Červenec', 'Srpen',
    'Září', 'Říjen', 'Listopad', 'Prosinec'
];

const monthTitle = computed(() => {
    const year = date.value.getFullYear();
    const month = date.value.getMonth();

    return `${months[month]} ${year}`;
});

const calendarDays = computed(() => {
    const year = date.value.getFullYear();
    const month = date.value.getMonth();
    const firstDay = new Date(year, month, 1);
    const daysInMonth = new Date(year, month + 1, 0).getDate();

    const start = (firstDay.getDay() + 6) % 7;

    const calendar = [];

    for(let i = 0; i < start; i++) {
        calendar.push(null);
    }

    for(let day = 1; day < daysInMonth; day++) {
        calendar.push(day);
    }

    return calendar;
});

function previousMonth() {
    const date2 = date.value;

    date.value = new Date(date2.getFullYear(), date2.getMonth() - 1, 1);
    selectedDate.value = null;
}

function nextMonth() {
    const date2 = date.value;

    date.value = new Date(date2.getFullYear(), date2.getMonth() + 1, 1);
    selectedDate.value = null;
}

function selectDay(day) {
    if(day !== null) {
        selectedDate.value = day;
    }
}
</script>

<template>
    <section class="calendar">
        <div class="calendar-top">

            <div class="calendar-nav">
                <button @click="previousMonth" type="button"> &#10094; </button>
                <h3>{{ monthTitle }}</h3>
                <button @click="nextMonth" type="button"> &#10095; </button>
            </div>

            <button class="calendar-add-btn" type="button"> + Vytvořit upomínku </button>
        </div>

        <div class="calendar-grid">
            <div v-for="day in days" :key="day" class="calendar-week">
                {{ day }}
            </div>

            <div v-for="(day, index) in calendarDays" :key="index" class="calendar-cell">
                <button
                    v-if="day !== null"
                    type="button"
                    class="calendar-day"
                    :class="{'selected-day': selectedDate === day}"
                    @click="selectDay(day)"
                >
                    {{ day }}
                </button>
            </div>
        </div>
    </section>
</template>

<style scoped>
.calendar {
    width: 100%;
    max-width: 1250px;
    margin: 100px auto 0;
    color: var(--white-text);
}

.calendar-top {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 50px;
}

.calendar-nav {
    display: flex;
    align-items: center;
    gap: 35px;
}

.calendar-nav h3 {
    color: var(--white-text);
    font-size: 20px;
    font-weight: 400;
}

.calendar-nav button {
    background: none;
    border: none;
    color: var(--button-bg);
    font-size: 28px;
    cursor: pointer;
}

.calendar-add-btn {
    background-color: var(--button-bg);
    color: var(--white-text);
    padding: 10px 25px;
    border: none;
    border-radius: 10px;
    cursor: pointer;
}

.calendar-grid {
    display: grid;
    grid-template-columns: repeat(7, minmax(0, 1fr));
}

.calendar-week {
    text-align: center;
    font-size: 20px;
    padding-bottom: 10px;
    border-bottom: 1px solid var(--line-color);
}

.calendar-cell {
    height: 85px;
    display: flex;
    justify-content: center;
    align-items: center;
    box-sizing: border-box;
    border-right: 1px solid var(--line-color);
}

.calendar-cell:nth-child(7n) {
    border-right: none;
}

.calendar-day {
    width: 45px;
    height: 45px;
    border-radius: 50%;
    color: var(--white-text);
    background: none;
    border: none;
    font-size: 20px;
    cursor: pointer;
}

.calendar-day:hover {
    background-color: var(--button-bg);
}

.calendar-day.selected-day {
    background-color: #432663;
}

@media (max-width: 650px) {
    .calendar {
        margin-top: 20px;
    }

    .calendar-top {
        flex-wrap: wrap;
        gap: 20px;
    }

    .calendar-nav {
        gap: 15px;
    }

    .calendar-cell {
        height: 65px;
        padding-top: 10px;
    }

    .calendar-day {
        width: 35px;
        height: 35px;
        font-size: 15px;
    }

    .calendar-week {
        font-size: 14px;
    }
}
</style>