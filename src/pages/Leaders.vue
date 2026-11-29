<!--
  Leaders.vue — /leaders: every student leadership body, grouped by kind,
  each row linking out to its Instagram. `sections` is local (this is the
  only page that needs it — see src/data/README.md for when something
  graduates to src/data).
-->
<script setup>
import { useRevealOnScroll } from '../composables/useRevealOnScroll'

const sections = [
  {
    title: 'Councils',
    groups: [
      { name: "Students' Council", note: '53rd Council', handle: '@hcunite', href: 'https://www.instagram.com/hcunite/' },
      { name: 'CCA Council', note: 'CCAs', handle: '@hcccas', href: 'https://www.instagram.com/hcccas/' },
    ],
  },
  {
    title: 'Faculty Committees',
    groups: [
      { name: 'Apollo Faculty', note: 'Apollo: God of the Sun', handle: '@apollofaculty', href: 'https://www.instagram.com/apollofaculty/' },
      { name: 'Ares Faculty', note: 'Ares: God of War', handle: '@aresfaculty', href: 'https://www.instagram.com/aresfaculty/' },
      { name: 'Artemis Faculty', note: 'Artemis: Goddess of the Hunt', handle: '@artemisfaculty', href: 'https://www.instagram.com/artemisfaculty/' },
      { name: 'Athena Faculty', note: 'Athena: Goddess of Wisdom', handle: '@athenafaculty', href: 'https://www.instagram.com/athenafaculty/' },
    ],
  },
  {
    title: 'Extended Councils',
    groups: [
      { name: 'Green Council', note: 'Environment', handle: '@hc_greencouncil', href: 'https://www.instagram.com/hc_greencouncil/' },
      { name: 'Values-In-Action Council', note: 'Values-In-Action', handle: '@viacouncil', href: 'https://www.instagram.com/viacouncil/' },
      { name: "Students' National Education Council", note: 'National Education', handle: '@hcisnec', href: 'https://www.instagram.com/hcisnec/' },
    ],
  },
]

const { setEl } = useRevealOnScroll()
</script>

<template>
  <section class="split mb-(--space)">
    <h2>Student Leaders</h2>
    <p class="split-text">
      Besides the Students' Council, students lead through the CCA Council, the four Faculty
      Committees and the Extended Councils. Follow them on Instagram to keep up with what they're doing.
    </p>
  </section>

  <section
    v-for="(section, i) in sections"
    :key="section.title"
    :ref="setEl(i)"
    class="reveal grid sm:grid-cols-[minmax(0,1fr)_minmax(0,3fr)] gap-x-6 gap-y-3 mb-16 last:mb-0"
  >
    <h3 class="meta pt-5 sm:pt-6">{{ section.title }}</h3>
    <ul class="border-t border-hairline">
      <li v-for="group in section.groups" :key="group.name">
        <a
          :href="group.href"
          target="_blank"
          rel="noopener"
          class="group grid grid-cols-[minmax(0,1fr)_auto] sm:grid-cols-[minmax(0,2fr)_minmax(0,1fr)_auto] items-baseline gap-x-6 gap-y-1 py-5 sm:py-6 border-b border-hairline"
        >
          <span class="font-inter font-light text-xl sm:text-3xl tracking-[-0.01em] min-w-0 group-hover:underline underline-offset-4 decoration-1">{{ group.name }}</span>
          <span class="meta hidden sm:block">{{ group.note }}</span>
          <span class="meta !text-ink text-right">{{ group.handle }}</span>
        </a>
      </li>
    </ul>
  </section>
</template>
