<template>
  <v-card class="pa-4">
    <v-card-title class="text-h6">Buscar Películas</v-card-title>
    <v-card-text>
      <v-form @submit.prevent="onSearch">
        <v-text-field
          v-model="query"
          label="Título de la película"
          prepend-inner-icon="mdi-movie-search"
          clearable
        ></v-text-field>

        <v-select
          v-model="type"
          :items="typeOptions"
          item-title="title"
          item-value="value"
          label="Tipo"
          prepend-inner-icon="mdi-filmstrip"
        ></v-select>

        <v-text-field
          v-model="year"
          label="Año"
          prepend-inner-icon="mdi-calendar"
          type="number"
          clearable
        ></v-text-field>

        <v-btn
          type="submit"
          color="primary"
          block
          class="mt-4"
          prepend-icon="mdi-magnify"
        >
          Buscar
        </v-btn>

        <v-btn
          color="secondary"
          block
          variant="outlined"
          class="mt-2"
          prepend-icon="mdi-broom"
          @click="onClear"
        >
          Limpiar
        </v-btn>
      </v-form>
    </v-card-text>
  </v-card>
</template>

<script setup>
import { ref } from 'vue'

const emit = defineEmits(['search-movies', 'clear-results'])

const query = ref('')
const type = ref('movie')
const year = ref('')

// 🔹 Lista con texto visible y valor interno
const typeOptions = [
  { title: 'Película', value: 'movie' },
  { title: 'Serie', value: 'series' },
  { title: 'Episodio', value: 'episode' }
]

const onSearch = () => {
  if (query.value.trim() !== '') {
    emit('search-movies', { query: query.value, type: type.value, year: year.value })
  }
}

const onClear = () => {
  query.value = ''
  type.value = 'movie'
  year.value = ''
  emit('clear-results')
}
</script>
