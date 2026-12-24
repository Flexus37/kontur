<script setup lang="ts">
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import { AlertTriangle, BellRing, UsersRound, Cctv, ArrowRight, CircleCheck, ArrowUpRight, Clock3 } from 'lucide-vue-next'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import MetricCard from '@/components/MetricCard/MetricCard.vue'
import EventChart from '@/components/EventChart/EventChart.vue'
import IncidentTable from '@/components/IncidentTable/IncidentTable.vue'
import SiteOverview from '@/components/SiteOverview/SiteOverview.vue'
import StatusPill from '@/components/StatusPill/StatusPill.vue'
import { useSecurityStore } from '@/stores/security'
import { formatNumber, formatTime, priorityClass, siteName } from '@/constants/security'
const store=useSecurityStore()
const router=useRouter()
const queue=computed(()=>[...store.open].sort((a,b)=>({Критический:0,Высокий:1,Средний:2}[a.priority]-{Критический:0,Высокий:1,Средний:2}[b.priority])||b.time.localeCompare(a.time)).slice(0,3))
</script>
<template>
    <div class="page-heading"><div><p class="eyebrow">Дежурный пост</p><h1>Оперативная обстановка</h1><p>События, доступ и состояние систем безопасности кампуса.</p></div><Button variant="outline" @click="router.push('/incidents')">Журнал событий <ArrowUpRight :size="17" /></Button></div>
    <div v-if="store.critical.length" class="alert-banner"><span class="banner-icon"><AlertTriangle :size="23" /></span><div><strong>Требуется немедленная реакция</strong><span>{{ store.critical[0]?.title }}, {{ siteName(store.critical[0]!.site) }}, {{ store.critical[0]?.location }}</span></div><Button class="critical-action" @click="store.openIncident(store.critical[0]!)">Открыть тревогу <ArrowRight :size="17"/></Button></div>
    <div v-else class="alert-banner calm"><span class="banner-icon"><CircleCheck :size="23" /></span><div><strong>Критических тревог нет</strong><span>Продолжайте наблюдение за состоянием объектов.</span></div></div>
    <div class="metrics-grid">
        <MetricCard label="Критические тревоги" :value="store.critical.length" detail="Требуют немедленной реакции" :icon="AlertTriangle" tone="critical" />
        <MetricCard label="Открытые происшествия" :value="store.open.length" :detail="store.open.filter(x=>x.status==='Новый').length + ' новых, '+store.open.filter(x=>x.status==='В работе').length+' в работе'" :icon="BellRing" tone="attention" />
        <MetricCard label="Успешные проходы" :value="formatNumber(store.entries)" :detail="store.period==='today'?'С начала суток':'За последние 7 дней'" :icon="UsersRound" />
        <MetricCard label="Устройства на связи" :value="((store.devices-store.offline)/store.devices*100).toFixed(1).replace('.',',')+' %'" :detail="(store.devices-store.offline)+' из '+store.devices+', '+store.offline+' вне связи'" :icon="Cctv" tone="positive" />
    </div>
    <div class="overview-grid">
        <Card class="panel chart-panel"><div class="panel-heading"><div><h2>Поток событий</h2><p>{{ store.period==='today'?'Сегодня, 08:00–14:32':'16–22 декабря' }}, по источникам</p></div><span class="panel-total"><strong>{{ store.periodIncidents.length }}</strong> событий</span></div><EventChart /></Card>
        <Card class="panel attention-panel"><div class="panel-heading"><div><h2>Требуют внимания</h2><p>По приоритету и времени</p></div><span class="queue-number">{{ store.open.length }}</span></div>
            <div v-if="queue.length" class="queue-list"><button v-for="item in queue" :key="item.id" class="queue-item" @click="store.openIncident(item)"><span :class="['queue-indicator',priorityClass[item.priority]]"/><div><StatusPill :label="item.priority" :tone="priorityClass[item.priority]" /><strong>{{ item.title }}</strong><small>{{ siteName(item.site) }}, {{ item.location }}</small></div><span class="queue-time">{{ formatTime(item.time) }}</span></button></div>
            <div v-else class="empty-state"><CircleCheck :size="28"/><strong>Нет открытых происшествий</strong></div>
            <button class="text-link" @click="router.push({path:'/incidents',query:{status:'open'}})">Все открытые события <ArrowRight :size="16"/></button>
        </Card>
        <Card class="panel table-panel"><div class="panel-heading"><div><h2>Последние события</h2><p>Журнал зарегистрированных происшествий</p></div><button class="text-link" @click="router.push('/incidents')">В журнал <ArrowRight :size="16"/></button></div><IncidentTable :incidents="store.periodIncidents.slice(0,4)" compact @open="store.openIncident" /></Card>
        <Card class="panel sites-panel"><div class="panel-heading"><div><h2>Состояние объектов</h2><p>{{ store.activeSites.length }} {{ store.activeSites.length===1?'объект':'объекта' }} под наблюдением</p></div><span class="muted"><Clock3 :size="19" /></span></div><SiteOverview/><button class="text-link" @click="router.push('/objects')">Все объекты <ArrowRight :size="16"/></button></Card>
    </div>
</template>
