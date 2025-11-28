<template>
      <v-container class="pa-8">

        <!-- LOGIN GOOGLE -->
        <v-row>
          <v-col cols="12" class="text-center mb-6">
            <v-btn 
              color="red-darken-1" 
              prepend-icon="mdi-google"
              @click="loginGoogle"
            >
              Iniciar sesión con Google
            </v-btn>
          </v-col>
        </v-row>

        <v-row>
          <v-col cols="12" class="text-center">
            <div v-if="usuario">
              <v-avatar size="48">
                <img :src="usuario.picture" />
              </v-avatar>
              <p class="mt-2">{{ usuario.name }}</p>
            </div>
          </v-col>
        </v-row>


        <!-- Meta 2.3 Original -->>
        <v-row>
          <v-col cols="12">
            <h1 class="text-h3 mb-6 text-center">🎬 Buscador de Películas</h1>
          </v-col>
        </v-row>

        <v-row>
          <v-col cols="12" md="4">
            <movie-search 
              @search-movies="handleSearch"
              @clear-results="handleClear"
            />
          </v-col>

          <v-col cols="12" md="8">
            <loading-spinner :loading="loading" />
            
            <movie-list 
              v-if="movies.length > 0"
              :movies="movies"
              @select-movie="handleMovieSelect"
            />

            <movie-details 
              v-if="selectedMovie"
              :movie="selectedMovie"
              @close-details="handleCloseDetails"
            />

            <v-alert
              v-if="error"
              type="error"
              class="mt-4"
            >
              {{ error }}
            </v-alert>
          </v-col>
        </v-row>
      </v-container>
    </template>

<script setup>
import { ref } from 'vue'
import MovieSearch from '/src/components/MovieSearch.vue'
import MovieList from '/src/components/MovieList.vue'
import MovieDetails from '/src/components/MovieDetails.vue'
import LoadingSpinner from '/src/components/LoadingSpinner.vue'
import { searchMovies, getMovieDetails } from '/src/services/movieApi'

const movies = ref([])
const selectedMovie = ref(null)
const loading = ref(false)
const error = ref('')

const handleSearch = async (searchParams) => {
  loading.value = true
  error.value = ''
  
  try {
    const response = await searchMovies(searchParams)
    if (response.Search) {
      movies.value = response.Search
    } else {
      movies.value = []
      error.value = 'No se encontraron películas'
    }
  } catch (err) {
    error.value = 'Error al buscar películas'
    console.error(err)
  } finally {
    loading.value = false
  }
}

const handleMovieSelect = async (imdbID) => {
  loading.value = true
  try {
    selectedMovie.value = await getMovieDetails(imdbID)
  } catch (err) {
    error.value = 'Error al cargar detalles de la película'
    console.error(err)
  } finally {
    loading.value = false
  }
}

const handleCloseDetails = () => {
  selectedMovie.value = null
}

const handleClear = () => {
  movies.value = []
  selectedMovie.value = null
  error.value = ''
}

//Script nuevo de Google API
const loginGoogle = () => {
  window.location.href = "http://localhost:3000/auth/google/login";
};

import { getUsuario } from '/src/services/authApi.js'
import { onMounted } from 'vue'

const usuario = ref(null)

onMounted(async () => {
  // Intento 1: obtener usuario inmediatamente
  try {
    const data = await getUsuario();
    if (data.usuario) {
      usuario.value = data.usuario;
      return;
    }
  } catch {}

  // Esperar 300ms porque las cookies a veces tardan en llegar tras el login
  setTimeout(async () => {
    try {
      const data = await getUsuario();
      if (data.usuario) {
        usuario.value = data.usuario;
        return;
      }
    } catch {}

    console.warn("No autenticado todavía (después del retry)");
  }, 300);
});


</script>
