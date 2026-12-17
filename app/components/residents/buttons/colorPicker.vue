<template>
  <div class="color-picker-container">
    <div class="text-subtitle-1 mb-3">
      Bordure
    </div>

    <v-color-picker
      mode="hexa"
      v-model="borderColor"
      width="100%"
    />

    <v-btn
      block
      class="my-3"
      @click="addColor(borderColor)"
    >
      <v-icon start>mdi-content-save</v-icon>
      Sauvegarder la couleur
    </v-btn>

    <v-card>
      <v-card-title>Couleurs sauvegardées</v-card-title>

      <v-card-text>
        <div class="d-flex flex-wrap ga-3">
          <div
            v-for="color in colors"
            :key="color"
            class="color-item"
          >
            <button
              class="color-swatch"
              :class="{ selected: borderColor === color }"
              :style="{ backgroundColor: color }"
              :title="color"
              @click="selectColor(color)"
            />

            <v-btn
              icon="mdi-close"
              size="x-small"
              variant="text"
              density="compact"
              @click.stop="removeColor(color)"
            />
          </div>
        </div>
      </v-card-text>
    </v-card>
  </div>
</template>

<script setup lang="ts">
const { borderColor, addColor, removeColor, selectColor, colors } = useColorPicker()
</script>

<style scoped>
.color-item {
  display: flex;
  align-items: center;
  gap: 4px;
}

.color-swatch {
  width: 40px;
  height: 28px;
  border: 1px solid #999;
  border-radius: 4px;
  cursor: pointer;
}

.color-swatch.selected {
  outline: 2px solid currentColor;
  outline-offset: 3px;
}

.color-picker-container {
  width: 100%;
  max-width: 350px;
}
</style>