<script setup lang="ts">
import { Badge } from '@/components/ui/badge'
import { CircleAlert, CircleCheck, Clock3, CircleDot } from 'lucide-vue-next'
defineProps<{ label: string; tone: string; icon?: boolean }>()
</script>
<template>
    <Badge variant="outline" class="status-pill" :class="'tone-' + tone">
        <template v-if="icon">
            <CircleAlert v-if="tone === 'critical' || tone === 'high'" :size="13" />
            <CircleCheck v-else-if="tone === 'closed' || tone === 'ok'" :size="13" />
            <Clock3 v-else-if="tone === 'working'" :size="13" />
            <CircleDot v-else :size="13" />
        </template>
        <span>{{ label }}</span>
    </Badge>
</template>
