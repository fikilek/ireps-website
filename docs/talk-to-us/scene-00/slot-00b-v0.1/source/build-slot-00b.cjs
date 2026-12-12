const fs=require('node:fs'),path=require('node:path'),cp=require('node:child_process'),crypto=require('node:crypto');
const root=path.resolve(process.argv[2]||path.join(__dirname,'..'));
const assets=path.join(root,'assets'),generated=path.join(root,'generated'),work=path.join(root,'source');
for(const d of [assets,generated,work])fs.mkdirSync(d,{recursive:true});
const width=1672,height=941;
const entrance=path.resolve(root,'../assets/glass-entrance-reference.png');
const official=path.resolve(root,'../assets/official-logo.png');
const clean=path.join(generated,'entrance-logo-removal-native.png');
const visitor=path.join(generated,'visitor-native.png');
function ff(args,input){const r=cp.spawnSync('ffmpeg',['-hide_banner','-loglevel','error','-y',...args],{encoding:'buffer',input,maxBuffer:40*1024*1024});if(r.status!==0)throw Error(r.stderr.toString());return r.stdout;}
function image(args,out){ff([...args,'-frames:v','1','-update','1',out]);}
function sha(file){return crypto.createHash('sha256').update(fs.readFileSync(file)).digest('hex');}
const mask=Buffer.alloc(width*height);
function rect(x,y,w,h,feather=8,topFeather=true){
 for(let py=y;py<y+h;py++)for(let px=x;px<x+w;px++){
  const edge=Math.min((px-x)/feather,(x+w-1-px)/feather,(y+h-1-py)/feather,topFeather?(py-y)/feather:1,1);
  mask[py*width+px]=Math.max(mask[py*width+px],Math.round(255*Math.max(0,edge)));
 }
}
rect(630,0,580,216,8,false);rect(1160,417,151,101,6,true);
const pgm=path.join(work,'branding-footprints.pgm');
fs.writeFileSync(pgm,Buffer.concat([Buffer.from('P5\n'+width+' '+height+'\n255\n'),mask]));
image(['-i',pgm,'-pix_fmt','gray'],path.join(assets,'branding-footprints.png'));
const patched=path.join(work,'entrance-patched.png');
image(['-i',entrance,'-i',clean,'-i',pgm,'-filter_complex','[0:v]format=gbrp[o];[1:v]format=gbrp[c];[2:v]format=gray[m];[o][c][m]maskedmerge=planes=7,format=rgb24[out]','-map','[out]','-pix_fmt','rgb24'],patched);
const master=path.join(assets,'entrance-clean-official-v0.1.png');
image(['-i',patched,'-i',official,'-filter_complex',
 "[0:v]format=gbrp[b];[1:v]split=2[h][w];[h]scale=-1:190:flags=lanczos,pad=1672:941:852:0:color=black,format=gbrp[hl];[w]scale=-1:84:flags=lanczos,pad=1672:941:1200:426:color=black,format=gbrp[wl];[b][hl]blend=all_mode=screen[b1];[b1][wl]blend=all_mode=screen,format=rgb24[out]",
 '-map','[out]','-pix_fmt','rgb24'],master);
