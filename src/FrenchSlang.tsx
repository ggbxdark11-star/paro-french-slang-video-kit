import {AbsoluteFill, Sequence, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {Audio} from '@remotion/media';
import {Background, Card, Character, French, Header, Meaning, blue, ink} from './ui';
import timing from './french-slang-timing.json';

type Cue = typeof timing[number];
type TeachingCard = [firstLine: number, french: string, pashto: string];
type Expression = {title: string; bird: string; student: string; cards: TeachingCard[]};

const expressions: Expression[] = [
  {title:'Wesh', bird:'wave', student:'wave', cards:[
    [0,'Wesh !','سلام!'], [4,'Wesh, ça va ?','څه حال دی؟ ښه یې؟'],
    [7,'Ouais, ça va, et toi ?','هو، ښه یم، ته څنګه یې؟'], [10,'Bonjour','په رسمي ځای کې سلام']]},
  {title:'Askip', bird:'eyebrow', student:'speak', cards:[
    [0,'Askip','وایي چې…'], [2,"À ce qu’il paraît…",'وایي چې… یا ظاهراً…'],
    [4,'Askip, il vient demain.','وایي چې هغه سبا راځي.'],
    [7,'Askip, il a acheté une voiture.','وایي چې هغه موټر اخیستی دی.'], [10,'Askip','اورېدلی خبر']]},
  {title:'Le seum', bird:'curious', student:'nervous', cards:[
    [0,'J’ai le seum !','زه خپه یا ناهیلی یم!'], [3,'Oh non ! J’ai le seum !','اوه نه! څومره خپه شوم!'],
    [7,'J’ai le seum !','زه ناهیلی یم!'], [9,'Le seum','خپګان او ناهیلي']]},
  {title:'Une dinguerie', bird:'surprised', student:'happy', cards:[
    [0,'C’est une dinguerie !','دا خو حیرانوونکې خبره ده!'],
    [3,'Wah ! C’est une dinguerie !','واو! دا خو بېخي حیرانوونکی دی!'],
    [6,'Mais c’est une dinguerie !','دا خو عجیبه خبره ده!']]},
  {title:'C’est carré', bird:'point', student:'proud', cards:[
    [0,'C’est carré !','خبره پخه ده!'], [2,'Carré','مربع'], [4,'C’est carré !','هر څه سم دي!'],
    [6,'On se retrouve à 18 heures ?','ماښام شپږ بجې سره ګورو؟'],
    [9,'Ouais, c’est carré !','هو، سمه ده، خبره پخه ده!']]},
  {title:'Chelou', bird:'eyebrow', student:'nervous', cards:[
    [0,'Chelou','عجیب یا مشکوک'], [3,'C’est chelou !','دا خو عجیبه ده!'],
    [7,'Cette histoire est chelou.','دا کیسه عجیبه ده.'], [10,'C’est bizarre.','دا عجیبه ده.']]},
  {title:'Chokbar', bird:'surprised', student:'speak', cards:[
    [0,'Chokbar !','بیخي حیران!'], [3,'Je suis chokbar !','زه خو بیخي حیران شوم!'],
    [7,'Je suis choqué !','زه حیران شوم!'], [9,'Chokbar','د ملګرو تر منځ']]},
  {title:'De ouf', bird:'laugh', student:'happy', cards:[
    [0,'De ouf !','بېخي ډېر!'], [2,'De fou → de ouf','بېخي ډېر'],
    [4,'Ce film est bien de ouf !','دا فلم بېخي ډېر ښه دی!'], [7,'De ouf !','بېخي ډېر!']]},
];

const exchange = [
  ['Wesh, ça va ?', 'څه حال دی؟'],
  ['Ouais, mais j’ai le seum !', 'ښه یم، خو ډېر خپه یم.'],
  ['Pourquoi ?', 'ولې؟'],
  ['J’ai raté mon train !', 'له اورګاډي پاتې شوم!'],
  ['Ah ouais, c’est une dinguerie !', 'دا خو عجیبه خبره ده!'],
];
const quiz = [
  ['J’ai le seum !','زه خپه یا ناهیلی یم!'],
  ['C’est carré !','خبره پخه ده، هر څه سم دي!'],
  ['Askip, il a le seum !','وایي چې هغه خپه یا ناهیلی دی!'],
];
const hook = ['Wesh !','Askip, il a le seum !','C’est une dinguerie !'];
const meanings = ['سلام!','وایي چې هغه خپه دی!','دا خو عجیبه خبره ده!'];
const chapterNames = ['Opening challenge','Everyday French',...expressions.map(e=>e.title),'Two friends at the station','Three questions','Hear it again'];
const chapters = chapterNames.map((name,i)=>({name, cues:timing.filter(c=>c.chapter===i)}));
const countdownSeconds = 3;
const clean = (s:string) => s.replace(/[«»]/g,'').replace(/’/g,"'").trim();

function SlangChapter({cues}:{cues:Cue[]}) {
  const {fps}=useVideoConfig();
  const frame=useCurrentFrame()+cues[0].frame;
  const cue=cues.find(c=>frame<c.frame+c.frames) ?? cues[cues.length-1];
  const {chapter,line}=cue;
  const elapsed=(frame-cue.frame)/fps;
  const expression=expressions[chapter-2];
  let french='', pashto='', label='فرانسوي · پښتو', count='', bird='curious', student='nervous';
  let hookLine=-1, thinking=false, showAnswer=false, friend=-1;

  if ((chapter===0 && line===0) || (chapter===12 && line===1)) {
    const active=cue.words.filter(w=>elapsed*1000>=w.startMs).length;
    hookLine=active<=1?0:active<=6?1:2;
    bird=chapter===0?'surprised':'point'; student=chapter===0?'nervous':'proud';
    label=chapter===0?'فرانسوي · پښتو':'یو ځل بیا یې واوره';
  } else if (chapter===0) {
    french=line===1?'Du français ?':'Tu as compris ?';
    pashto=line===1?'دا فرانسوي ده، که بله ژبه؟':'دا ویډیو ستا لپاره ده!';
  } else if (chapter===1) {
    const setup=[
      ['Tu parles français…','خو د ملګرو په خبرو پوهېږې؟'],
      ['Entre amis','هغه کلمې چې په کتاب کې لږ وینې'],
      ['8 expressions','د ملګرو د خبرو اته اصطلاحات'],
      ['Écoute bien…','په پای کې به هماغه جمله بیا واورو!'],
    ];
    [french,pashto]=setup[line]; bird='point-serious'; student=line===1?'book':'speak';
  } else if (expression) {
    const card=expression.cards.filter(([first])=>line>=first).slice(-1)[0];
    [,french,pashto]=card;
    label='د ملګرو فرانسوي'; count=(chapter-1)+' / 8'; bird=expression.bird; student=expression.student;
    if (line===0) bird='point-serious';
    if (chapter===4 && line>=3 && line<7) student='suitcase';
  } else if (chapter===10) {
    label='د دوو ملګرو خبرې';
    if (line>=1 && line<=5 || line>=7 && line<=11) {
      const turn=line<=5?line-1:line-7;
      [french,pashto]=exchange[turn]; friend=turn%2;
      if (line<=5) pashto='';
    } else {
      french=line===0?'Entre amis':'Tu as compris !'; pashto=line===0?'د دوو ملګرو خبرې':'خبره ډېره اسانه وه!';
      bird='smile'; student='suitcase';
    }
  } else if (chapter===11) {
    label='اوس ستا وار دی!';
    if (line>0 && line<13) {
      const q=Math.floor((line-1)/4);
      count=(q+1)+' / 3'; french=quiz[q][0]; showAnswer=line%4===0;
      thinking=cue.hold>0; pashto=showAnswer?quiz[q][1]:'دا څه معنا لري؟';
      bird=showAnswer?'smile':'think'; student=showAnswer?'proud':'nervous';
    } else {
      french=line===0?'À toi !':'Bravo !'; pashto=line===0?'څه دې زده کړل؟':'آفرین!'; bird='wave'; student='proud';
    }
  } else {
    const ending: Record<number,string[]> = {
      0:['Encore une fois…','د شروع جمله بیا واوره.'], 2:['Tu as compris !','اوس خو پرې پوه شوې، سمه ده؟'],
      3:['PARO','د نورو فرانسوي خبرو لپاره پارو فالو کړه.'],
      4:['Et toi ?','کومه کلمه دې مخکې اورېدلې وه؟ په کمنټ کې یې ولیکه.'],
    };
    [french,pashto]=ending[line]; bird='wave'; student='proud';
  }
  const words=clean(cue.text)===clean(french)?cue.words.map(w=>({...w,timestampMs:null,confidence:null})):undefined;
  const remaining=Math.ceil((cue.frames-(frame-cue.frame))/fps);
  return <AbsoluteFill>
    <Header label={label}/>
    {count && <div style={{position:'absolute',right:99,top:282,fontSize:34,color:blue}}>{count}</div>}
    <Card y={450} h={480} at={(cue.frame-cues[0].frame)/fps}>
      {hookLine>=0 ? <div style={{width:'100%'}}>
        {hook.map((phrase,i)=><div key={phrase} style={{fontSize:66,lineHeight:1.28,color:i===hookLine?blue:ink,
          opacity:i>hookLine?.35:1}}>{phrase}</div>)}
        {chapter===12 && <Meaning size={51}>{meanings[hookLine]}</Meaning>}
      </div> : <>
        <French text={french} size={french.length>26?69:french.length>17?79:french.length>11?89:106} words={words} time={elapsed}/>
        {pashto && <Meaning size={pashto.length>39?45:pashto.length>26?54:64}>{pashto}</Meaning>}
        {thinking && <div style={{display:'flex',gap:15,marginTop:22}}>{Array.from({length:countdownSeconds},(_,i)=>
          <div key={i} style={{width:18,height:18,borderRadius:'50%',background:i<remaining?blue:'#d8e0e8'}}/>)}</div>}
      </>}
    </Card>
    {friend>=0 ? <>
      <Character student pose="friend" x={145} w={260}/><Character student pose="suitcase" x={655} w={220}/>
      <div style={{position:'absolute',top:1080,left:friend===0?215:700,color:blue,fontSize:35}}>● ● ●</div>
    </> : <><Character pose={bird} x={145}/><Character student pose={student} x={665} w={205}/></>}
  </AbsoluteFill>;
}

export function FrenchSlang() {
  const frame=useCurrentFrame();
  const {fps,durationInFrames}=useVideoConfig();
  return <AbsoluteFill style={{fontFamily:'Inter',fontWeight:800,color:ink}}>
    <Background time={frame/fps} totalSeconds={durationInFrames/fps}/>
    {chapters.map(({name,cues},i)=><Sequence key={name} name={name} from={cues[0].frame}
      durationInFrames={(chapters[i+1]?.cues[0].frame ?? durationInFrames)-cues[0].frame} premountFor={fps}>
      <SlangChapter cues={cues}/>
    </Sequence>)}
    <Audio name="Nico · French and Pashto" src={staticFile('vo/french-slang-nico-continuous.wav')} premountFor={fps}/>
  </AbsoluteFill>;
}
