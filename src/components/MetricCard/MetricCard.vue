<script setup lang="ts">
import { Card } from '@/components/ui/card'
import type { Component } from 'vue'
defineProps<{ label: string; value: string | number; detail: string; icon: Component; tone?: string }>()
</script>
<template>
    <Card class="metric-card" :class="tone ? 'metric-' + tone : ''">
        <div class="metric-top"><span>{{ label }}</span><div class="metric-icon"><component :is="icon" :size="20" :stroke-width="1.8" /></div></div>
        <div class="metric-value">{{ value }}</div>
        <div class="metric-detail">{{ detail }}</div>
    </Card>
</template>
