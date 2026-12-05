<!--
  BannerPainting.vue — the Banner Painting Area page (/bpa): a blurb,
  its protocol as a categorised rules list (edit `guidelines` below),
  then links to the booking schedule and booking form.
  The hero is a black placeholder until a photo of the area is taken
  (replace public/images/bpa/bpa_hero.jpg).
-->
<script setup>
import { ref } from 'vue'
import PageHero from '../components/PageHero.vue'

// From 53HCSC_SECCo_Admin_Banner Painting Area Protocol_v1.0 — each key is
// a category in the left list, each value the rules shown for it.
const guidelines = {
    "Loaning and Booking": [
        "No materials required for painting will be provided for the use of external student bodies and CCAs. All materials (e.g. paint, banner cloth) are to be self-sourced.",
        "Users are to comply with their allocated booking timings.",
    ],
    "Timing and Courtesy": [
        "All activities, including cleaning up, at the BPA are to end by 1800h.",
        "The BPA is strictly off-limits on weekends.",
        "All users are to be considerate to cleaners and neighbouring residents, by keeping the area clean and noise levels down.",
    ],
    "Reporting and Follow-Up": [
        "Email/Google Chat a picture of the BPA before and after your storage period to Peilin at 221216B@student.hci.edu.sg to facilitate the cleanliness and upkeep of the BPA.",
        "All items must be removed from the BPA within two days following the user's final painting slot.",
    ],
    "Painting": [
        "Tarpaulin sheets, found at the BPA, are to be laid across all areas used before painting, then neatly folded and put back in place after use.",
        "Only emulsion or other water-based paints are to be used.",
        "Leftover paint is not to be poured down any sinks or drains, to prevent clogging. Pour it into trash bags and dispose of it, or back into paint buckets.",
    ],
    "Cleaning": [
        "Users are responsible for promptly cleaning any spills or debris resulting from their use of the BPA.",
        "Use the provided CIF or other floor cleaners with a sponge or newspapers to remove paint stains carefully, without scrubbing off the new layer of paint. Sweep the floor to clear any paint flakes.",
        "All brushes and materials used for painting are to be washed in the metal sinks by the BPA. No other toilets, faucets or sinks on campus should be used.",
        "Should the sink be clogged, cease use and contact Peilin (53rd SECCo Secretary-Treasurer) at 221216B@student.hci.edu.sg with a picture immediately.",
    ],
    "Disposal": [
        "Dispose of all bulky rubbish at the Rubbish Collection Centre, located near Gate 1.",
        "All leftover or spoilt paints are to be placed in multiple layers of trash bags, tied up tightly, and placed in the green trash bin labelled “Paint for Disposal”.",
        "All food waste (e.g. wrappers, drink cans, containers) is to be disposed of in bins outside of the BPA.",
    ],
    "Storage and Drying": [
        "Painting materials are to be stored properly after use and not left in the open overnight.",
        "Containers are not to be left open, to prevent the collection of rainwater and the breeding of mosquitoes. Containers drying after washing should be placed neatly and inverted.",
        "All banners are to be left at the steps, with weights placed on them, for drying. Place tarpaulin sheets underneath to stop paint seeping through.",
        "Washed brushes are to be neatly placed on the steps for drying — not on the metal grate near the sink, which is a storm drain.",
    ],
    "Booking Procedure": [
        "Check the calendar in the BPA Booking Schedule for available dates and storage lots first.",
        "Each group can book up to two storage lots at any time. The maximum banner size for one lot is 2.8m by 3.1m.",
        "To store items on the BPA itself (e.g. a banner that cannot fit on the steps), request approval from Peilin via Google Chat or WhatsApp (221216B@student.hci.edu.sg). Approved requests appear under “remarks” in the Booking Schedule.",
        "A maximum of 2 CCAs/student groups may use the BPA at the same time, and are expected to liaise with each other to ensure fair usage and avoid clashes.",
        "Each booking can be for a maximum of 5 days. The schedule is updated at most 1 day after a booking is made.",
        "The first booking of the term by a CCA is to be made at least 4 working days before the intended slot through the booking form. After submitting, drop Peilin (221216B@student.hci.edu.sg) a Google Chat or WhatsApp message — especially for emergency bookings made less than 3 working days before the slot.",
        "Bookings are first come, first served, and approved or rejected within 2 working days. Approved bookings are reflected in the schedule; rejections are messaged to the booker.",
        "After a body's first approved booking of the term, a confirmation email with reminders is sent to the Council Teacher-Advisors and CCA Teachers-in-Charge.",
        "For subsequent bookings, CCAs get editing access to the Booking Schedule and may indicate dates and lots directly. This does not guarantee confirmation. CCAs are strictly forbidden to delete or edit other bookings, and should inform Peilin immediately if theirs were changed.",
        "All items are to be removed from the BPA within 2 days of the user's last storage slot booked.",
    ],
    "Important Notes": [
        "Designs of all items are to be vetted and approved by the CCA Teacher-in-Charge before being produced.",
        "Permission for banner-making must be sought from the CCA Teacher-in-Charge before the booking is made.",
        "All painting of banners and props done in school must be done only at the BPA.",
        "The student-in-charge who booked the BPA on behalf of the CCA will be held accountable for the CCA's use of it, and the CCA Teacher-in-Charge is to provide supervision.",
        "Action will be taken against those who breach the Terms of Use of the BPA.",
    ],
}

const selectedItem = ref("Loaning and Booking")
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

        <section class="split">
            <div>
                <h2>Protocol</h2>
                <a target="_blank" rel="noopener" href="https://docs.google.com/document/d/1lQuv94lKmnoN91K1i4CXq-mEKbRYy2BlK4zk1O2PMIg/edit?tab=t.0" class="text-link mt-6">
                See document
                </a>
                <ul class="mt-10 border-t border-hairline">
                    <li v-for="(rules, section) in guidelines" :key="section" class="border-b border-hairline">
                        <button
                        type="button"
                        @click="selectedItem = section"
                        class="w-full text-left py-3 font-inter font-light text-base lg:text-lg cursor-pointer
                        hover:translate-x-2 hover:text-ink
                        transition-all duration-500 ease-enter"
                        :class="selectedItem === section ? 'text-hwachred translate-x-2' : 'text-mute'"
                        :aria-pressed="selectedItem === section"
                        >
                        {{ section }}</button>
                    </li>
                </ul>
            </div>
            <Transition name="fade" mode="out-in">
                <ul :key="selectedItem" class="split-text">
                    <li
                    v-for="(rule, i) in guidelines[selectedItem]"
                    :key="i"
                    class="py-4 first:pt-0 border-b border-hairline last:border-b-0"
                    >
                        <p>{{ rule }}</p>
                    </li>
                </ul>
            </Transition>
        </section>

        <div class="section-divider"></div>

        <section class="split gap-y-12">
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
