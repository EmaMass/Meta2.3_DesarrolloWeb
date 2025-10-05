<template>
  <v-dialog v-model="isOpen" max-width="700">
    <v-card>
      <v-card-title class="d-flex justify-space-between align-center">
        <span class="text-h6">{{ movie.Title }}</span>
        <v-btn icon="mdi-close" @click="closeDetails"></v-btn>
      </v-card-title>

      <v-card-text>
        <v-row>
          <v-col cols="12" md="4">
            <v-img
              :src="movie.Poster !== 'N/A' ? movie.Poster : '' "
              height="300"
              cover
              class="rounded-lg"
            ></v-img>
          </v-col>

          <v-col cols="12" md="8">
            <v-list dense>
              <v-list-item>
                <v-list-item-title><strong>Año:</strong> {{ movie.Year }}</v-list-item-title>
              </v-list-item>
              <v-list-item>
                <v-list-item-title><strong>Duración:</strong> {{ movie.Runtime }}</v-list-item-title>
              </v-list-item>
              <v-list-item>
                <v-list-item-title><strong>Calificación:</strong> {{ movie.imdbRating }}/10</v-list-item-title>
              </v-list-item>
              <v-list-item>
                <v-list-item-title><strong>Género:</strong> {{ movie.Genre }}</v-list-item-title>
              </v-list-item>
              <v-list-item>
                <v-list-item-title><strong>Director:</strong> {{ movie.Director }}</v-list-item-title>
              </v-list-item>
              <v-list-item>
                <v-list-item-title><strong>Actores:</strong> {{ movie.Actors }}</v-list-item-title>
              </v-list-item>
            </v-list>
          </v-col>
        </v-row>

        <v-divider class="my-4"></v-divider>

        <p><strong>Sinopsis:</strong></p>
        <p>{{ movie.Plot }}</p>
      </v-card-text>
    </v-card>
  </v-dialog>
</template>

<script setup>
import { ref, watch } from 'vue'

const props = defineProps({
  movie: { type: Object, required: true }
})

const emit = defineEmits(['close-details'])

const isOpen = ref(true)

const closeDetails = () => {
  isOpen.value = false
  emit('close-details')
}

watch(() => props.movie, () => {
  isOpen.value = true
})
</script>
