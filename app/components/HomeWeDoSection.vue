<template>
  <section class="w-full font-raleway bg-[#F9EBEA] py-12 sm:py-16 md:py-24 overflow-x-clip">
    <div class="flex flex-col space-y-12 px-6 lg:px-12">
      <div class="space-y-8" data-aos="fade-up">
        <p class="text-xl md:text-2xl text-black leading-relaxed font-normal text-justify">
          Di era AI, manusia masih punya tempat. Bukan menolak teknologi AI, tapi kami percaya, ada hal-hal yang tidak bisa dibuat mesin; intuisi, rasa, kritis dalam pemikiran, dan kejujuran berpikir
        </p>

        <p class="text-xl md:text-2xl text-black leading-relaxed font-normal text-justify" data-aos="fade-up">
          Rupalakar adalah bukti bahwa kreativitas manusia akan terus pantas berdiri di dunia yang serba otomatis di tengah dunia kreatif yang makin cepat dan penuh automasi, Rupalakar hadir untuk mengembalikan makna, bahwa kami percaya manusia masih punya tempat dalam merasakan dan memaknai sesuatu.
        </p>
      </div>
    </div>

    <!-- 3. Tim -->
    <div ref="teamSectionEl" class="container mx-auto px-4 sm:px-6 lg:px-12 mt-12 sm:mt-16 md:mt-24">
      <div class="space-y-10 md:space-y-14">
        <div v-for="(row, rowIndex) in memberRows" :key="rowIndex" class="space-y-8 md:space-y-10">
          <!-- Grid foto per baris -->
          <div
            :ref="(el) => setRowGridRef(el, rowIndex)"
            class="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 items-start"
            data-aos="fade-up"
            :data-aos-delay="rowIndex * 100"
          >
            <button
              v-for="m in row"
              :key="m.id"
              type="button"
              class="group text-left focus:outline-none cursor-pointer"
              :aria-expanded="selectedId === m.id"
              @click="toggle(m.id)"
            >
              <div class="relative aspect-[3/4] overflow-hidden bg-black/10">
                <img
                  v-if="m.photo"
                  :src="m.photo"
                  :alt="m.name"
                  class="w-full h-full object-cover transition duration-500 ease-out group-hover:scale-105"
                  :class="selectedId && selectedId !== m.id ? 'opacity-50' : 'opacity-100'"
                />
                <div
                  v-else
                  class="w-full h-full flex items-center justify-center text-4xl font-extrabold text-[#D34010]/70"
                >
                  {{ m.initials || getInitials(m.name) }}
                </div>

                <!-- Indikator '+' saat hover -->
                <span
                  aria-hidden="true"
                  class="pointer-events-none absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                >
                  <span class="relative block w-7 h-7">
                    <span class="absolute left-1/2 top-0 h-full w-[2px] -translate-x-1/2 bg-[#D34010]" />
                    <span class="absolute top-1/2 left-0 h-[2px] w-full -translate-y-1/2 bg-[#D34010]" />
                  </span>
                </span>
              </div>

              <h3 class="mt-3 text-lg md:text-xl lg:text-2xl font-extrabold text-black leading-snug transition-colors duration-300 group-hover:text-[#D34010]">
                {{ m.name }}
              </h3>
              <p class="mt-1 text-base md:text-lg lg:text-xl text-black/70 leading-snug">
                {{ m.role }}
              </p>
            </button>
          </div>

          <!-- Detail muncul tepat di bawah baris anggota yang aktif -->
          <Transition name="team-detail" mode="out-in">
            <div
              v-if="selected && selectedRowIndex === rowIndex"
              :key="selected.id"
              ref="detailEl"
              class="border-y-2 border-[#D34010] py-8 md:py-12"
            >
              <div class="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-10 items-start">
                <!-- Foto -->
                <div class="md:col-span-3">
                  <img
                    v-if="selected.photo"
                    :src="selected.photo"
                    :alt="selected.name"
                    class="w-40 md:w-full aspect-[3/4] object-cover"
                  />
                  <div
                    v-else
                    class="w-40 md:w-full aspect-[3/4] bg-black/10 flex items-center justify-center text-5xl font-extrabold text-[#D34010]/70"
                  >
                    {{ selected.initials || getInitials(selected.name) }}
                  </div>
                </div>

                <!-- Nama, Role & Tombol X -->
                <div class="md:col-span-4">
                  <div class="flex items-start justify-between gap-4">
                  <div>
                    <h3 class="text-2xl md:text-3xl lg:text-4xl font-extrabold text-black leading-tight">
                      {{ selected.name }}
                    </h3>
                    <p class="mt-1.5 text-lg md:text-xl lg:text-2xl text-[#D34010] font-bold leading-snug">
                      {{ selected.role }}
                    </p>
                  </div>

                    <!-- Tombol X tampil di mobile di sini -->
                    <button
                      type="button"
                      class="md:hidden shrink-0 p-2 cursor-pointer transition-transform duration-300 hover:rotate-90"
                      aria-label="Tutup detail"
                      @click="closeDetail"
                    >
                      <svg width="28" height="28" viewBox="0 0 32 32" fill="none" stroke="#D34010" stroke-width="2">
                        <path d="M3 3 L29 29 M29 3 L3 29" />
                      </svg>
                    </button>
                  </div>
                </div>

                <!-- Bio + Tombol X di desktop -->
                <div class="md:col-span-5 flex items-start justify-between gap-4">
                  <div class="space-y-4">
                    <p
                      v-for="(p, i) in selected.bio"
                      :key="i"
                      class="text-base md:text-lg lg:text-xl text-black/90 leading-relaxed text-left md:text-justify hyphens-auto"
                      lang="id"
                    >
                      {{ p }}
                    </p>
                  </div>

                  <button
                    type="button"
                    class="hidden md:inline-flex shrink-0 p-2 cursor-pointer transition-transform duration-300 hover:rotate-90"
                    aria-label="Tutup detail"
                    @click="closeDetail"
                  >
                    <svg width="32" height="32" viewBox="0 0 32 32" fill="none" stroke="#D34010" stroke-width="2">
                      <path d="M3 3 L29 29 M29 3 L3 29" />
                    </svg>
                  </button>
                </div>
              </div>
            </div>
          </Transition>
        </div>
      </div>
    </div>

    <!-- 4. HOW WE DO -->
    <div class="container mx-auto px-4 sm:px-6 lg:px-12 mt-12 sm:mt-16 md:mt-24">


      <div class="mt-16 md:mt-24">
        <h1
          class="text-4xl md:text-5xl xl:text-7xl font-extrabold leading-[1.1] text-black"
          data-aos="fade-up"
        >
          <span class="text-[#D34010] font-black">HOW</span> WE DO
        </h1>

       
        <div class="mt-10 md:mt-16 flex justify-center" data-aos="fade-up" data-aos-delay="100">
          <img
            src="/ic_diag.png"
            alt="Diagram"
            class="w-full max-w-4xl h-auto object-contain"
          />
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref, computed, nextTick, onMounted, onBeforeUnmount } from 'vue'
import { teams } from '~/data/teams'