const matte=path.join(assets,'visitor-cutout-proposed-v0.1.png');
image(['-i',visitor,'-vf',"format=rgba,lut=a='if(gt(val,240),255,if(lt(val,32),0,255*pow((val-32)/208,2)))'",'-pix_fmt','rgba'],matte);
const placements={
 start:{x:-180,y:270,h:660,foot:[99,897],description:'Visitor beginning to enter from the left edge; doors closed.'},
 end:{x:700,y:325,h:550,foot:[933,847],description:'Visitor near entrance centre, still outside the closed doors.'}
};
for(const [name,p] of Object.entries(placements)){
 const out=path.join(assets,'slot-00b-'+name+'-proposed-v0.1.png');
 const shadow=Buffer.alloc(width*height*4);const rx=38*p.h/550,ry=6*p.h/550;
 for(let y=Math.max(0,Math.floor(p.foot[1]-ry*3));y<Math.min(height,p.foot[1]+ry*3);y++)for(let x=Math.max(0,Math.floor(p.foot[0]-rx*3));x<Math.min(width,p.foot[0]+rx*3);x++)shadow[(y*width+x)*4+3]=Math.round(105*Math.exp(-2*(((x-p.foot[0])/rx)**2+((y-p.foot[1])/ry)**2)));
 const shadowPath=path.join(assets,'contact-shadow-'+name+'.png');
 ff(['-f','rawvideo','-pixel_format','rgba','-video_size',width+'x'+height,'-i','pipe:0','-frames:v','1','-update','1',shadowPath],shadow);
 image(['-i',master,'-i',matte,'-i',shadowPath,'-filter_complex',
 '[0:v][2:v]overlay=format=rgb:alpha=straight[s];[1:v]scale=-1:'+p.h+':flags=lanczos[v];[s][v]overlay=x='+p.x+':y='+p.y+':format=rgb:alpha=straight,format=rgb24[out]',
 '-map','[out]','-pix_fmt','rgb24'],out);
 image(['-i',out,'-vf','scale=1280:720:flags=lanczos','-pix_fmt','rgb24'],path.join(assets,'slot-00b-'+name+'-720p.png'));
}
function raw(file){return ff(['-i',file,'-frames:v','1','-f','rawvideo','-pix_fmt','rgb24','pipe:1']);}
const a=raw(entrance),b=raw(master);
let unmasked=0,changed=0;
for(let i=0;i<mask.length;i++)if(mask[i]===0){
 const x=i%width,y=Math.floor(i/width);
 const inLogo=(x>=852&&x<987&&y<190)||(x>=1200&&x<1260&&y>=426&&y<510);
 if(inLogo)continue;
 unmasked++;if(a[i*3]!==b[i*3]||a[i*3+1]!==b[i*3+1]||a[i*3+2]!==b[i*3+2])changed++;
}
if(changed)throw Error('Background changed outside branding footprints: '+changed);
const referenceChecks={};
for(const [name,p] of Object.entries(placements)){
 const frame=raw(path.join(assets,'slot-00b-'+name+'-proposed-v0.1.png'));
 const sw=Math.round(1024*p.h/1536),rx=38*p.h/550,ry=6*p.h/550;let checked=0,different=0;
 for(let y=0;y<height;y++)for(let x=0;x<width;x++){
  const actor=x>=p.x&&x<p.x+sw&&y>=p.y&&y<p.y+p.h;
  const shadow=Math.abs(x-p.foot[0])<=rx*3+1&&Math.abs(y-p.foot[1])<=ry*3+1;
  if(actor||shadow)continue;const i=(y*width+x)*3;checked++;
  if(frame[i]!==b[i]||frame[i+1]!==b[i+1]||frame[i+2]!==b[i+2])different++;
 }
 if(different)throw Error('Reference background differs: '+name+' '+different);
 referenceChecks[name]={pixels_checked_outside_actor_and_shadow:checked,changed_pixels: different};
}
const sourceReport={scope:'Static Slot 00-B composition references only',width,height,background_pixels_tested:unmasked,background_pixels_changed_outside_branding:changed,
 placements,reference_composition_checks:referenceChecks,master_sha256:sha(master),source_entrance_sha256:sha(entrance),official_source_sha256:sha(official),
 note:'Official artwork is directly composited from the source asset. Both reference compositions reuse this identical master. The generated logo-removal image is sampled only inside two masked branding footprints. The native visitor is retained unchanged separately; a derived alpha matte suppresses exterior haze. No video was generated.'};
fs.writeFileSync(path.join(root,'composition-verification.json'),JSON.stringify(sourceReport,null,2)+'\n');
fs.unlinkSync(pgm);fs.unlinkSync(patched);
console.log(JSON.stringify(sourceReport,null,2));

