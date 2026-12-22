<script setup>
import { ref, onMounted, onUnmounted } from 'vue';
import Chart from 'chart.js/auto';

const canvas = ref('');
let chart = null;

onMounted(() => {
    chart = new Chart(canvas.value, {
        type: 'bar',

        data: {
            labels: ['Po', 'Út', 'St', 'Čt', 'Pá', 'So', 'Ne'],

            datasets: [{
                data: [7, 9, 4, 10, 7, 2, 3],
                backgroundColor: '#2C2A4D'
            }]
        },

        options: {
            responsive: true,
            maintainAspectRatio: false,

            plugins: {
                legend: {
                    display: false
                }
            },

            scales: {
                x: {
                    grid: {
                        display: false
                    },
                    border: {
                        display: false
                    },
                    ticks: {
                        color: '#E3E3E3'
                    }
                },

                y: {
                    display: false,
                    beginAtZero: true
                }
            }
        }
    });
});

onUnmounted(() => {
    if (chart) {
        chart.destroy();
    }
});
</script>

<template>
    <article class="stats-grid">
        <section class="stats-card">
            <p class="stats-card-title"> Počet předmětů </p>
            <div class="stats-card-flex">
                <span class="stats-card-value"> 5 </span>
                <div class="stats-card-icon">
                    <svg viewBox="0 0 98 104" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M26.5416 69.3333C29.7402 69.3333 32.8537 69.7124 35.8822 70.4708C38.9107 71.2291 41.9221 72.3666 44.9166 73.8833V31.1999C42.1263 29.4666 39.1659 28.1666 36.0353 27.2999C32.9048 26.4333 29.7402 25.9999 26.5416 25.9999C24.0916 25.9999 21.6586 26.2527 19.2426 26.7583C16.8267 27.2638 14.4958 28.0221 12.2499 29.0333V71.9333C14.6319 71.0666 16.9968 70.4166 19.3447 69.9833C21.6926 69.5499 24.0916 69.3333 26.5416 69.3333ZM53.0833 73.8833C56.0777 72.3666 59.0892 71.2291 62.1176 70.4708C65.1461 69.7124 68.2596 69.3333 71.4583 69.3333C73.9082 69.3333 76.3072 69.5499 78.6551 69.9833C81.003 70.4166 83.368 71.0666 85.7499 71.9333V29.0333C83.5041 28.0221 81.1732 27.2638 78.7572 26.7583C76.3412 26.2527 73.9082 25.9999 71.4583 25.9999C68.2596 25.9999 65.0951 26.4333 61.9645 27.2999C58.8339 28.1666 55.8735 29.4666 53.0833 31.1999V73.8833ZM48.9999 86.6666C45.7333 83.9221 42.1944 81.7916 38.3833 80.2749C34.5721 78.7583 30.6249 77.9999 26.5416 77.9999C23.6833 77.9999 20.876 78.3971 18.1197 79.1916C15.3635 79.986 12.7263 81.1055 10.2083 82.5499C8.77909 83.3444 7.40096 83.3083 6.07388 82.4416C4.74679 81.5749 4.08325 80.311 4.08325 78.6499V26.4333C4.08325 25.6388 4.2704 24.8805 4.64471 24.1583C5.01902 23.436 5.58047 22.8944 6.32909 22.5333C9.45964 20.7999 12.7263 19.4999 16.1291 18.6333C19.5319 17.7666 23.0027 17.3333 26.5416 17.3333C30.4888 17.3333 34.351 17.8749 38.128 18.9583C41.9051 20.0416 45.5291 21.6666 48.9999 23.8333C52.4708 21.6666 56.0947 20.0416 59.8718 18.9583C63.6489 17.8749 67.511 17.3333 71.4583 17.3333C74.9971 17.3333 78.468 17.7666 81.8708 18.6333C85.2735 19.4999 88.5402 20.7999 91.6708 22.5333C92.4194 22.8944 92.9808 23.436 93.3551 24.1583C93.7294 24.8805 93.9166 25.6388 93.9166 26.4333V78.6499C93.9166 80.311 93.253 81.5749 91.926 82.4416C90.5989 83.3083 89.2207 83.3444 87.7916 82.5499C85.2735 81.1055 82.6364 79.986 79.8801 79.1916C77.1239 78.3971 74.3166 77.9999 71.4583 77.9999C67.3749 77.9999 63.4277 78.7583 59.6166 80.2749C55.8055 81.7916 52.2666 83.9221 48.9999 86.6666Z" fill="#E3E3E3"/>
                    </svg>
                </div>
            </div>

            <p class="stats-card-bottom"> Aktivní předměty </p>
        </section>

        <section class="stats-card">
            <p class="stats-card-title"> Uložené zápisky </p>
            <div class="stats-card-flex">
                <span class="stats-card-value"> 22 </span>
                <div class="stats-card-icon2">
                    <svg  viewBox="0 0 65 78" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M16.25 62.4H48.75V54.6H16.25V62.4ZM16.25 46.8H48.75V39H16.25V46.8ZM8.125 78C5.89062 78 3.97786 77.2362 2.38672 75.7087C0.795573 74.1812 0 72.345 0 70.2V7.8C0 5.655 0.795573 3.81875 2.38672 2.29125C3.97786 0.76375 5.89062 0 8.125 0H40.625L65 23.4V70.2C65 72.345 64.2044 74.1812 62.6133 75.7087C61.0221 77.2362 59.1094 78 56.875 78H8.125ZM36.5625 27.3V7.8H8.125V70.2H56.875V27.3H36.5625Z" fill="white"/>
                    </svg>
                </div>
            </div>

            <p class="stats-card-bottom"> Aktivní zápisky </p>
        </section>

        <section class="stats-card2">
            <p class="stats-card-title"> Celková úspěšnost v testech </p>

            <div class="stats-card-bar">
                <div class="stats-card-flex">
                    <span class="stats-card-value"> 68% </span>
                </div>

                <div class="stats-card-progress">
                    <div class="progress-fill"></div>
                </div>
            </div>
            
        </section>

        <section class="stats-card">
            <p class="stats-card-title"> Počet vyplněných testů </p>
            <div class="stats-card-flex">
                <span class="stats-card-value"> 17 </span>
                <div class="stats-card-icon">
                    <svg  viewBox="0 0 94 94" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M42.8876 70.4999L65.0167 48.3708L59.3376 42.6916L42.7897 59.2395L34.5647 51.0145L28.9834 56.5957L42.8876 70.4999ZM23.5001 86.1666C21.3459 86.1666 19.5018 85.3996 17.9678 83.8655C16.4338 82.3315 15.6667 80.4874 15.6667 78.3333V15.6666C15.6667 13.5124 16.4338 11.6683 17.9678 10.1343C19.5018 8.60027 21.3459 7.83325 23.5001 7.83325H54.8334L78.3334 31.3333V78.3333C78.3334 80.4874 77.5664 82.3315 76.0324 83.8655C74.4983 85.3996 72.6542 86.1666 70.5001 86.1666H23.5001ZM50.9167 35.2499V15.6666H23.5001V78.3333H70.5001V35.2499H50.9167Z" fill="#E3E3E3"/>
                    </svg>
                </div>
            </div>

            <p class="stats-card-bottom"> Celkem dokončeno </p>
        </section>

        <section class="stats-chart">
            <h3 class="stats-chart-title"> Aktivita za posledních 7 dní </h3>

            <div class="stats-chart-container">
                <canvas ref="canvas"></canvas>
            </div>
        </section>
    </article>
