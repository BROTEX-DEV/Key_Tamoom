import { cp, mkdir, rm } from 'node:fs/promises';
const root=new URL('../',import.meta.url);const out=new URL('../www/',import.meta.url);
await rm(out,{recursive:true,force:true});await mkdir(out,{recursive:true});
for(const name of ['index.html','calendar.html','settings.html','tasks.html','home.html','manifest.webmanifest','sw.js','icon.svg','css','js']) await cp(new URL(name,root),new URL(name,out),{recursive:true});
console.log('Web app prepared in www/');