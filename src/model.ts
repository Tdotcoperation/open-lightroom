export type HslKey = 'red' | 'orange' | 'yellow' | 'green' | 'aqua' | 'blue' | 'purple' | 'magenta'
export type HslValue = { hue: number; saturation: number; luminance: number }
export type Recipe = {
  exposure: number; contrast: number; highlights: number; shadows: number; whites: number; blacks: number
  temperature: number; tint: number; vibrance: number; saturation: number
  texture: number; clarity: number; dehaze: number; sharpening: number; noiseReduction: number
  crop: { ratio: 'free' | '1:1' | '4:5' | '16:9'; rotation: number }; hsl: Record<HslKey, HslValue>
}
export type PresetSection = 'light' | 'color' | 'hsl' | 'effects' | 'detail' | 'crop'
export type Preset = { id: string; name: string; sections: PresetSection[]; recipe: Recipe; createdAt: string }
export const hslKeys: HslKey[] = ['red','orange','yellow','green','aqua','blue','purple','magenta']
export const emptyRecipe = (): Recipe => ({ exposure: 0, contrast: 0, highlights: 0, shadows: 0, whites: 0, blacks: 0, temperature: 0, tint: 0, vibrance: 0, saturation: 0, texture: 0, clarity: 0, dehaze: 0, sharpening: 0, noiseReduction: 0, crop: { ratio: 'free', rotation: 0 }, hsl: Object.fromEntries(hslKeys.map(key => [key, { hue: 0, saturation: 0, luminance: 0 }])) as Record<HslKey,HslValue> })
export const cloneRecipe = (recipe: Recipe) => structuredClone(recipe)
export const blend = (current: Recipe, preset: Recipe, sections: PresetSection[], strength: number): Recipe => {
  const output = cloneRecipe(current); const ratio = strength / 100
  const groups: Record<PresetSection, (keyof Recipe)[]> = { light: ['exposure','contrast','highlights','shadows','whites','blacks'], color: ['temperature','tint','vibrance','saturation'], hsl: ['hsl'], effects: ['texture','clarity','dehaze'], detail: ['sharpening','noiseReduction'], crop: ['crop'] }
  for (const section of sections) for (const key of groups[section]) {
    if (key === 'hsl') for (const color of hslKeys) for (const item of ['hue','saturation','luminance'] as const) output.hsl[color][item] = current.hsl[color][item] + (preset.hsl[color][item] - current.hsl[color][item]) * ratio
    else if (key === 'crop') output.crop = ratio >= .5 ? cloneRecipe(preset).crop : output.crop
    else (output[key] as number) = (current[key] as number) + ((preset[key] as number) - (current[key] as number)) * ratio
  } return output
}
