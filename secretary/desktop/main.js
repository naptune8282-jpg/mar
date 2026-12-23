const{app,BrowserWindow,Tray,Menu,ipcMain,screen,protocol,net,session,nativeImage}=require('electron');
const fs=require('fs'),path=require('path'),{pathToFileURL}=require('url');

const ROOT=path.join(__dirname,'app'), HOME='app://puppy/index.html', WIN=process.platform==='win32';
const SIZE={small:[200,196],normal:[280,274],large:[380,372]};
protocol.registerSchemesAsPrivileged([{scheme:'app',privileges:{standard:true,secure:true,supportFetchAPI:true}}]);
if(!app.requestSingleInstanceLock())app.exit(0);
app.setAppUserModelId('kr.puppy.secretary');

let pet,card,tray,grab,cfg={size:'normal',top:true,opacity:1,x:null,y:null};
const file=()=>path.join(app.getPath('userData'),'desktop.json');
const save=()=>{try{fs.writeFileSync(file(),JSON.stringify(cfg))}catch{}};

/* 저장한 자리가 지금 모니터 밖이면 시계 위로 돌아온다 */
function place(){
  const[w,h]=SIZE[cfg.size];
  let{x,y}=cfg;
  const ok=x!==null&&screen.getAllDisplays().some(({workArea:a})=>x+w/2>=a.x&&x+w/2<=a.x+a.width&&y+h/2>=a.y&&y+h/2<=a.y+a.height);
  if(!ok){const a=screen.getPrimaryDisplay().workArea;x=a.x+a.width-w-12;y=a.y+a.height-h}
  return{x:Math.round(x),y:Math.round(y),width:w,height:h};
}
const web=isPet=>({preload:path.join(__dirname,'preload.js'),additionalArguments:isPet?['--pet']:[],contextIsolation:true,sandbox:true,spellcheck:false,backgroundThrottling:!isPet});

function makePet(){
  pet=new BrowserWindow({...place(),title:'강아지 비서',icon:path.join(ROOT,'icon.png'),frame:false,transparent:true,backgroundColor:'#00000000',resizable:false,maximizable:false,minimizable:false,fullscreenable:false,skipTaskbar:true,hasShadow:false,show:false,webPreferences:web(true)});
  pet.setAlwaysOnTop(cfg.top,'screen-saver');
  pet.setOpacity(cfg.opacity);
  pet.once('ready-to-show',()=>pet.showInactive());
  pet.on('session-end',()=>session.defaultSession.flushStorageData());
  pet.on('closed',()=>pet=null);
  pet.loadURL(HOME);
}
function openCard(){
  if(card){if(card.isMinimized())card.restore();card.show();card.focus();return}
  const a=screen.getDisplayMatching(pet?pet.getBounds():place()).workArea, w=Math.min(460,a.width), h=Math.min(780,a.height);
  card=new BrowserWindow({width:w,height:h,x:Math.round(a.x+a.width-w-(a.width>900?310:0)),y:Math.round(a.y+a.height-h),minWidth:360,minHeight:420,title:'강아지 비서',icon:path.join(ROOT,'icon.png'),autoHideMenuBar:true,backgroundColor:'#14395f',webPreferences:web(false)});
  card.setMenu(null);
  card.on('closed',()=>{card=null;session.defaultSession.flushStorageData()});
  card.loadURL(HOME);
}
const setCfg=v=>{Object.assign(cfg,v);save();if(!pet)return;pet.setAlwaysOnTop(cfg.top,'screen-saver');pet.setOpacity(cfg.opacity);pet.setBounds(place());tray?.setContextMenu(menu())};
function menu(){
  const radio=(k,list)=>list.map(([label,v])=>({label,type:'radio',checked:cfg[k]===v,click:()=>setCfg({[k]:v})}));
  return Menu.buildFromTemplate([
    {label:'비서 카드 열기',click:openCard},
    {type:'separator'},
    {label:'크기',submenu:radio('size',[['작게','small'],['보통','normal'],['크게','large']])},
    {label:'투명도',submenu:radio('opacity',[['또렷하게',1],['조금 비치게',.8],['많이 비치게',.55]])},
    {label:'항상 위에',type:'checkbox',checked:cfg.top,click:i=>setCfg({top:i.checked})},
    {label:'시계 위로 돌아오기',click:()=>setCfg({x:null,y:null})},
    ...(app.isPackaged&&WIN?[{label:'윈도우 켤 때 자동 실행',type:'checkbox',checked:app.getLoginItemSettings().openAtLogin,click:i=>{app.setLoginItemSettings({openAtLogin:i.checked});tray?.setContextMenu(menu())}}]:[]),
    {type:'separator'},
    {label:'끝내기',click:()=>app.quit()},
  ]);
}

app.on('second-instance',openCard);
app.on('window-all-closed',()=>{});
app.on('before-quit',()=>session.defaultSession.flushStorageData());
/* 밖으로 나가는 창과 이동은 모두 막는다 */
app.on('web-contents-created',(_,c)=>{c.setWindowOpenHandler(()=>({action:'deny'}));c.on('will-navigate',(e,u)=>{if(!u.startsWith('app://puppy/'))e.preventDefault()})});

app.whenReady().then(()=>{
  try{const c=JSON.parse(fs.readFileSync(file(),'utf8'));
    if(SIZE[c.size])cfg.size=c.size;if(typeof c.top==='boolean')cfg.top=c.top;if([1,.8,.55].includes(c.opacity))cfg.opacity=c.opacity;
    if(Number.isFinite(c.x)&&Number.isFinite(c.y)){cfg.x=c.x;cfg.y=c.y}}catch{}
  protocol.handle('app',r=>{
    const p=path.normalize(path.join(ROOT,decodeURIComponent(new URL(r.url).pathname)));
    return p.startsWith(ROOT+path.sep)?net.fetch(pathToFileURL(p).toString()):new Response('',{status:404});
  });
  session.defaultSession.webRequest.onBeforeRequest({urls:['http://*/*','https://*/*','ws://*/*','wss://*/*']},(_,cb)=>cb({cancel:true}));
  session.defaultSession.setPermissionRequestHandler((wc,p,cb)=>cb(p==='clipboard-sanitized-write'));
  makePet();
  tray=new Tray(nativeImage.createFromPath(path.join(ROOT,'icon.png')).resize({width:32,height:32}));
  tray.setToolTip('강아지 비서');tray.setContextMenu(menu());tray.on('click',openCard);
  screen.on('display-metrics-changed',()=>pet?.setBounds(place()));
  screen.on('display-removed',()=>pet?.setBounds(place()));
});

const fromPet=e=>pet&&e.sender===pet.webContents;
/* 강아지가 없는 투명한 곳은 클릭이 뒤 창으로 지나간다 (윈도우 전용 기능) */
ipcMain.on('hit',(e,on)=>{if(fromPet(e)&&WIN)pet.setIgnoreMouseEvents(!on,{forward:true})});
ipcMain.on('drag',(e,s)=>{
  if(!fromPet(e))return;
  const c=screen.getCursorScreenPoint();
  if(s==='start'){const b=pet.getBounds();grab={dx:c.x-b.x,dy:c.y-b.y}}
  else if(grab){const[width,height]=SIZE[cfg.size];cfg.x=c.x-grab.dx;cfg.y=c.y-grab.dy;pet.setBounds({x:cfg.x,y:cfg.y,width,height});if(s==='end'){grab=null;save()}}
});
ipcMain.on('open',e=>{if(fromPet(e))openCard()});
ipcMain.on('menu',e=>{if(fromPet(e))menu().popup({window:pet})});
