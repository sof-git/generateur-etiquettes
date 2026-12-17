<template>
  <v-layout class="editor-layout">

    <!-- Drawer gauche -->
  <v-navigation-drawer
    location="left"
    :width="mdAndUp ? 360 : '90vw'"
    :permanent="mdAndUp"
    :temporary="!mdAndUp"
    :model-value="mdAndUp || drawerOpen"
    @update:model-value="drawerOpen = $event"
  >
    <div class="pa-2"
    data-html2canvas-ignore
    >
      
      <PictureCropper />
    </div>
  </v-navigation-drawer>

    <!-- Contenu principal -->
    <v-main class="editor-main">
      <v-container fluid>

        <!-- Titre -->
        <v-row align="center">
          <v-col cols="auto">
            <v-btn
              v-if="!mdAndUp"
              icon="mdi-menu"
              variant="text"
              @click="drawerOpen = !drawerOpen"
            />
          </v-col>

          <v-col>
            <div
              data-html2canvas-ignore
              class="text-headline-large"
            >
              {{ title }}
            </div>
          </v-col>
        </v-row>

        <!-- Bibliothèque d'images -->
        <v-row>
          <v-col cols="12">
            <PicturesList
              data-html2canvas-ignore
              :pictures-list="residentsPictureList"
              :original-image="pictureTemplate"
            />
          </v-col>
        </v-row>

        <!-- Paramètres et export -->
        <v-row align="center">
          <v-col cols="12" md="6" lg="4">
            <ColorPicker data-html2canvas-ignore />
            <v-btn
              class="mt-5"
              color="primary"
              block
              :loading="exportLoading"
              :disabled="exportLoading"
              data-html2canvas-ignore
              @click="generatePdf"
            >
              Exporter en PDF
            </v-btn>
          </v-col>

          <v-col cols="12" md="6" lg="4">
          </v-col>
        </v-row>

        <!-- Prévisualisation des feuilles -->
        <!-- Prévisualisation des feuilles -->
<v-row>
  <v-col cols="12" sm="auto" class="order-2">
    <v-sheet elevation="2">
      <v-tabs v-model="tab" class="bg-navBackground">
        <v-tab value="placemat">page 1</v-tab>
        <v-tab value="pictures">page 2</v-tab>
      </v-tabs>
        <v-divider></v-divider>
        <v-tabs-window v-model="tab">
          <v-tabs-window-item value="placemat">
            <div ref="sheetRef1">
              <tableSheet/>
            </div>
          </v-tabs-window-item>
          <v-tabs-window-item value="pictures">
            <div ref="sheetRef2">
              <pictureSheet stencil="square"/>
            </div>
          </v-tabs-window-item>
        </v-tabs-window>
    </v-sheet>
  </v-col>
</v-row>

      </v-container>
    </v-main>

  </v-layout>
</template>

<script setup lang="ts">

const { mdAndUp } = useDisplay()

const drawerOpen = ref(false)

const { title, residentPicture, residentsPictureList, file, addResident,pictureTemplate,switchPage,tab } = useResident();
const { onFileChange } = useUpload();
const { exportPdf,exportLoading } = usePdfExport();

const generatePdf = async () => {
  exportLoading.value = !exportLoading;
  if (!sheetRef1.value || !sheetRef2.value) return

  await exportPdf(
  [sheetRef1.value, sheetRef2.value],
  'portrait',
  async (index) => {
  tab.value = index === 0 ? 'placemat' : 'pictures'

    // Attend le rendu Vue et les mises à jour du navigateur.
    await nextTick()
    await new Promise<void>((resolve) => {
      requestAnimationFrame(() => {
        requestAnimationFrame(() => resolve())
      })
    })
  },

  )

  tab.value = 'placemat'
  exportLoading.value = !exportLoading;
}
const sheetRef1 = ref<HTMLElement | null>(null)
const sheetRef2 = ref<HTMLElement | null>(null)

</script>

<style scoped>

.editor-layout {
  width: 100%;
  min-height: 100vh;
}

.editor-main {
  width: 100%;
  min-width: 0;
}

/* Zone de prévisualisation */
.preview-shell {
  width: 100%;
  overflow: hidden;
}

/* Défilement horizontal sur les petits écrans */
.sheet-viewport {
  width: 100%;
  overflow-x: auto;
  overflow-y: hidden;
}

/* Dimensions physiques A4 portrait : conservées */
.sheet-capture {
  width: 210mm;
  height: 297mm;
  flex: 0 0 auto;
}

</style>