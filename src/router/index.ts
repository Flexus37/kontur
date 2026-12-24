import { createRouter, createWebHashHistory } from 'vue-router'
import OverviewPage from '@/pages/OverviewPage/OverviewPage.vue'
import IncidentsPage from '@/pages/IncidentsPage/IncidentsPage.vue'
import ObjectsPage from '@/pages/ObjectsPage/ObjectsPage.vue'
import AnalyticsPage from '@/pages/AnalyticsPage/AnalyticsPage.vue'

export const router = createRouter({
    history: createWebHashHistory(),
    routes: [
        { path: '/', name: 'overview', component: OverviewPage },
        { path: '/incidents', name: 'incidents', component: IncidentsPage },
        { path: '/objects', name: 'objects', component: ObjectsPage },
        { path: '/analytics', name: 'analytics', component: AnalyticsPage },
    ],
    scrollBehavior: () => ({ top: 0 })
})
