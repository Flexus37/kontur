<script setup lang="ts">
import { Building2, CircleCheck, CircleAlert, ChevronRight } from 'lucide-vue-next'
import { useSecurityStore } from '@/stores/security'
import { useRouter } from 'vue-router'
const store=useSecurityStore()
const router=useRouter()
</script>
<template>
    <div class="site-overview">
        <button v-for="site in store.activeSites" :key="site.id" class="site-row" @click="store.site=site.id; router.push('/objects')">
            <span class="site-icon"><Building2 :size="21" /></span>
            <div class="site-row-text"><strong>{{ site.name }}</strong><small>{{ site.cameras+site.access+site.alarm-site.offline }} из {{ site.cameras+site.access+site.alarm }} устройств на связи</small></div>
            <span :class="site.offline+site.degraded?'site-attention':'site-ok'"><CircleAlert v-if="site.offline+site.degraded" :size="17" /><CircleCheck v-else :size="17" /></span><ChevronRight :size="16" class="muted" />
        </button>
    </div>
</template>
