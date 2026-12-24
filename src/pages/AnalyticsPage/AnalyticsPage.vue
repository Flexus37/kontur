<script setup lang="ts">
import { computed } from 'vue'
import { Download, ChartNoAxesCombined, CircleCheck, Clock3, BellRing } from 'lucide-vue-next'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import EventChart from '@/components/EventChart/EventChart.vue'
import MetricCard from '@/components/MetricCard/MetricCard.vue'
import { sources, formatNumber } from '@/constants/security'
import { useSecurityStore } from '@/stores/security'
import { exportCsv } from '@/utils/exportCsv'
const store=useSecurityStore()
const sourceRows=computed(()=>sources.map(source=>({source,total:store.periodIncidents.filter(e=>e.source===source).length,closed:store.periodIncidents.filter(e=>e.source===source&&e.status==='Закрыт').length})))
const closed=computed(()=>store.periodIncidents.filter(e=>e.status==='Закрыт').length)
function exportReport(){exportCsv('Сводка безопасности.csv',['Источник','События','Закрытые'],sourceRows.value.map(e=>[e.source,e.total,e.closed]));store.notify('Сводка выгружена')}
</script>
<template>
    <div class="page-heading"><div><p class="eyebrow">Анализ обстановки</p><h1>Аналитика</h1><p>Динамика, структура происшествий и результаты обработки.</p></div><Button variant="outline" @click="exportReport"><Download :size="18"/> Экспорт сводки</Button></div>
    <div class="metrics-grid"><MetricCard label="События за период" :value="store.periodIncidents.length" detail="Все источники" :icon="ChartNoAxesCombined"/><MetricCard label="Закрыто" :value="closed" detail="Проверка завершена" :icon="CircleCheck" tone="positive"/><MetricCard label="Открыто" :value="store.open.length" detail="Новые и в работе" :icon="Clock3" tone="attention"/><MetricCard label="Успешные проходы" :value="formatNumber(store.entries)" detail="Система контроля доступа" :icon="BellRing"/></div>
    <div class="analytics-grid"><Card class="panel"><div class="panel-heading"><div><h2>Динамика событий</h2><p>Количество по источникам</p></div></div><EventChart/></Card><Card class="panel"><div class="panel-heading"><div><h2>Структура источников</h2><p>Распределение за выбранный период</p></div></div><div class="source-bars"><div v-for="row in sourceRows" :key="row.source"><div><span>{{ row.source }}</span><strong>{{ row.total }}</strong></div><div class="source-track"><i :style="{width:(row.total/Math.max(1,...sourceRows.map(i=>i.total))*100)+'%'}"/></div></div></div></Card></div>
    <Card class="panel"><div class="panel-heading"><div><h2>Обработка по источникам</h2><p>Количество и доля закрытых событий</p></div></div><div class="table-wrap"><table class="incident-table"><thead><tr><th>Источник</th><th>Всего</th><th>Закрыто</th><th>Открыто</th><th>Доля закрытых</th></tr></thead><tbody><tr v-for="row in sourceRows" :key="row.source"><td><strong>{{ row.source }}</strong></td><td>{{ row.total }}</td><td>{{ row.closed }}</td><td>{{ row.total-row.closed }}</td><td>{{ row.total ? Math.round(row.closed/row.total*100) : 0 }} %</td></tr></tbody></table></div></Card>
</template>
