'use strict';
const $=id=>document.getElementById(id);
const math=window.StudioScale;
const ka={
category:'არქიტექტურული ნახაზის ინსტრუმენტები',title:'იპოვე სწორი მასშტაბი.',lead:'გარდაქმენი ზომები, დაგეგმე ნახაზის ფურცელი და შექმენი გრაფიკული მასშტაბი.',
convertTab:'მასშტაბის კალკულატორი',fitTab:'ფურცლის დაგეგმვა',barTab:'გრაფიკული მასშტაბი',
convertHeading:'ზომების გარდაქმნა',convertSub:'გადაიყვანე რეალური ზომა ნახაზის ზომაში ან პირიქით.',direction:'გარდაქმნის მიმართულება',realPaper:'რეალური ზომა → ნახაზი',paperReal:'ნახაზი → რეალური ზომა',length:'სიგრძე',unit:'ერთეული',scale:'მასშტაბი 1 : n',resultUnit:'შედეგის ერთეული',converted:'გარდაქმნილი სიგრძე',notPhysical:'დიაგრამა მხოლოდ საილუსტრაციოა.',copy:'შედეგის კოპირება',
fitHeading:'შეარჩიე ფურცლის მასშტაბი',fitSub:'შეიყვანე ნახაზის რეალური საერთო ზომები, აირჩიე ფურცელი და შეამოწმე თავსებადობა.',width:'რეალური სიგანე (მ)',height:'რეალური სიმაღლე (მ)',paper:'ფურცელი',orientation:'ორიენტაცია',landscape:'ჰორიზონტალური',portrait:'ვერტიკალური',margin:'კიდის დაშორება (მმ)',testScale:'შესამოწმებელი მასშტაბი 1 : n',fitHint:'დატოვე დამატებითი ადგილი ზომებისთვის, სათაურებისა და სხვა ელემენტებისთვის.',recommended:'რეკომენდებული მასშტაბი',useScale:'გამოიყენე შეთავაზება',
barHeading:'გრაფიკული მასშტაბის შექმნა',barSub:'შექმენი ვექტორული გრაფიკული მასშტაბი შენი არქიტექტურული ნახაზისთვის.',distance:'რეალური მანძილი (მ)',segments:'დანაყოფები',barHint:'ფაილის ზომები მილიმეტრებშია. შემოიტანე ან დაბეჭდე 100%-ზე და გადაამოწმე მასშტაბის სიგრძე.',physicalLength:'დაბეჭდილი მასშტაბის მოსალოდნელი სიგრძე',download:'ვექტორის ჩამოტვირთვა (SVG)',footer:'სტუდენტებისა და დიზაინერებისთვის. მუშაობს ბრაუზერში, რეგისტრაციის გარეშე. გადაამოწმე საბოლოო ბეჭდვის მასშტაბი.'
};
const en={};document.querySelectorAll('[data-i]').forEach(el=>{en[el.dataset.i]=el.textContent});
let language='en',currentResult='',currentNumericResult=null,fitResult=null,barResult=null;
const t=(enText,kaText)=>language==='ka'?kaText:enText;
const n=id=>$(id).value.trim()===''?NaN:Number($(id).value);
const fmt=x=>Number.isFinite(x)?new Intl.NumberFormat('en-US',{maximumSignificantDigits:8,useGrouping:false}).format(x):'—';
const unit=u=>language==='ka'?({m:'მ',cm:'სმ',mm:'მმ'}[u]||u):u;
const dim=(w,h)=>fmt(w)+' × '+fmt(h)+' '+unit('mm');
function setLanguage(lang){
  language=lang;
  document.documentElement.lang=lang;
  $('en').setAttribute('aria-pressed',String(lang==='en'));$('ka').setAttribute('aria-pressed',String(lang==='ka'));
  document.querySelectorAll('[data-i]').forEach(el=>{el.textContent=(lang==='ka'?ka:en)[el.dataset.i]||en[el.dataset.i]});
  document.querySelectorAll('#unit option,#outUnit option').forEach(el=>el.textContent=unit(el.value));
  $('copyStatus').textContent='';
  renderAll();
}
$('en').addEventListener('click',()=>setLanguage('en'));$('ka').addEventListener('click',()=>setLanguage('ka'));
document.querySelectorAll('.tab').forEach(btn=>btn.addEventListener('click',()=>{
  document.querySelectorAll('.tab').forEach(b=>{b.classList.toggle('active',b===btn);b.setAttribute('aria-pressed',String(b===btn))});
  document.querySelectorAll('.tool').forEach(el=>el.hidden=el.id!==btn.dataset.panel);
  renderAll();
}));
function renderConversion(){
  const amount=n('amount'),ratio=n('ratio'),dir=$('direction').value,inUnit=$('unit').value,outUnit=$('outUnit').value;
  const result=math.convert(amount,inUnit,outUnit,ratio,dir);
  currentNumericResult=result;
  currentResult=result===null?'':fmt(result)+' '+unit(outUnit);
  $('convertedValue').textContent=currentResult||'—';
  $('formula').textContent=result===null?t('Enter a positive length and scale.','შეიყვანე დადებითი სიგრძე და მასშტაბი.'):fmt(amount)+' '+unit(inUnit)+' · 1:'+fmt(ratio)+' → '+currentResult;
  $('measured').textContent=currentResult||'—';
  $('copy').disabled=result===null;
  document.querySelectorAll('#quick button').forEach(b=>b.classList.toggle('selected',Number(b.dataset.scale)===ratio));
}
[20,50,100,200,500].forEach(v=>{let b=document.createElement('button');b.type='button';b.textContent='1:'+v;b.dataset.scale=v;b.addEventListener('click',()=>{$('ratio').value=v;renderConversion()});$('quick').append(b)});
$('direction').addEventListener('change',()=>{
  const inputUnit=$('unit').value,outputUnit=$('outUnit').value;
  if(currentNumericResult!==null){$('amount').value=currentNumericResult;$('unit').value=outputUnit;$('outUnit').value=inputUnit;}
  $('copyStatus').textContent='';renderConversion();
});
['amount','unit','outUnit','ratio'].forEach(id=>{$(id).addEventListener('input',()=>{$('copyStatus').textContent='';renderConversion()})});
$('copy').addEventListener('click',async()=>{
  try{await navigator.clipboard.writeText(currentResult);$('copyStatus').textContent=t('Copied to clipboard.','დაკოპირებულია.')}
  catch{const node=document.createElement('textarea');node.value=currentResult;document.body.append(node);node.select();let ok=false;try{ok=document.execCommand('copy')}catch{}node.remove();$('copyStatus').textContent=ok?t('Copied to clipboard.','დაკოპირებულია.'):t('Copy manually: ','დააკოპირე ხელით: ')+currentResult}
});
function renderFit(){
  fitResult=math.fitSheet(n('widthM'),n('heightM'),$('paper').value,$('orientation').value,n('margin'),n('sheetScale'));
  $('useScale').disabled=!fitResult;
  if(!fitResult){$('recommendedValue').textContent='—';$('fitDimensions').textContent=t('Check your dimensions, margin and scale.','გადაამოწმე ზომები, კიდის დაშორება და მასშტაბი.');$('sheet').style.display='none';$('fitStatus').textContent='';$('fitSpace').textContent='';return;}
  const f=fitResult;$('sheet').style.display='block';$('recommendedValue').textContent='1:'+fmt(f.recommended);
  $('fitDimensions').textContent=t('Usable area: ','გამოსაყენებელი ზონა: ')+dim(f.innerW,f.innerH);
  const factor=Math.min(290/f.w,182/f.h),margin=n('margin');
  const p=$('sheet'),inner=$('innerPaper'),drawing=$('drawingBox');
  p.style.width=(f.w*factor)+'px';p.style.height=(f.h*factor)+'px';
  Object.assign(inner.style,{left:(margin/f.w*100)+'%',right:(margin/f.w*100)+'%',top:(margin/f.h*100)+'%',bottom:(margin/f.h*100)+'%'});
  Object.assign(drawing.style,{width:Math.min(f.drawingW/f.innerW*100,2000)+'%',height:Math.min(f.drawingH/f.innerH*100,2000)+'%'});
  drawing.classList.toggle('overflow',!f.fits);
  $('fitStatus').textContent=f.fits?t('Fits at 1:','ეტევა მასშტაბში 1:')+fmt(n('sheetScale')):t('Does not fit at 1:','არ ეტევა მასშტაბში 1:')+fmt(n('sheetScale'));
  $('fitStatus').style.color=f.fits?'#31593a':'#963d2b';
  $('fitSpace').textContent=t('Drawing: ','ნახაზი: ')+dim(f.drawingW,f.drawingH);
}
['widthM','heightM','paper','orientation','margin','sheetScale'].forEach(id=>$(id).addEventListener('input',renderFit));
$('useScale').addEventListener('click',()=>{if(fitResult){$('sheetScale').value=fitResult.recommended;renderFit()}});
function renderBar(){
  barResult=math.scaleBar(n('barScale'),n('meters'),n('segments'));const preview=$('barPreview');preview.replaceChildren();
  $('downloadBar').disabled=!barResult;
  if(!barResult){$('barValue').textContent='—';$('barCaption').textContent=t('Choose a positive scale and distance. Printed length must be 10–500 mm.','აირჩიე დადებითი მასშტაბი და მანძილი. დასაბეჭდი მასშტაბის სიგრძე უნდა იყოს 10–500 მმ.');preview.classList.add('empty');preview.textContent=t('No valid scale bar to preview.','გრაფიკული მასშტაბის ჩვენება შეუძლებელია.');return;}
  preview.classList.remove('empty');
  const b=barResult;$('barValue').textContent=fmt(b.length)+' '+unit('mm');$('barCaption').textContent=fmt(b.totalMeters)+' '+unit('m')+' · 1:'+fmt(b.denominator)+' · '+b.segments+' '+t('segments','დანაყოფი');
  const heading=document.createElement('p');heading.className='bar-scale';heading.textContent='1:'+fmt(b.denominator);preview.append(heading);
  const cells=document.createElement('div');cells.className='bar-cells';const labels=document.createElement('div');labels.className='bar-labels';
  for(let i=0;i<b.segments;i++)cells.append(document.createElement('i'));
  for(let i=0;i<=b.segments;i++){const lab=document.createElement('span');lab.textContent=fmt(i*b.totalMeters/b.segments)+(i===b.segments?' '+unit('m'):'');labels.append(lab)}
  preview.append(cells,labels);let note=document.createElement('p');note.className='preview-note';note.textContent=t('Screen preview · not physical print size','ეკრანის გადახედვა · არა რეალური ბეჭდვის ზომა');preview.append(note);
}
['barScale','meters','segments'].forEach(id=>$(id).addEventListener('input',renderBar));
$('downloadBar').addEventListener('click',()=>{if(!barResult)return;const blob=new Blob([math.barSvg(barResult)],{type:'image/svg+xml'});const url=URL.createObjectURL(blob);const a=document.createElement('a');a.href=url;a.download='scale-1-'+barResult.denominator+'.svg';document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1000)});
function renderAll(){renderConversion();renderFit();renderBar()}
renderAll();
