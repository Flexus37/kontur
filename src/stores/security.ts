import { defineStore } from 'pinia'
import { computed, ref } from 'vue'
import { initialIncidents, sites } from '@/constants/security'
import type { Incident, IncidentStatus, Period, SiteId } from '@/types/security'

const storageKey = 'kontur-incidents-v1'
const observationTime = '2026-12-22T14:32:00'

function actionTime(incident: Incident): string {
    const latest = incident.history.at(-1)?.time ?? incident.time
    const timestamp = Math.max(Date.now(), Date.parse(observationTime + '+03:00'), Date.parse(latest + '+03:00') + 1000)
    return new Intl.DateTimeFormat('sv-SE', {
        timeZone: 'Europe/Moscow',
        year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', second: '2-digit',
        hourCycle: 'h23',
    }).format(new Date(timestamp)).replace(' ', 'T')
}
function readIncidents(): Incident[] {
    try {
        const data = localStorage.getItem(storageKey)
        if (data) {
            const saved = JSON.parse(data)
            if (Array.isArray(saved) && saved.every(item => item && typeof item.id === 'string' && Array.isArray(item.history))) {
                return saved.map((item: Incident) => ({ ...item, location: item.location.replace(/\s*[·•∙⋅]\s*/g, ', ') }))
            }
        }
    } catch { /* browser storage may be unavailable */ }
    return structuredClone(initialIncidents)
}

export const useSecurityStore = defineStore('security', () => {
    const incidents = ref<Incident[]>(readIncidents())
    const site = ref<SiteId | 'all'>('all')
    const period = ref<Period>('today')
    const selected = ref<Incident | null>(null)
    const toast = ref('')
    let toastTimer: ReturnType<typeof setTimeout> | undefined
    const activeSites = computed(() => sites.filter(item => site.value === 'all' || site.value === item.id))
    const periodIncidents = computed(() => incidents.value.filter(item => (site.value === 'all' || site.value === item.site) && (period.value === 'week' || item.time.startsWith('2026-12-22'))).sort((a,b) => b.time.localeCompare(a.time)))
    const critical = computed(() => periodIncidents.value.filter(item => item.priority === 'Критический' && item.status !== 'Закрыт'))
    const open = computed(() => periodIncidents.value.filter(item => item.status !== 'Закрыт'))
    const devices = computed(() => activeSites.value.reduce((sum,item) => sum + item.cameras + item.access + item.alarm,0))
    const offline = computed(() => activeSites.value.reduce((sum,item) => sum + item.offline,0))
    const degraded = computed(() => activeSites.value.reduce((sum,item) => sum + item.degraded,0))
    const entries = computed(() => activeSites.value.reduce((sum,item) => sum + (period.value === 'today' ? item.entries : item.weekEntries),0))
    function notify(message: string) {
        toast.value = message
        clearTimeout(toastTimer)
        toastTimer = setTimeout(() => { toast.value = '' }, 3500)
    }
    function openIncident(incident: Incident) { selected.value = incident }
    function updateIncident(status: IncidentStatus, note: string) {
        const incident = selected.value
        if (!incident) return
        incident.status = status
        incident.note = note.trim()
        incident.history.push({time: actionTime(incident), label: status === 'Закрыт' ? 'Закрыто оператором' : 'Принято в работу'})
        try { localStorage.setItem(storageKey,JSON.stringify(incidents.value)) } catch { /* current session still retains changes */ }
        notify(status === 'Закрыт' ? 'Происшествие закрыто' : 'Происшествие принято в работу')
    }
    function saveNote(note: string) {
        if (!selected.value) return
        selected.value.note = note.trim()
        try { localStorage.setItem(storageKey,JSON.stringify(incidents.value)) } catch { /* current session still retains changes */ }
        notify('Комментарий сохранён')
    }
    return { incidents, site, period, selected, toast, activeSites, periodIncidents, critical, open, devices, offline, degraded, entries, notify, openIncident, updateIncident, saveNote }
})
