const fs=require('node:fs'),path=require('node:path'),cp=require('node:child_process');
const root=path.resolve(process.argv[2]),assets=path.join(root,'assets');
const font="C\\:/Windows/Fonts/segoeui.ttf";
function render(args,out){const r=cp.spawnSync('ffmpeg',['-hide_banner','-loglevel','error','-y',...args,'-frames:v','1','-update','1',out],{encoding:'utf8'});if(r.status!==0)throw Error(r.stderr);}
const title=(text,x,y,size=26)=>"drawtext=fontfile='"+font+"':text='"+text+"':fontcolor=0xe4f1f4:fontsize="+size+":x="+x+":y="+y;
render(['-i',path.join(assets,'slot-00b-start-720p.png'),'-i',path.join(assets,'slot-00b-end-720p.png'),'-filter_complex',
 "[0:v]pad=1280:850:0:76:color=0x0b1a24,"+title('00-B - START - ENTERING FROM THE LEFT',28,22)+","+title('Doors closed - fixed camera - proposed reference',28,810,22)+"[s];"+
 "[1:v]pad=1280:850:0:76:color=0x0b1a24,"+title('00-B - INTENDED END - NEAR THE CENTRE',28,22)+","+title('Still outside - doors remain closed - review pending',28,810,22)+"[e];[s][e]hstack=inputs=2,format=rgb24[out]",
 '-map','[out]','-pix_fmt','rgb24'],path.join(assets,'slot-00b-start-end-board-v0.1.png'));
render(['-i',path.resolve(root,'../assets/lounge-reference.png'),'-i',path.join(assets,'visitor-cutout-proposed-v0.1.png'),'-f','lavfi','-i','color=c=0x0b1a24:s=500x850:r=1:d=1','-filter_complex',
 "[2:v]split=2[b1][b2];[0:v]crop=420:685:1252:242,scale=420:685[original];[1:v]scale=-1:730[visitor];[b1][original]overlay=x=40:y=90:format=rgb,"+title('SOURCE - LOUNGE VISITOR',20,24,24)+"[l];[b2][visitor]overlay=x=6:y=85:format=rgb,"+title('PROPOSED - APPROACH VISITOR',20,24,24)+"[r];[l][r]hstack=inputs=2,format=rgb24[out]",
 '-map','[out]','-pix_fmt','rgb24'],path.join(assets,'visitor-continuity-board-v0.1.png'));
console.log('Created start/end and visitor continuity review boards.');

