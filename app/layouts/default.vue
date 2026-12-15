<template>
  <v-layout>
    <v-app-bar>
      <v-app-bar-title>{{ homeTitle }}</v-app-bar-title>
    </v-app-bar>
    <v-navigation-drawer v-model="drawer" class="bg-navBackground" temporary>
      <v-list>
        <v-list-item
          v-for="nav in navigation"
          :key="nav.value"
          :title="nav.label"
          @click="menu = nav.value"
        >
        </v-list-item>
      </v-list>
    </v-navigation-drawer>
    <v-main class="bg-background">
      <v-btn
        color="primary"
        @click.stop="drawer = !drawer"
      >
        <v-icon icon="mdi-menu" />
      </v-btn>      
      <slot />
    </v-main>
  </v-layout>
</template>

<script setup lang="ts">
const { homeTitle, menu, navigation,drawer } = useHome();
</script>

<style></style>
