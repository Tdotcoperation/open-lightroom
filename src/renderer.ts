import type { Recipe } from './model'

export async function renderImage(source: HTMLImageElement, canvas: HTMLCanvasElement, recipe: Recipe) {
  const max = 2200; const scale = Math.min(1, max / Math.max(source.naturalWidth, source.naturalHeight)); let sourceWidth = source.naturalWidth; let sourceHeight = source.naturalHeight
  const targetRatio = recipe.crop.ratio === 'free' ? sourceWidth / sourceHeight : recipe.crop.ratio.split(':').map(Number).reduce((a,b)=>a/b)
  if (sourceWidth / sourceHeight > targetRatio) sourceWidth = Math.round(sourceHeight * targetRatio); else sourceHeight = Math.round(sourceWidth / targetRatio)
  const sx = Math.round((source.naturalWidth - sourceWidth) / 2), sy = Math.round((source.naturalHeight - sourceHeight) / 2); const width = Math.round(sourceWidth * scale); const height = Math.round(sourceHeight * scale)
  canvas.width = width; canvas.height = height; const ctx = canvas.getContext('2d', { willReadFrequently: true })!; ctx.save(); ctx.translate(width / 2, height / 2); ctx.rotate(recipe.crop.rotation * Math.PI / 180); ctx.translate(-width / 2, -height / 2)
  const brightness = 100 + recipe.exposure * 18 + recipe.whites * .22 + recipe.blacks * .12; const contrast = 100 + recipe.contrast + recipe.clarity * .25 + recipe.dehaze * .15; const saturation = 100 + recipe.saturation + recipe.vibrance * .55
  ctx.filter = `brightness(${brightness}%) contrast(${contrast}%) saturate(${saturation}%) sepia(${Math.max(0, recipe.temperature) * .22}%)`
  ctx.drawImage(source, sx, sy, sourceWidth, sourceHeight, 0, 0, width, height); ctx.restore()
  // Pixel pass makes shadows/highlights, warm/cool balance and detail controls visible in exported output.
  const pixels = ctx.getImageData(0, 0, width, height); const data = pixels.data; const warmth = recipe.temperature * 1.2; const tint = recipe.tint * .6
  for (let i = 0; i < data.length; i += 4) { const lum = (data[i] + data[i+1] + data[i+2]) / 765; const shadow = (1-lum) * recipe.shadows * .7; const high = lum * recipe.highlights * .7; const [r,g,b] = [data[i],data[i+1],data[i+2]]; const maxChannel=Math.max(r,g,b), minChannel=Math.min(r,g,b); const chroma=maxChannel-minChannel; const hue=chroma===0?0:maxChannel===r?((g-b)/chroma+6)%6:maxChannel===g?(b-r)/chroma+2:(r-g)/chroma+4; const hsl = hue < .5 || hue >= 5.5 ? recipe.hsl.red : hue < 1.5 ? recipe.hsl.yellow : hue < 2.5 ? recipe.hsl.green : hue < 3.5 ? recipe.hsl.aqua : hue < 4.5 ? recipe.hsl.blue : recipe.hsl.magenta; const hslSat=hsl.saturation*.45, hslLum=hsl.luminance*.55; data[i] = Math.max(0,Math.min(255,r + warmth + tint + shadow + high + (r-(g+b)/2)*hslSat/100 + hslLum)); data[i+1] = Math.max(0,Math.min(255,g - tint + shadow + high - hslLum*.15)); data[i+2] = Math.max(0,Math.min(255,b - warmth + shadow + high + (b-(r+g)/2)*hslSat/100 - hslLum*.2)) }
  ctx.putImageData(pixels, 0, 0)
}
