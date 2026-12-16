const STORAGE_KEY = 'generateur-etiquettes:colors'

export const useColorPicker = ()=>{
    const borderColor:Ref<string> = useState('borderColor',()=>ref(""));
    const colors = useState<string[]>(
        'color-palette',
        () => [],
    )
    const storageLoaded = useState<boolean>(
        'color-palette-loaded',
        () => false,
    )
    onMounted(() => {
    if (storageLoaded.value) return

    try {
      const savedColors = localStorage.getItem(STORAGE_KEY)

      if (savedColors) {
        const parsed: unknown = JSON.parse(savedColors)

        if (Array.isArray(parsed)) {
          colors.value = [
            ...new Set(
              parsed.filter(
                (color): color is string =>
                  typeof color === 'string' &&
                  CSS.supports('color', color),
              ),
            ),
          ]
        }
      }
    } catch (error) {
      console.error('Erreur de chargement des couleurs', error)
    }

        storageLoaded.value = true
    })
    watch(
        colors,
        (newColors) => {
        if (!storageLoaded.value) return

        try {
            localStorage.setItem(
            STORAGE_KEY,
            JSON.stringify(newColors),
            )
        } catch (error) {
            console.error('Erreur de sauvegarde des couleurs', error)
        }
        },
        { deep: true },
    )  
    const addColor = (color: string) => {
        console.log(color)
        if (!CSS.supports('color', color)) return
        if (colors.value.includes(color)) return

        colors.value.push(color)
        console.log(colors.value)
    }

    // Supprimer une couleur
    const removeColor = (color: string) => {
        colors.value = colors.value.filter(
        (item) => item !== color,
        )
    }

    // Sélectionner une couleur
    const selectColor = (color: string) => {
        borderColor.value = color
    }


    return {
        borderColor,
        colors,
        addColor,
        selectColor,
        removeColor                                                                                                                                     
    }
    
}