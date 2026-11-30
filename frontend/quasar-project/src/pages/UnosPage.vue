<template>
  <q-page padding>
    <div class="q-pa-md">
      <div class="q-gutter-md" style="max-width: 600px; font-size: 24px;">
        <q-input filled v-model="ime" label="Ime" />
        <q-input outlined v-model="prezime" label="Prezime" />
      </div>
    </div>

    <div class="q-pa-md q-gutter-sm">
      <q-btn
        style="background: #ff0080; font-size: 22px; padding: 24px; color: white"
        label="SPREMI"
        @click="spremi"
      />
    </div>

    <!-- Ispis u QCard komponenti -->
    <q-card v-if="ispis" class="q-ma-md" style="max-width: 600px; font-size: 24px;">
      <q-card-section>
        <div class="text-h6">Uneseni podaci</div>
        <div>{{ ispis }}</div>
      </q-card-section>
    </q-card>
  </q-page>
</template>

<script setup>
import { ref } from 'vue'

const ime = ref('')
const prezime = ref('')
const ispis = ref('')

function spremi() {
  console.log('Ime:', ime.value)
  console.log('Prezime:', prezime.value)
  ispis.value = 'Ime je: ' + ime.value + ' ' + prezime.value
}
</script>