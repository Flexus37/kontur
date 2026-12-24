<script setup lang="ts">
import { computed, nextTick, ref, watch } from 'vue'
import { X, Clock3, MapPin, Layers, Check, ShieldCheck } from 'lucide-vue-next'
import { Button } from '@/components/ui/button'
import StatusPill from '@/components/StatusPill/StatusPill.vue'
import { useSecurityStore } from '@/stores/security'
import { formatDate, formatTime, priorityClass, statusClass, siteName } from '@/constants/security'
const store=useSecurityStore()
const incident=computed(()=>store.selected)
const dialog=ref<HTMLDialogElement>()
const note=ref('')
watch(incident,async value=>{
    if(value){note.value=value.note;await nextTick(); dialog.value?.showModal()}
    else dialog.value?.close()
})
function close(){store.selected=null}
function handleCancel(event: Event){event.preventDefault();close()}
</script>
<template>
    <dialog ref="dialog" class="incident-dialog" @cancel="handleCancel" @click.self="close">
        <div v-if="incident" class="drawer-panel">
            <div class="drawer-heading"><div><p class="eyebrow">{{ incident.id }}</p><h2>Карточка происшествия</h2></div><button class="icon-button" aria-label="Закрыть карточку" @click="close"><X :size="22" /></button></div>
            <div class="drawer-main"><div class="drawer-badges"><StatusPill :label="incident.priority" :tone="priorityClass[incident.priority]" icon /><StatusPill :label="incident.status" :tone="statusClass[incident.status]" icon /></div>
                <h3>{{ incident.title }}</h3><div class="drawer-fields"><div><Clock3 :size="18" /><span><small>Дата и время</small><strong>{{ formatDate(incident.time) }}, {{ formatTime(incident.time) }}</strong></span></div><div><MapPin :size="18" /><span><small>Расположение</small><strong>{{ siteName(incident.site) }}, {{ incident.location }}</strong></span></div><div><Layers :size="18" /><span><small>Источник</small><strong>{{ incident.source }}</strong></span></div></div>
                <section><h4>Описание</h4><p>{{ incident.description }}</p></section>
                <section><h4>История действий</h4><ol class="timeline"><li v-for="(item,index) in incident.history" :key="index"><i/><span><strong>{{ item.label }}</strong><small>{{ formatDate(item.time) }}, {{ formatTime(item.time) }}</small></span></li></ol></section>
                <section><label class="field-label" for="comment">Комментарий оператора</label><textarea id="comment" v-model="note" rows="3" placeholder="Уточните результат проверки..." /><Button variant="outline" size="sm" :disabled="note.trim()===incident.note" @click="store.saveNote(note)">Сохранить комментарий</Button></section>
            </div>
            <div class="drawer-footer"><Button v-if="incident.status==='Новый'" class="action-grow" @click="store.updateIncident('В работе',note)"><Check :size="17" /> Принять в работу</Button><Button v-else-if="incident.status==='В работе'" class="action-grow" @click="store.updateIncident('Закрыт',note)"><ShieldCheck :size="17" /> Закрыть происшествие</Button><Button variant="outline" @click="close">Закрыть карточку</Button></div>
        </div>
    </dialog>
</template>
