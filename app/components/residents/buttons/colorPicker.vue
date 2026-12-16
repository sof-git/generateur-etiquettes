<template>
<div class="color-picker-container">
    <v-expansion-panels
    >
        <v-expansion-panel
        >
        <v-expansion-panel-title>
            Bordure
        </v-expansion-panel-title>
        <v-expansion-panel-text>
        <v-color-picker mode="hexa" v-model="borderColor"></v-color-picker>
        <v-btn
            @click="addColor(borderColor)"
            >Sauvegarder la couleur
        </v-btn>
        <v-card>
            <v-card-title>Couleurs sauvegardées</v-card-title>

            <v-card-text>
                <div class="d-flex flex-wrap ga-3 " >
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
        </v-expansion-panel-text>
        </v-expansion-panel>
    </v-expansion-panels>
</div>
</template>

<script setup lang="ts">
const { borderColor,addColor,removeColor,selectColor,colors } = useColorPicker();
</script>
<style lang="css" scoped>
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