/* StudioScale GE — dependency-free scale arithmetic. */
(function(root,factory){
  const api=factory();
  if(typeof module==='object' && module.exports) module.exports=api;
  else root.StudioScale=api;
})(typeof globalThis!=='undefined'?globalThis:this, function(){
  'use strict';
  const units={mm:1,cm:10,m:1000};
  const papers={A0:[841,1189],A1:[594,841],A2:[420,594],A3:[297,420],A4:[210,297]};
  const scales=[1,2,5,10,20,25,50,75,100,125,150,200,250,300,500,750,1000,1250,2000,2500,5000,10000];
  const positive=(x)=>typeof x==='number'&&Number.isFinite(x)&&x>0;
  function convert(value,unit,outputUnit,denominator,direction){
    if(!positive(value)||!positive(denominator)||!Object.hasOwn(units,unit)||!Object.hasOwn(units,outputUnit)||!['realToPaper','paperToReal'].includes(direction))return null;
    const v=value*units[unit]*(direction==='realToPaper'?1/denominator:denominator)/units[outputUnit];
    return positive(v)?v:null;
  }
  function fitSheet(widthM,heightM,paper,orientation,margin,selectedScale){
    if(!positive(widthM)||!positive(heightM)||!Object.hasOwn(papers,paper)||!['portrait','landscape'].includes(orientation)||!Number.isFinite(margin)||margin<0||!positive(selectedScale))return null;
    let [w,h]=papers[paper];
    if(orientation==='landscape')[w,h]=[h,w];
    const innerW=w-2*margin,innerH=h-2*margin;
    if(innerW<=0||innerH<=0)return null;
    const realW=widthM*1000,realH=heightM*1000;
    const minimum=Math.max(realW/innerW,realH/innerH);
    if(!Number.isFinite(minimum))return null;
    const recommended=scales.find(n=>n>=minimum*(1-1e-12))??Math.ceil(minimum);
    const drawingW=realW/selectedScale,drawingH=realH/selectedScale;
    if(!Number.isFinite(drawingW)||!Number.isFinite(drawingH))return null;
    return {w,h,innerW,innerH,minimum,recommended,drawingW,drawingH,fits:drawingW<=innerW+1e-9&&drawingH<=innerH+1e-9};
  }
  function scaleBar(denominator,totalMeters,segments){
    if(!positive(denominator)||!positive(totalMeters)||!Number.isInteger(segments)||segments<2||segments>10)return null;
    const length=totalMeters*1000/denominator;
    if(!Number.isFinite(length)||length<10||length>500)return null;
    return {length,segmentLength:length/segments,totalMeters,segments,denominator};
  }
  function barSvg(bar){
    if(!bar)return null;
    const pad=8,h=24,width=bar.length+pad*2,seg=bar.segmentLength;
    const labels=Array.from({length:bar.segments+1},(_,i)=>+(i*bar.totalMeters/bar.segments).toPrecision(6));
    const font=Math.min(3,seg/Math.max(3,...labels.map(x=>String(x).length+1)));
    let section='';
    for(let i=0;i<bar.segments;i++)section+='<rect x="'+(pad+i*seg)+'" y="9" width="'+seg+'" height="3.5" fill="'+(i%2?'#ffffff':'#202924')+'" stroke="#202924" stroke-width=".18"/>';
    for(let i=0;i<=bar.segments;i++) section+='<path d="M '+(pad+i*seg)+' 8 V 14" stroke="#202924" stroke-width=".18"/><text x="'+(pad+i*seg)+'" y="17" text-anchor="middle" font-size="'+font+'">'+labels[i]+(i===bar.segments?' m':'')+'</text>';
    return '<svg xmlns="http://www.w3.org/2000/svg" width="'+width+'mm" height="'+h+'mm" viewBox="0 0 '+width+' '+h+'"><g fill="#202924" font-family="Arial,sans-serif"><text x="'+pad+'" y="5" font-size="3">SCALE 1:'+bar.denominator+'</text>'+section+'</g></svg>';
  }
  return {units,papers,scales,convert,fitSheet,scaleBar,barSvg};
});
