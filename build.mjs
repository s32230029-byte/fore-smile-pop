import { build } from 'esbuild'
import { writeFile, readFile } from 'node:fs/promises'
import { createServer } from 'node:http'
const r = await build({
  entryPoints:['Moment.jsx'], bundle:true, minify:true, legalComments:'inline',
  format:'iife', target:'es2020', write:false, outfile:'dist/app.js',
  jsx:'automatic', define:{'process.env.NODE_ENV':'"production"'},
  loader:{'.png':'dataurl', '.jpg':'dataurl', '.svg':'dataurl'}
})
const part = ext => r.outputFiles.find(f=>f.path.endsWith(ext)).text
const page = '<!doctype html><html lang="id"><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover"><meta name="theme-color" content="#f8f4e9"><meta name="description" content="Jelajahi gerai dua lantai Fore Coffee, billboard digital, QR dan gelas personal dalam 3D."><meta property="og:title" content="Sip Fore, Smile More · Fore Coffee 3D"><meta property="og:description" content="Fasad dua lantai, billboard digital dan gelas personal dalam satu tur 3D."><meta property="og:image" content="https://s32230029-byte.github.io/fore-smile-pop/preview.png"><meta property="og:url" content="https://s32230029-byte.github.io/fore-smile-pop/"><meta property="og:type" content="website"><link rel="icon" href="data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 36 36%22%3E%3Ccircle cx=%2218%22 cy=%2218%22 r=%2217%22 fill=%22%23ffcc45%22/%3E%3Cpath d=%22M10 21 Q18 31 26 21 M13 12v3 M23 12v3%22 fill=%22none%22 stroke=%22%23202b24%22 stroke-linecap=%22round%22 stroke-width=%223%22/%3E%3C/svg%3E"><title>Fore Coffee • Sip Fore, Smile More</title><style>'+part('.css')+'</style><body><div id="root"><div style="position:fixed;inset:0;display:grid;place-content:center;text-align:center;color:#124537;background:#f8f4e9"><strong>Sip Fore, Smile More</strong><p>Menyiapkan gerai 3D…</p><noscript>Aktifkan JavaScript untuk menjelajahi gerai.</noscript></div></div><script>'+part('.js').split('</script').join('<\\/script')+'</script></body></html>'
await writeFile('index.html', page)
console.log('index.html • '+Math.round(page.length/1024)+' KiB')
if(process.argv.includes('--serve')){
  createServer(async (req,res)=>{
    res.writeHead(200, {'Content-Type':'text/html;charset=utf-8'})
    res.end(await readFile('index.html'))
  }).listen(5173,'127.0.0.1',()=>console.log('http://127.0.0.1:5173'))
}
