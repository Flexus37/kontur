<script setup lang="ts">
import { onKeyStroke, useMediaQuery } from '@vueuse/core'
import { computed, ref, watch } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { Shield, LayoutDashboard, BellRing, Building2, ChartNoAxesCombined, Search, CalendarDays, ChevronDown, Menu, X, CircleCheck, PanelLeftClose, ArrowUpRight } from 'lucide-vue-next'
import { Button } from '@/components/ui/button'
import IncidentDrawer from '@/components/IncidentDrawer/IncidentDrawer.vue'
import { useSecurityStore } from '@/stores/security'
import { sites } from '@/constants/security'
const store = useSecurityStore()
const router = useRouter()
const route = useRoute()
const search = ref('')
const mobileNav = ref(false)
const isMobile = useMediaQuery('(max-width: 760px)')
watch(isMobile, () => { mobileNav.value = false })
onKeyStroke('Escape', () => { mobileNav.value = false })
const nav = [{to:'/',label:'Обзор',icon:LayoutDashboard},{to:'/incidents',label:'Происшествия',icon:BellRing},{to:'/objects',label:'Объекты',icon:Building2},{to:'/analytics',label:'Аналитика',icon:ChartNoAxesCombined}]
const activeLabel = computed(() => nav.find(item => item.to===route.path)?.label ?? 'Обзор')
function submitSearch(){router.push({path:'/incidents',query:search.value.trim()?{q:search.value.trim()}:{}});mobileNav.value=false}
</script>
<template>
    <div class="app-shell">
        <aside id="navigation" :inert="isMobile && !mobileNav" class="sidebar" :class="{ 'sidebar-open':mobileNav }">
            <RouterLink class="brand" to="/" @click="mobileNav=false"><span class="brand-icon"><Shield :size="26" :stroke-width="2.1" /></span><span><strong>контур<span>.</span></strong><small>Безопасность кампуса</small></span></RouterLink>
            <div class="sidebar-section">Рабочее пространство</div>
            <nav aria-label="Основная навигация"><RouterLink v-for="item in nav" :key="item.to" :to="item.to" :class="['nav-link', { 'nav-active':route.path===item.to }]" @click="mobileNav=false"><component :is="item.icon" :size="20" :stroke-width="1.8" />{{ item.label }}<span v-if="item.to==='/incidents'" class="nav-count">{{ store.open.length }}</span></RouterLink></nav>
            <div class="sidebar-foot"><div class="sidebar-status"><i/><span><strong>Оперативная смена</strong><small>08:00–20:00<br/>Дежурный пост</small></span></div><div class="user"><span class="avatar">ДП</span><span><strong>Дежурный оператор</strong><small>Служба безопасности</small></span></div></div>
        </aside>
        <div v-if="mobileNav" class="mobile-backdrop" @click="mobileNav=false" />
        <main class="workspace" :inert="isMobile && mobileNav">
            <header class="topbar"><div class="breadcrumb"><button class="icon-button mobile-menu" aria-label="Открыть меню" aria-controls="navigation" :aria-expanded="mobileNav" @click="mobileNav=!mobileNav"><Menu :size="23" /></button><span>Рабочее пространство</span><span class="bread-divider">/</span><strong>{{ activeLabel }}</strong></div><div class="header-actions">
                <form class="global-search" role="search" @submit.prevent="submitSearch"><Search :size="18" /><input v-model="search" aria-label="Поиск происшествий" placeholder="Поиск происшествия..." /><button aria-label="Найти"><ArrowUpRight :size="15" /></button></form>
                <span class="top-date"><CalendarDays :size="16" /> 22 дек. 2026</span><Button variant="outline" size="icon" aria-label="Открыть происшествия" class="top-bell" @click="router.push('/incidents')"><BellRing :size="19" /><i v-if="store.critical.length" /></Button>
            </div></header>
            <div class="content">
                <div class="workspace-filters"><span class="scope-label"><span class="scope-dot"/> Срез данных на 22 дек. 2026, 14:32</span><div class="filter-group"><label class="select-wrap"><Building2 :size="17"/><select v-model="store.site" aria-label="Объект"><option value="all">Все объекты</option><option v-for="site in sites" :key="site.id" :value="site.id">{{ site.name }}</option></select><ChevronDown :size="15" /></label><label class="select-wrap"><CalendarDays :size="17" /><select v-model="store.period" aria-label="Период"><option value="today">Сегодня</option><option value="week">За 7 дней</option></select><ChevronDown :size="15" /></label></div></div>
                <RouterView />
                <footer class="workspace-footer"><span>Контур — служба безопасности кампуса</span><span>Московское время (UTC+3)</span></footer>
            </div>
        </main>
        <IncidentDrawer />
        <Transition><div v-if="store.toast" class="toast" role="status"><CircleCheck :size="21" /> {{ store.toast }} <button class="icon-button" aria-label="Закрыть уведомление" @click="store.toast=''"><X :size="16" /></button></div></Transition>
    </div>
</template>
