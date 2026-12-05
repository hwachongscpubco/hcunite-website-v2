<!--
  BannerPainting.vue — the Banner Painting Area page (/bpa): a blurb,
  then links to the protocol, the booking schedule and the booking form.
  The hero is a black placeholder until a photo of the area is taken
  (replace public/images/bpa/bpa_hero.jpg).
-->
<script setup>
import PageHero from '../components/PageHero.vue'
</script>

<template>
    <PageHero image="/images/bpa/bpa_hero.jpg" alt="The Banner Painting Area" />

    <div class="page-body">
        <section class="split">
            <h2>Banner Painting Area</h2>
            <p class="split-text">
                The Banner Painting Area is open for students to paint banners and work on art pieces for
                school events. Before booking, read through the protocol, check the schedule for an open slot,
                then submit the booking form.
            </p>
        </section>

        <div class="section-divider"></div>

        <section class="split gap-y-12">
            <h2>Protocol</h2>
            <div class="lg:pt-3">
                <a target="_blank" rel="noopener" href="https://docs.google.com/document/d/1lQuv94lKmnoN91K1i4CXq-mEKbRYy2BlK4zk1O2PMIg/edit?tab=t.0" class="text-link">
                See document
                </a>
            </div>
            <h2>Booking Schedule</h2>
            <div class="lg:pt-3">
                <a target="_blank" rel="noopener" href="https://docs.google.com/spreadsheets/d/1MFt4g6omKaE9zGMLJWT5sS9BvMcE4GSZ4kkvrRMJ6dQ/edit?gid=1485332281#gid=1485332281" class="text-link">
                See schedule
                </a>
            </div>
            <h2>Booking Form</h2>
            <div class="lg:pt-3">
                <a target="_blank" rel="noopener" href="https://forms.gle/3id4FeXT8uxi8ZxA7" class="text-link">
                Open form
                </a>
            </div>
        </section>
    </div>
</template>
