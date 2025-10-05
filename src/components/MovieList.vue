<template>
  <v-card class="pa-4">
    <v-card-title class="text-h6">Resultados ({{ movies.length }})</v-card-title>
    <v-card-text>
      <v-container>
        <v-row>
          <v-col
            v-for="movie in movies"
            :key="movie.imdbID"
            cols="12"
            sm="6"
            md="4"
            lg="3"
          >
            <v-card class="movie-card" elevation="2">
              <v-img
                :src="movie.Poster !== 'N/A' ? movie.Poster : '' " 
                height="300px"
                cover
              ></v-img>
              <v-card-title class="text-subtitle-1">{{ movie.Title }}</v-card-title>
              <v-card-subtitle>{{ movie.Year }} - {{ movie.Type }}</v-card-subtitle>
              <v-card-actions>
                <v-btn
                  color="primary"
                  variant="text"
                  block
                  @click="emit('select-movie', movie.imdbID)"
                >
                  Ver Detalles
                </v-btn>
              </v-card-actions>
            </v-card>
          </v-col>
        </v-row>
      </v-container>
    </v-card-text>
  </v-card>
</template>

<script setup>
defineProps({
  movies: {
    type: Array,
    default: () => []
  }
})

const emit = defineEmits(['select-movie'])
</script>

