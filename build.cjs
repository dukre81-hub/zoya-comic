const fs=require('node:fs')
if(process.argv.includes('--public')){let c=Function(fs.readFileSync(__dirname+'/src/config.js','utf8')+';return config')();if(!/^@?[a-z0-9_]+$/i.test(c.telegramUsername||''))throw Error('Добавьте контакт Зои')}
fs.cpSync(__dirname+'/src',__dirname+'/dist',{recursive:true})
