<script setup lang="ts">
import { ChevronRight, Inbox } from 'lucide-vue-next'
import StatusPill from '@/components/StatusPill/StatusPill.vue'
import { formatTime, formatDate, priorityClass, siteName, statusClass } from '@/constants/security'
import type { Incident } from '@/types/security'
defineProps<{ incidents: Incident[]; compact?: boolean }>()
defineEmits<{ open: [incident: Incident] }>()
</script>
<template>
    <div v-if="!incidents.length" class="empty-state"><Inbox :size="32" /><strong>События не найдены</strong><span>Измените параметры отбора или выберите другой период.</span></div>
    <div v-else class="table-wrap">
        <table class="incident-table" :class="{ compact }">
            <thead><tr><th>Время</th><th>Событие</th><th v-if="!compact">Источник</th><th>Приоритет</th><th>Статус</th><th><span class="sr-only">Действия</span></th></tr></thead>
            <tbody><tr v-for="incident in incidents" :key="incident.id">
                <td class="table-time">{{ formatTime(incident.time) }}<small v-if="!compact">{{ formatDate(incident.time) }}</small></td>
                <td><button class="row-title" @click="$emit('open', incident)">{{ incident.title }}</button><small>{{ siteName(incident.site) }}, {{ incident.location }}</small></td>
                <td v-if="!compact">{{ incident.source }}</td>
                <td><StatusPill :label="incident.priority" :tone="priorityClass[incident.priority]" /></td>
                <td><StatusPill :label="incident.status" :tone="statusClass[incident.status]" /></td>
                <td><button class="icon-button row-open" :aria-label="'Открыть '+incident.title" @click="$emit('open', incident)"><ChevronRight :size="18" /></button></td>
            </tr></tbody>
        </table>
    </div>
</template>
