<script setup lang="ts">
import { onClickOutside } from '@vueuse/core'
import { computed, ref, watch } from 'vue'
import { useSecurityStore } from '@/stores/security'
import { sources } from '@/constants/security'
const store = useSecurityStore()
const activeIndex = ref<number | null>(null)
const chart = ref<HTMLElement>()
onClickOutside(chart, () => { activeIndex.value = null })
watch(() => [store.period, store.site], () => { activeIndex.value = null })
const categories = computed(() => store.period === 'today' ? ['08','09','10','11','12','13','14'] : ['16.12','17.12','18.12','19.12','20.12','21.12','22.12'])
const colors = ['#247e76','#5a86b5','#d28a3f','#9daab2']
const series = computed(() => categories.value.map(category => sources.map(source => store.periodIncidents.filter(event => event.source === source && (store.period === 'today' ? event.time.slice(11,13)===category : event.time.slice(8,10)===category.slice(0,2))).length)))
const segments = computed(() => series.value.map(values =>
    values.map((value, index) => ({ value, color: colors[index]!, index })).filter(segment => segment.value > 0),
))
const maxTotal = computed(() => Math.max(4,Math.ceil(Math.max(...series.value.map(items=>items.reduce((a,b)=>a+b,0)))/4)*4))
const ticks = computed(() => Array.from({length:5},(_,i) => maxTotal.value-i*maxTotal.value/4))
</script>
<template>
    <div ref="chart" class="event-chart">
        <div class="chart-legend"><span v-for="(source,index) in sources" :key="source"><i :style="{background: colors[index]}" />{{ source }}</span></div>
        <div class="chart-body" role="group" aria-label="Столбчатая диаграмма событий по источникам">
            <div class="chart-axis"><span v-for="(tick,index) in ticks" :key="tick" :style="{ top: (index / (ticks.length - 1) * 100) + '%' }">{{ tick }}</span></div>
            <div class="chart-grid">
                <div class="chart-lines"><i v-for="n in 5" :key="n" /></div>
                <div class="chart-columns">
                    <div v-for="(category,index) in categories" :key="category" class="chart-category">
                        <button class="chart-bar" type="button" :aria-label="category+': '+series[index]!.map((n,i)=>sources[i]+' '+n).join(', ')" @mouseenter="activeIndex=index" @mouseleave="activeIndex=null" @focus="activeIndex=index" @blur="activeIndex=null" @click="activeIndex=index" @keydown.esc="activeIndex=null">
                            <div v-if="activeIndex===index" class="chart-tooltip"><strong>{{ category }}{{ store.period==='today'?':00':'' }}</strong><div v-for="(n,i) in series[index]" :key="i">{{ sources[i] }} <b>{{ n }}</b></div></div>
                            <i v-for="segment in segments[index]" :key="segment.index" class="chart-segment" :style="{ height: (segment.value / maxTotal * 100) + '%', background: segment.color }" />
                        </button><span>{{ category }}{{ store.period==='today'?':00':'' }}</span>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>
