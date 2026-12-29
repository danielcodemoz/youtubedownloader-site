// Browser-only example data for recording. No live links, clipboard or native services.
const language = location.search === '?en' ? 'en' : 'pt';
const pt = language === 'pt';
const photos = ['bridge','bay','station'];
const titles = pt
  ? ['Ponte de Maputo ao pôr do sol','À vela em Bazaruto','Estação Central de Maputo']
  : ['Maputo Bridge at sunset','Sailing in Bazaruto','Maputo Central Station'];
const clips = photos.map((id,i)=>{
  const url='https://www.youtube.com/watch?v='+['DemoPonte01','DemoBarco02','DemoMaput03'][i];
  return {id,url,webpageUrl:url,thumbnail:'/samples/'+id+'.webp',title:titles[i],
    duration:[47,68,32][i],uploader:'DanielPro',available:true,selected:true,
    availableQualities:[1080,720,480,360],audioLanguages:[],selectedAudio:null,
    playlistId:null,playlistTitle:null,playlistIndex:null,unavailableReason:null};
});
Object.defineProperty(navigator,'clipboard',{value:{
  readText:async()=>clips.map(v=>v.url).join('\n')
}});
let settings={theme:'dark',language,downloadDirectory:'D:/DanielPro',parallelDownloads:3,
  skipExisting:true,createPlaylistFolder:true,defaultFormat:'mp4',defaultQuality:'best',
  audioOnlyFormat:'mp3',embedMetadata:true,embedThumbnail:true,subtitles:'off',subtitleLanguage:'pt',
  sponsorblockRemove:[],sponsorblockMark:[],authMode:'none',cardGlow:true,cardGlowWidth:'medium'};
const tool={installed:true,version:'',path:null};
let tasks=[];
const events=new Set();
const empty=async()=>[];
export const api={
  getSettings:async()=>settings,saveSettings:async v=>(settings=v),
  getBinaryVersions:async()=>({appVersion:'1.3.0',ffmpeg:tool,ffprobe:tool,ytdlp:tool}),
  appCheckUpdate:async()=>({available:false}),getWatchPaused:async()=>false,
  getQueue:async()=>tasks,peekDeepLinkResults:empty,listWatchedPlaylists:empty,listSchedules:empty,
  ffmpegListJobs:empty,probeAudioLanguages:empty,getDownloadStats:async()=>({files:0,bytes:0}),
  analyzeUrls:async()=>({videos:clips,playlists:[],invalidUrls:[],warnings:[]}),
  startDownloads:async({videos,format,quality})=>(tasks=videos.map((v,i)=>({
    ...v,videoId:v.id,format,quality,status:'downloading',progress:0,speed:3145728,eta:6,
    totalBytes:[19,26,16][i]*1048576,downloadedBytes:0,outputPath:null
  }))),
  getHistory:async()=>tasks.map((task,i)=>({...task,date:'2026-12-29T14:0'+(4-i),filePath:task.outputPath}))
};
window.advanceTour=(p)=>{
  tasks=tasks.map((task,i)=>{
    const progress=Math.min(100,Math.round(p*[1.16,1,1.28][i]));
    const done=progress===100;
    const update={...task,taskId:task.id,progress,downloadedBytes:Math.round(task.totalBytes*progress/100),
      eta:Math.ceil((100-progress)/14),status:done?'completed':'downloading',
      outputPath:done?'D:/DanielPro/'+task.title+'.mp4':null};
    events.forEach(handler=>handler(update));
    return update;
  });
};
const idle=async()=>()=>{};
export const onProgress=async handler=>{events.add(handler);return ()=>events.delete(handler)};
export const onStatus=onProgress,onClipboardUrls=idle,onAppNotice=idle,onWatchNotice=idle,
  onScheduleUpdated=idle,onAnalyzeProgress=idle,onToolJob=idle,onAppUpdateProgress=idle,
  onHotkeyQueued=idle,onDeepLink=idle,invokeCmd=empty;
