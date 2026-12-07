<template>
  <section class="mx-auto max-w-6xl px-4 sm:px-6 mb-10">
    <div class="mx-auto max-w-[95%] sm:max-w-[90%] lg:max-w-full">
      <div class="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
        <div
          v-for="(item, index) in portopolioItems"
          :key="item.id ?? index"
          class="bg-[#F9EBEA] selection:bg-[#D34010] border border-black flex flex-col group transition-all duration-300 hover:shadow-2xl"
        >
          <div class="p-6 sm:p-8 flex flex-col flex-grow">
            <p class="text-[11px] font-semibold uppercase tracking-widest text-[#D34010] mb-2">
              Field Note / {{ item.number }} · {{ item.brand }}
            </p>

            <h3 class="text-xl sm:text-2xl font-bold leading-tight mb-4">
              <span class="text-[#D34010]">{{ item.title }}</span>
            </h3>

            <p class="text-black text-sm leading-relaxed mb-8 flex-grow line-clamp-3">
              {{ item.thesis }}
            </p>

            <div class="flex items-center justify-between gap-3 mt-auto">
              <UButton
                to="/contact"
                size="lg"
                class="bg-[#D34010] hover:bg-[#b0350d] text-white px-5 sm:px-6 py-3 rounded-none font-normal transition-transform active:scale-95"
              >
                Mulai Percakapan
              </UButton>

              <ULink
                :to="`/portofolio/${item.slug || item.id}`"
                class="text-[#D34010] font-medium text-sm uppercase underline decoration-2 underline-offset-4 hover:text-black transition-colors"
              >
                Read More
              </ULink>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { portopolioItems } from '~/data/portopolioitems';
</script>