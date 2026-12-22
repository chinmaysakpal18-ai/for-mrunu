
import { generatePetalCoordinates } from './petalCoordinates'
import languageData from './languageData.json'

export interface WordPlacement {
  text: string
    language: string
      x: number
        y: number
          z: number
            rotation: number
              petalIndex: number
              }

              export function generateTypographyPlacement(): WordPlacement[] {
                const petals = generatePetalCoordinates(72, 300)
                  const placements: WordPlacement[] = []

                    let phraseIndex = 0

                      petals.forEach((petal, petalIndex) => {
                          petal.forEach((point, pointIndex) => {
                                const phrase = languageData[phraseIndex % languageData.length]

                                      placements.push({
                                              text: phrase.text,
                                                      language: phrase.language,
                                                              x: point.x,
                                                                      y: point.y,
                                                                              z: point.z,
                                                                                      rotation: point.angle,
                                                                                              petalIndex
                                                                                                    })

                                                                                                          phraseIndex++
                                                                                                              })
                                                                                                                })

                                                                                                                  return placements
                                                                                                                  }
                                                                                                                  