// 웹앱(../index.html)을 앱에 넣을 수 있게 app/ 으로 옮긴다. 글꼴도 함께 담아 인터넷 없이 동작한다.
const fs=require('fs'),path=require('path');
const out=path.join(__dirname,'app');
fs.rmSync(out,{recursive:true,force:true});
fs.mkdirSync(path.join(out,'files'),{recursive:true});
let css='';
for(const[pkg,ws]of[['jua',['400']],['ibm-plex-sans-kr',['400','600']]]){
  const d=path.join(__dirname,'node_modules/@fontsource',pkg);
  for(const w of ws)css+=fs.readFileSync(path.join(d,w+'.css'),'utf8').replace(/,\s*url\([^)]*\.woff\)\s*format\('woff'\)/g,'');
  fs.copyFileSync(path.join(d,'LICENSE'),path.join(out,'LICENSE-'+pkg+'.txt'));
}
for(const[,f]of css.matchAll(/url\(\.\/files\/([^)]+)\)/g))
  fs.copyFileSync(path.join(__dirname,'node_modules/@fontsource',f.startsWith('jua')?'jua':'ibm-plex-sans-kr','files',f),path.join(out,'files',f));
fs.writeFileSync(path.join(out,'fonts.css'),css);
const html=fs.readFileSync(path.join(__dirname,'../index.html'),'utf8');
const link=/<link rel="stylesheet" href="https:\/\/fonts\.googleapis[^>]*>/;
if(!link.test(html))throw Error('글꼴 링크를 찾지 못했어요');
fs.writeFileSync(path.join(out,'index.html'),html.replace(link,`<meta http-equiv="Content-Security-Policy" content="default-src 'self' data: 'unsafe-inline'; connect-src 'none'">\n<link rel="stylesheet" href="fonts.css">`));
fs.copyFileSync(path.join(__dirname,'icon.png'),path.join(out,'icon.png'));
