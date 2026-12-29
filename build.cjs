const fs=require('node:fs')
if(process.argv.includes('--public')){let c=Function(fs.readFileSync(__dirname+'/src/config.js','utf8')+';return config')();if(!/^https:\/\/max\.ru\/u\/[a-zA-Z0-9_-]+$/.test(c.maxUrl||''))throw Error('Добавьте контакт Зои')}
fs.cpSync(__dirname+'/src',__dirname+'/dist',{recursive:true})
