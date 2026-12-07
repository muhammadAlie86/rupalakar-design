<script setup>
import { computed } from 'vue';
import { useRoute } from 'vue-router';
import { portopolioItems } from '../../data/portopolioitems.js';
import { formatRichText } from '../../utils/formatRichText.js';

const route = useRoute();
const articleSlug = computed(() => String(route.params.slug ?? route.params.id ?? ''));

const articleItem = computed(() =>
  portopolioItems.find(
    (item) => item.slug === articleSlug.value || String(item.id) === articleSlug.value
  )
);

const headerLabel = computed(() => {
  if (!articleItem.value) return '';
  const num = String(articleItem.value.number ?? articleItem.value.id).padStart(2, '0');
  const brand =
    articleItem.value.brand ||
    (articleItem.value.volume?.toUpperCase().includes('GUPPY') ? 'GUPPY STATIONERY' : 'VOU');
  return `FIELD NOTE  /  ${num}  /  ${brand}`;
});

const normalizedSections = computed(() => {
  if (!articleItem.value) return [];
  if (Array.isArray(articleItem.value.sections) && articleItem.value.sections.length > 0) {
    return articleItem.value.sections;
  }
  if (Array.isArray(articleItem.value.paragraphs) && articleItem.value.paragraphs.length > 0) {
    return [{ heading: undefined, paragraphs: articleItem.value.paragraphs }];
  }
  return [];
});

useSeoMeta({
  title: () => `${articleItem.value?.title || 'Field Note'} | Rupalakar Field Notes`,
  ogTitle: () => articleItem.value?.title,
  description: () => articleItem.value?.thesis || '',
});
</script>

<template>
  <main v-if="articleItem" class="min-h-screen bg-[#F9EBEA] text-[#1E1E1E]">
    <div class="mx-auto max-w-4xl px-4 py-6 text-left sm:px-6 md:py-10 lg:px-8 lg:py-12">
      <!-- Top Editorial Header (RUPALAKAR / FIELD NOTES) -->
      <div class="mb-4 flex items-center justify-end border-b border-black/10 pb-2 text-[10px] font-medium uppercase tracking-[0.2em] text-[#1E1E1E]/75 sm:text-xs">
        <span>RUPALAKAR</span>
        <span class="mx-2.5 text-[#1E1E1E]/40">/</span>
        <span>FIELD NOTES</span>
      </div>

      <!-- Field Note / XX / BRAND -->
      <p class="mb-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#D34010] sm:text-xs md:text-[13px]">
        {{ headerLabel }}
      </p>

      <!-- Judul Artikel -->
      <h1 class="border-b border-black/20 pb-4 text-[26px] font-semibold leading-[1.15] tracking-[-0.02em] text-[#1E1E1E] sm:text-[34px] md:text-[42px] lg:text-[46px]">
        {{ articleItem.title }}
      </h1>

      <!-- Rubrik -->
      <p class="mt-3 text-[12px] leading-snug text-[#1E1E1E]/75 sm:text-[13px] md:text-[14px]">
        <span class="font-semibold text-[#1E1E1E]">Rubrik:</span>
        {{ articleItem.rubric }}
      </p>

      <!-- Tesis -->
      <div class="mt-4 mb-7 sm:mb-8">
        <p
          class="text-[14px] leading-[1.6] text-[#1E1E1E] sm:text-[15px] md:text-[17px]"
          v-html="`<strong class='font-semibold text-[#1E1E1E]'>Tesis:</strong> ${formatRichText(articleItem.thesis)}`"
        />
      </div>

      <!-- Bagian Subjudul + Paragraf Panjang dengan Bold -->
      <div class="space-y-7 sm:space-y-8">
        <section v-for="(section, sIdx) in normalizedSections" :key="sIdx">
          <h2
            v-if="section.heading"
            class="mb-3 text-[18px] font-semibold leading-[1.3] tracking-[-0.01em] text-[#1E1E1E] sm:text-[20px] md:text-[22px]"
            v-html="formatRichText(section.heading)"
          />

          <div class="space-y-4 sm:space-y-[18px]">
            <p
              v-for="(paragraph, pIdx) in section.paragraphs"
              :key="pIdx"
              class="text-[14px] font-normal leading-[1.7] text-[#1E1E1E]/95 sm:text-[15px] md:text-[16.5px] md:leading-[1.75]"
              v-html="formatRichText(paragraph)"
            />
          </div>
        </section>
      </div>

      <!-- Penutup Editorial: Pertanyaan, Inti Pelajaran & Catatan Kasus -->
      <div class="mt-8 space-y-3 border-t border-black/15 pt-6 sm:mt-10 sm:space-y-3.5 sm:pt-7">
        <p
          v-if="articleItem.question"
          class="text-[13px] leading-[1.6] text-[#1E1E1E]/90 sm:text-[14px] md:text-[15px]"
          v-html="`<strong class='font-semibold text-[#1E1E1E]'>Pertanyaan untuk bisnis Anda:</strong> ${formatRichText(articleItem.question)}`"
        />

        <p
          v-if="articleItem.keyTakeaway"
          class="text-[13px] leading-[1.6] text-[#1E1E1E]/95 sm:text-[14px] md:text-[15px]"
          v-html="`<strong class='font-semibold text-[#1E1E1E]'>Inti pelajaran:</strong> ${formatRichText(articleItem.keyTakeaway)}`"
        />

        <p
          v-if="articleItem.caseNote"
          class="text-[12px] italic leading-[1.6] text-[#1E1E1E]/75 sm:text-[13px] md:text-[14px]"
          v-html="`<strong class='font-semibold not-italic text-[#1E1E1E]/90'>Catatan kasus:</strong> ${formatRichText(articleItem.caseNote.replace(/^Catatan kasus:\s*/i, ''))}`"
        
        />
      </div>

      <!-- Tombol Kembali -->
      <NuxtLink
        to="/portofolio"
        class="mt-9 inline-flex items-center border border-[#D34010] px-6 py-2.5 text-xs font-medium uppercase tracking-widest text-[#D34010] transition-all duration-300 hover:bg-[#D34010] hover:text-white active:scale-95 sm:mt-10 sm:px-8 sm:py-3 sm:text-sm"
      >
        <span class="mr-2">&larr;</span> Back to Portofolio
      </NuxtLink>
    </div>
  </main>

  <div v-else class="flex min-h-screen items-center justify-center bg-[#0F172A] px-4 text-center sm:px-6">
    <div>
      <h1 class="mb-6 text-2xl font-bold italic uppercase tracking-tighter text-red-500 sm:text-3xl">
        Field note not found.
      </h1>
      <NuxtLink
        to="/portofolio"
        class="text-sm font-bold text-white underline decoration-[#D34010] underline-offset-8 sm:text-base"
      >
        Back to portofolio
      </NuxtLink>
    </div>
  </div>
</template>