<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import { Search, Filter, RotateCcw, Download, ChevronDown } from 'lucide-vue-next'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import IncidentTable from '@/components/IncidentTable/IncidentTable.vue'
import { priorities,statuses,sources,siteName,formatDate,formatTime } from '@/constants/security'
import { useSecurityStore } from '@/stores/security'
import { exportCsv } from '@/utils/exportCsv'
const store=useSecurityStore()
const route=useRoute()
const query=ref('')
const priority=ref('')
const source=ref('')
const status=ref('')
watch(()=>route.query,q=>{query.value=String(q.q??'');status.value=String(q.status??'')},{immediate:true})
const filtered=computed(()=>store.periodIncidents.filter(item=>(!priority.value||item.priority===priority.value)&&(!source.value||item.source===source.value)&&(!status.value|| (status.value==='open'?item.status!=='Закрыт':item.status===status.value))&&(!query.value||[item.id,item.title,item.location,siteName(item.site)].join(' ').toLowerCase().includes(query.value.toLowerCase().trim()))))
function reset(){query.value='';priority.value='';source.value='';status.value=''}
function download(){exportCsv('Происшествия.csv',['Номер','Дата','Время','Событие','Объект','Зона','Источник','Приоритет','Статус'],filtered.value.map(i=>[i.id,formatDate(i.time),formatTime(i.time),i.title,siteName(i.site),i.location,i.source,i.priority,i.status]));store.notify('Журнал выгружен')}
</script>
<template>
    <div class="page-heading"><div><p class="eyebrow">Реагирование</p><h1>Происшествия</h1><p>Регистрация, проверка и обработка событий безопасности.</p></div><Button variant="outline" @click="download"><Download :size="18"/> Экспорт CSV</Button></div>
    <div class="summary-strip"><div><span>Всего за период</span><strong>{{ store.periodIncidents.length }}</strong></div><div><span>Новые</span><strong>{{ store.periodIncidents.filter(i=>i.status==='Новый').length }}</strong></div><div><span>В работе</span><strong>{{ store.periodIncidents.filter(i=>i.status==='В работе').length }}</strong></div><div><span>Закрытые</span><strong>{{ store.periodIncidents.filter(i=>i.status==='Закрыт').length }}</strong></div></div>
    <Card class="panel full-table"><div class="panel-heading"><div><h2>Журнал происшествий</h2><p>{{ filtered.length }} из {{ store.periodIncidents.length }} событий</p></div><span class="filter-heading"><Filter :size="17"/> Фильтры</span></div>
        <div class="table-filters"><label class="search-input"><Search :size="18"/><Input v-model="query" placeholder="Событие, номер или объект" aria-label="Поиск в журнале" /></label><label class="select-wrap"><select v-model="priority" aria-label="Приоритет"><option value="">Все приоритеты</option><option v-for="p in priorities" :key="p">{{ p }}</option></select><ChevronDown :size="15"/></label><label class="select-wrap"><select v-model="source" aria-label="Источник"><option value="">Все источники</option><option v-for="p in sources" :key="p">{{ p }}</option></select><ChevronDown :size="15"/></label><label class="select-wrap"><select v-model="status" aria-label="Статус"><option value="">Все статусы</option><option value="open">Открытые</option><option v-for="p in statuses" :key="p">{{ p }}</option></select><ChevronDown :size="15"/></label><Button variant="ghost" @click="reset"><RotateCcw :size="17"/> Сбросить</Button></div>
        <IncidentTable :incidents="filtered" @open="store.openIncident" /><div class="table-footer">Показано {{ filtered.length }} событий</div>
    </Card>
</template>
