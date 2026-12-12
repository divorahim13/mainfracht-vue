<script setup lang="ts">
import { ArrowLeft, ShieldCheck } from "lucide-vue-next";
import { useLogisticsStore } from "../stores/logisticsStore";

defineProps<{
  mode: "impressum" | "datenschutz";
}>();

const store = useLogisticsStore();
</script>

<template>
  <main class="mx-auto max-w-3xl px-4 py-8 sm:px-6">
    <RouterLink
      to="/"
      class="mb-5 inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-slate-800 transition-colors hover:bg-slate-50"
    >
      <ArrowLeft class="h-4 w-4" />
      <span>{{ store.t.legal.backToApp }}</span>
    </RouterLink>

    <article class="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs sm:p-8">
      <div class="mb-5 flex items-center gap-2 text-[#1D4ED8]">
        <ShieldCheck class="h-5 w-5" />
        <span class="font-mono-tabular text-xs font-bold tracking-wider uppercase">
          MainFracht.Vue • devdivo.my.id
        </span>
      </div>

      <template v-if="mode === 'impressum'">
        <h1 class="font-display text-2xl font-bold text-slate-950">
          {{ store.t.legal.impressumTitle }}
        </h1>
        <p class="mt-2 text-sm text-slate-600">{{ store.t.legal.impressumLead }}</p>

        <div class="mt-6 space-y-4 text-sm leading-relaxed text-slate-700">
          <div>
            <h2 class="font-bold text-slate-900">Verantwortlich</h2>
            <p>Divo Khairul Rahim Tarjono</p>
            <p>Web &amp; Frontend Engineering Portfolio — https://devdivo.my.id</p>
          </div>
          <div>
            <h2 class="font-bold text-slate-900">Kontakt</h2>
            <p>E-Mail: divo732@gmail.com</p>
          </div>
          <div>
            <h2 class="font-bold text-slate-900">Hinweis zum Demo-Charakter</h2>
            <p>
              Diese Webanwendung ist ein technischer GUI-PoC und REST-API-Showcase für
              Logistik-Leitstandprozesse. Alle dargestellten Sendungsdaten, Kennzeichen und
              Speditionen sind synthetische Demo-Datensätze.
            </p>
          </div>
        </div>
      </template>

      <template v-else>
        <h1 class="font-display text-2xl font-bold text-slate-950">
          {{ store.t.legal.datenschutzTitle }}
        </h1>
        <p class="mt-2 text-sm text-slate-600">{{ store.t.legal.datenschutzLead }}</p>

        <div class="mt-6 space-y-4 text-sm leading-relaxed text-slate-700">
          <div>
            <h2 class="font-bold text-slate-900">1. Keine Personenbezogenen Echt-Daten</h2>
            <p>
              Es werden keine Tracking-Cookies, keine Analyse-Tracker und keine personenbezogenen
              Nutzerdaten gespeichert. Alle Eingaben in der Live-Demo dienen ausschließlich der
              Funktionsdemonstration der REST-API im flüchtigen Arbeitsspeicher.
            </p>
          </div>
          <div>
            <h2 class="font-bold text-slate-900">2. Ansprechpartner</h2>
            <p>Bei Fragen zum Datenschutz kontaktieren Sie bitte divo732@gmail.com.</p>
          </div>
        </div>
      </template>
    </article>
  </main>
</template>
