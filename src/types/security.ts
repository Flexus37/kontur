export type SiteId = 'main' | 'academic' | 'residence'
export type Source = 'СКУД' | 'Видеонаблюдение' | 'ОПС' | 'Журнал'
export type Priority = 'Критический' | 'Высокий' | 'Средний'
export type IncidentStatus = 'Новый' | 'В работе' | 'Закрыт'
export type Period = 'today' | 'week'
export interface Incident {
    id: string
    title: string
    source: Source
    site: SiteId
    location: string
    priority: Priority
    status: IncidentStatus
    time: string
    description: string
    note: string
    history: { time: string; label: string }[]
}
export interface SecuritySite {
    id: SiteId
    name: string
    address: string
    cameras: number
    access: number
    alarm: number
    offline: number
    degraded: number
    entries: number
    weekEntries: number
}
