import React from 'react';
import {AbsoluteFill,CanvasImage,interpolate,staticFile,useCurrentFrame,useVideoConfig} from 'remotion';
import {loadFont} from '@remotion/fonts';

loadFont({family:'Inter',url:staticFile('fonts/inter-latin-800-normal.woff2'),weight:'800'});
loadFont({family:'Pashto',url:staticFile('fonts/noto-sans-arabic-arabic-700-normal.woff2'),weight:'700'});
export const ink='#22282d';
export const blue='#2868ba';
export const ps:React.CSSProperties={fontFamily:'Pashto',direction:'rtl',fontWeight:700,lineHeight:1.8};
export const shadow='18px 24px 40px #0000001c, -12px -12px 30px #ffffffdc';
export const clamp={extrapolateLeft:'clamp',extrapolateRight:'clamp'} as const;
export type Word={text:string;startMs:number;endMs:number;timestampMs:number|null;confidence:number|null};

export const Background=({time=0,totalSeconds=256.7575625}:{time?:number;totalSeconds?:number})=><AbsoluteFill style={{background:'#e9ebed',color:ink,fontFamily:'Inter',fontWeight:800}}>
 <CanvasImage src={staticFile('bg/background-clean.jpg')} style={{width:1080,height:1920}}/>
 {[{src:'af-flag',x:-170,y:-160},{src:'fr-flag',x:835,y:1670}].map((f,i)=><div key={f.src} style={{position:'absolute',left:f.x,top:f.y,width:400,height:400,borderRadius:'50%',rotate:`${Math.sin(time/12)*10*(i?-1:1)}deg`,boxShadow:'20px 28px 45px #0003'}}><CanvasImage src={staticFile(`brand/${f.src}.png`)} style={{width:400,height:400,borderRadius:'50%'}}/><div style={{position:'absolute',inset:0,borderRadius:'50%',boxShadow:'inset -18px -24px 35px #0004, inset 6px 6px 15px #fff7'}}/></div>)}
 <div style={{position:'absolute',left:370,top:85,width:600,height:8,borderRadius:8,background:'#cdd3da'}}><div style={{height:8,borderRadius:8,background:blue,width:`${Math.min(time/totalSeconds*100,100)}%`}}/></div>
 <div style={{position:'absolute',left:85,top:1620,fontSize:24,letterSpacing:8,opacity:.25}}>PARO</div>
</AbsoluteFill>;

export const Card=({children,y=460,h=370,x=85,w=900,at=0,style={}}:{children:React.ReactNode;y?:number;h?:number;x?:number;w?:number;at?:number;style?:React.CSSProperties})=>{
 const f=useCurrentFrame();const {fps}=useVideoConfig();
 const opacity=interpolate(f,[at*fps,at*fps+.2*fps],[0,1],clamp);
 return <div data-card style={{position:'absolute',left:x,top:y,width:w,height:h,padding:'34px 40px',boxSizing:'border-box',borderRadius:38,background:'linear-gradient(145deg,#fff,#edeff1)',boxShadow:shadow,display:'flex',flexDirection:'column',justifyContent:'center',alignItems:'center',textAlign:'center',...style}}><div style={{opacity,width:'100%'}}>{children}</div></div>;
};

export const Character=({student=false,pose='point-serious',x=130,w=310}:{student?:boolean;pose?:string;x?:number;w?:number})=>{
 const f=useCurrentFrame();const {fps}=useVideoConfig();
 return <div style={{position:'absolute',left:x,top:1150,width:w,height:370,display:'flex',alignItems:'flex-end',justifyContent:'center',translate:`0px ${Math.sin(f/fps*2)*2}px`}}>
  <div style={{position:'absolute',bottom:0,width:'72%',height:18,borderRadius:'50%',background:'#0002',filter:'blur(8px)'}}/>
  <CanvasImage src={staticFile(`${student?'student':'paro'}/${pose}.png`)} style={{position:'relative',width:'100%',height:'100%',objectFit:'contain',objectPosition:'center bottom'}}/>
 </div>;
};

export const Header=({label,index}:{label:string;index?:number})=><div style={{position:'absolute',left:85,top:260,width:900,display:'flex',alignItems:'center',justifyContent:'space-between',gap:20}}>
 <div style={{...ps,fontSize:42}}>{label}</div>
 {index!==undefined&&<div style={{fontFamily:'Inter',fontSize:30,color:blue,padding:'16px 24px',borderRadius:24,background:'#f9fafb',boxShadow:shadow,whiteSpace:'nowrap'}}>{String(index+1).padStart(2,'0')} <span style={{color:'#8e969d',fontSize:23}}>/ 14</span></div>}
</div>;

export const French=({text,words=[],time,size=104}:{text:string;words?:Word[];time:number;size?:number})=> <div data-fit style={{fontFamily:'Inter',fontWeight:800,fontSize:size,lineHeight:1.3,textAlign:'center',maxWidth:'100%',padding:'0 5px',boxSizing:'border-box'}}>{text.split(/\s+(?![?!.,;:])/).map((part,i)=>{
 const word=words[i];const active=word&&time*1000>=word.startMs&&time*1000<word.endMs;
 const fill=active?interpolate(time*1000,[word.startMs,Math.min(word.startMs+65,word.endMs)],[0,1],clamp):0;
 return <React.Fragment key={i}><span style={{position:'relative',display:'inline-block',whiteSpace:'nowrap'}}><span style={{position:'absolute',inset:'1px -4px',borderRadius:8,background:ink,clipPath:`inset(0 ${(1-fill)*100}% 0 0)`}}/><span style={{position:'relative'}}>{part}</span><span aria-hidden style={{position:'absolute',top:0,left:0,color:'#fff',clipPath:`inset(0 ${(1-fill)*100}% 0 0)`}}>{part}</span></span>{i<text.split(/\s+(?![?!.,;:])/).length-1?' ':''}</React.Fragment>;
 })}</div>;

export const Meaning=({children,size=60}:{children:React.ReactNode;size?:number})=><div data-fit lang="ps" style={{...ps,fontSize:size,color:blue,maxWidth:'100%',marginTop:20}}>{children}</div>;
