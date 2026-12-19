const fs=require('fs')
fs.writeFileSync('index.html',fs.readFileSync('demo','utf8').replace('MOTOR',fs.readFileSync('motor.js','utf8').replaceAll('export ','')).replace('DATA','data:image/webp;base64,'+fs.readFileSync('poses.webp').toString('base64')))
