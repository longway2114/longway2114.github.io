import {readFileSync,readdirSync,mkdirSync,writeFileSync} from 'node:fs'
import {marked} from 'marked'
const read=p=>readFileSync('src/'+p,'utf8')
const site=JSON.parse(read('site.json'))
const items=['notes','projects'].flatMap(dir=>readdirSync('src/'+dir).filter(f=>f.endsWith('.md')).map(f=>{
 const [,head,body]=read(dir+'/'+f).replaceAll('\r','').match(/^---\n([\s\S]+?)\n---\n([\s\S]*)$/) || []
 if(!head) throw Error('请检查文件开头的 --- '+f)
 const data=Object.fromEntries(head.split('\n').filter(Boolean).map(line=>{
 const i=line.indexOf(':')
 return [line.slice(0,i).trim(),line.slice(i+1).trim().replace(/^"|"$/g,'')]
 }))
 if(!data.title || !/^\d{4}-\d\d-\d\d$/.test(data.date)) throw Error('请检查标题和日期 '+f)
 return {...data,dir,id:dir+'/'+encodeURIComponent(f.slice(0,-3)),html:marked.parse(body)}
})).sort((a,b)=>b.date.localeCompare(a.date))
mkdirSync('dist',{recursive:true})
writeFileSync('dist/index.html',read('index.html').replace('/*DATA*/',()=>JSON.stringify({site,items}).replaceAll('<','\\u003c')))
console.log('Built',items.length)
