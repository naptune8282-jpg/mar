// 윈도우 설치 파일 만들기. 리눅스에서는 wine 없이 제거 프로그램을 꺼내는,
// electron-builder 가 맥에서 쓰는 경로(UninstallerReader)를 그대로 쓴다.
if(process.platform==='linux'){
  const dir=require('path').dirname(require.resolve('app-builder-lib'));
  const m=require(dir+'/util/macosVersion.js');
  if(typeof m.isMacOsCatalina!=='function')throw Error('electron-builder 구조가 바뀌었어요');
  m.isMacOsCatalina=()=>true;
}
const{build,Platform,Arch}=require('electron-builder');
build({targets:Platform.WINDOWS.createTarget('nsis',Arch.x64),publish:'never'}).then(f=>console.log(f.join('\n')),e=>{console.error(e);process.exit(1)});
