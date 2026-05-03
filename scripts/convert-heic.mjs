import { readFile, writeFile } from 'fs/promises'
import convert from 'heic-convert'

const files = [
  { input: 'public/images/training_1.HEIC', output: 'public/images/training_1.jpg' },
  { input: 'public/images/working_process.HEIC', output: 'public/images/working_process.jpg' },
  { input: 'public/images/training_3.HEIC', output: 'public/images/training_3.jpg' },
]

for (const { input, output } of files) {
  console.log(`Converting ${input}...`)
  const buf = await readFile(input)
  const jpg = await convert({ buffer: buf, format: 'JPEG', quality: 0.85 })
  await writeFile(output, Buffer.from(jpg))
  console.log(`  → ${output}`)
}
console.log('Done!')
