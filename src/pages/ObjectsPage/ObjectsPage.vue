<script setup lang="ts">
import { Building2, Cctv, DoorOpen, RadioTower, CircleAlert, ArrowRight } from 'lucide-vue-next'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import StatusPill from '@/components/StatusPill/StatusPill.vue'
import IncidentTable from '@/components/IncidentTable/IncidentTable.vue'
import { useSecurityStore } from '@/stores/security'
import { useRouter } from 'vue-router'
const store=useSecurityStore()
const router=useRouter()
</script>
<template>
    <div class="page-heading"><div><p class="eyebrow">Инфраструктура</p><h1>Объекты кампуса</h1><p>Контроль связи и состояния оборудования по объектам.</p></div><Button v-if="store.site!=='all'" variant="outline" @click="store.site='all'">Все объекты</Button></div>
    <div class="summary-strip"><div><span>Объекты</span><strong>{{ store.activeSites.length }}</strong></div><div><span>Устройства</span><strong>{{ store.devices }}</strong></div><div><span>Вне связи</span><strong class="danger-text">{{ store.offline }}</strong></div><div><span>Диагностика</span><strong>{{ store.degraded }}</strong></div></div>
    <div class="objects-grid"><Card v-for="site in store.activeSites" :key="site.id" class="object-card"><div class="object-head"><span class="object-icon"><Building2 :size="25" /></span><StatusPill :label="site.offline+site.degraded?'Требует внимания':'В норме'" :tone="site.offline+site.degraded?'high':'ok'" icon/></div><h2>{{ site.name }}</h2><p>{{ site.address }}</p><div class="device-health"><div><strong>{{ site.cameras+site.access+site.alarm-site.offline }}</strong><span> / {{ site.cameras+site.access+site.alarm }} на связи</span></div><div class="health-track"><i :style="{width:(site.cameras+site.access+site.alarm-site.offline)/(site.cameras+site.access+site.alarm)*100+'%'}" /></div></div><div class="device-list"><span><Cctv :size="19"/> Видеонаблюдение <b>{{ site.cameras }}</b></span><span><DoorOpen :size="19"/> Контроль доступа <b>{{ site.access }}</b></span><span><RadioTower :size="19"/> Сигнализация <b>{{ site.alarm }}</b></span><span><CircleAlert :size="19"/> Требуют проверки <b>{{ site.offline+site.degraded }}</b></span></div><Button variant="outline" @click="store.site=site.id; router.push('/incidents')">События объекта <ArrowRight :size="17"/></Button></Card></div>
    <Card class="panel"><div class="panel-heading"><div><h2>Открытые события объектов</h2><p>Необработанные происшествия и события в работе</p></div></div><IncidentTable :incidents="store.open" @open="store.openIncident"/></Card>
</template>
