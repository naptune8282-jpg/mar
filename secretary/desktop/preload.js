const{contextBridge,ipcRenderer}=require('electron');
contextBridge.exposeInMainWorld('desk',{
  pet:process.argv.includes('--pet'),
  hit:on=>ipcRenderer.send('hit',!!on),
  drag:s=>ipcRenderer.send('drag',String(s)),
  open:()=>ipcRenderer.send('open'),
  menu:()=>ipcRenderer.send('menu'),
});