</template>

<style scoped>
.stats-grid {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 25px 105px;
    max-width: 1400px;
    width: 100%;
    margin-top: 30px;
}
.stats-card {
    background-color: var(--background-2);
    border-radius: 15px;
    padding: 25px;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    gap: 10px;
    min-height: 120px;
    box-sizing: border-box;
}
.stats-card2 {
    background-color: var(--background-2);
    border-radius: 15px;
    padding: 25px;
    display: flex;
    flex-direction: column;
    gap: 20px;
    min-height: 120px;
    box-sizing: border-box;
}
.stats-card-bar {
    max-width: 70%;
    width: 100%;
}
.stats-card-title {
    color: var(--white-text);
    font-size: 20px;
    margin: 0;
}
.stats-card-flex {
    display: flex;
    align-items: center;
    margin-top: 10px;
    gap: 20px;
}
.stats-card-value {
    color: var(--white-text);
    font-size: 25px;
}
.stats-card-icon {
    width: 74px;
    height: 74px;
    display: flex;
    justify-content: center;
}
.stats-card-icon2 {
    width: 60px;
    height: 60px;
    display: flex;
    justify-content: center;
}
.stats-card-bottom {
    color: var(--white-text);
    font-size: 14px;
}
.stats-card-progress {
    height: 4px;
    background-color: var(--small-text);
    border-radius: 10px;
    margin-top: 15px;
    overflow: hidden;
}
.progress-fill {
    width: 68%;
    height: 100%;
    background-color: var(--line-color);
}
.stats-chart-container {
    position: relative;
    height: 170px;
    width: 100%;
    margin-top: 25px;
}
.stats-chart {
    background-color: var(--background-2);
    border-radius: 15px;
    padding: 25px;
    box-sizing: border-box;
    width: 100%;
    max-width: none;
    align-self: center;
    grid-column: 1 / -1;
}
.stats-chart-title {
    font-size: 20px;
    color: var(--white-text);
}

@media (max-width: 1100px) {
    .stats-grid {
        gap: 20px 20px;
    }
    .stats-card-title {
        font-size: 16px;
    }
    .stats-card-icon {
        width: 60px;
        height: 60px;
    }
    .stats-card-icon2 {
        width: 50px;
        height: 50px;
    }
}



@media (max-width: 768px) {
    .stats-grid {
        grid-template-columns: repeat(2, minmax(0, 1fr));
        gap: 15px;
        margin-top: 20px;
        max-width: 100%;
        min-width: 0;
    }
    .stats-card,
    .stats-card2 {
        padding: 15px;
        min-width: 0;
        min-height: 150px;
    }
    .stats-chart {
        grid-column: 1 / -1;
        padding: 20px;
        min-width: 0;
    }
    .stats-chart-title {
        font-size: 16px;
    }
}

@media (max-width: 480px) {
    .stats-grid {
        grid-template-columns: 1fr;
        gap: 15px;
    }
    .stats-card,
    .stats-card2 {
        min-height: 140px;
        padding: 20px;
    }
}
</style>