const members = teams
const NAVBAR_OFFSET = 96

const selectedId = ref(null)
const detailEl = ref(null)
const teamSectionEl = ref(null)
const cols = ref(4)

let mediaQuery = null
const rowGridEls = ref([])

function setRowGridRef(el, index) {
  if (el) {
    rowGridEls.value[index] = el
  }
}

function refreshAos() {
  if (typeof window !== 'undefined' && window.AOS) {
    window.AOS.refresh()
  }
}

function updateCols() {
  if (typeof window === 'undefined') return
  cols.value = window.matchMedia('(min-width: 1024px)').matches ? 4 : 2
  nextTick(refreshAos)
}

onMounted(() => {
  updateCols()
  mediaQuery = window.matchMedia('(min-width: 1024px)')
  mediaQuery.addEventListener('change', updateCols)
  nextTick(refreshAos)
})

onBeforeUnmount(() => {
  mediaQuery?.removeEventListener('change', updateCols)
})

const memberRows = computed(() => {
  const rows = []
  for (let i = 0; i < members.length; i += cols.value) {
    rows.push(members.slice(i, i + cols.value))
  }
  return rows
})

const selected = computed(() => members.find((m) => m.id === selectedId.value) || null)

const selectedRowIndex = computed(() => {
  if (!selectedId.value) return -1
  const idx = members.findIndex((m) => m.id === selectedId.value)
  return idx === -1 ? -1 : Math.floor(idx / cols.value)
})

function getInitials(name = '') {
  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() || '')
    .join('')
}

function resolveElement(target) {
  const raw = Array.isArray(target) ? target[0] : target
  if (!raw) return null
  const el = raw.$el ?? raw
  return typeof el?.getBoundingClientRect === 'function' ? el : null
}

function scrollToElement(target, offset = NAVBAR_OFFSET) {
  if (typeof window === 'undefined') return
  const el = resolveElement(target)
  if (!el) return

  const y = el.getBoundingClientRect().top + window.scrollY - offset
  window.scrollTo({
    top: Math.max(0, y),
    behavior: 'smooth',
  })
}

async function closeDetail() {
  const targetRowIndex = selectedRowIndex.value
  selectedId.value = null
  await nextTick()
  requestAnimationFrame(() => {
    const targetGrid = targetRowIndex >= 0 ? rowGridEls.value[targetRowIndex] : null
    scrollToElement(targetGrid || teamSectionEl.value, NAVBAR_OFFSET)
  })
}

async function toggle(id) {
  if (selectedId.value === id) {
    await closeDetail()
    return
  }

  selectedId.value = id
  await nextTick()
  requestAnimationFrame(() => {
    scrollToElement(detailEl.value, NAVBAR_OFFSET)
  })
}
</script>

<style scoped>
.team-detail-enter-active {
  transition:
    opacity 0.45s cubic-bezier(0.22, 1, 0.36, 1),
    transform 0.45s cubic-bezier(0.22, 1, 0.36, 1);
}

.team-detail-leave-active {
  transition:
    opacity 0.3s cubic-bezier(0.22, 1, 0.36, 1),
    transform 0.3s cubic-bezier(0.22, 1, 0.36, 1);
}

.team-detail-enter-from {
  opacity: 0;
  transform: translateY(18px);
}

.team-detail-leave-to {
  opacity: 0;
  transform: translateY(-12px);
}

img {
  -webkit-backface-visibility: hidden;
  backface-visibility: hidden;
}

:deep(.team-detail) {
  will-change: height, opacity, transform;
}

@media (prefers-reduced-motion: reduce) {
  img {
    transition-duration: 0.01ms !important;
  }
}
</style>