
export interface PetalPoint {
  x: number
    y: number
      z: number
        angle: number
          radius: number
          }

          export function generatePetalCoordinates(
            petalCount = 72,
              pointsPerPetal = 300
              ): PetalPoint[][] {
                const petals: PetalPoint[][] = []

                  for (let p = 0; p < petalCount; p++) {
                      const angle = (p / petalCount) * Math.PI * 2
                          const points: PetalPoint[] = []

                              for (let i = 0; i < pointsPerPetal; i++) {
                                    const t = i / (pointsPerPetal - 1)

                                          const length = 0.35 + t * 1.8
                                                const width = Math.sin(t * Math.PI) * 0.48

                                                      const side = Math.sin(i * 0.37) * width
                                                            const x = Math.cos(angle) * length -
                                                                    Math.sin(angle) * side

                                                                          const y = Math.sin(angle) * length +
                                                                                  Math.cos(angle) * side

                                                                                        const z = Math.sin(t * Math.PI) * 0.18

                                                                                              points.push({
                                                                                                      x,
                                                                                                              y,
                                                                                                                      z,
                                                                                                                              angle,
                                                                                                                                      radius: length
                                                                                                                                            })
                                                                                                                                                }

                                                                                                                                                    petals.push(points)
                                                                                                                                                      }

                                                                                                                                                        return petals
                                                                                                                                                        }
                                                                                                                                                        