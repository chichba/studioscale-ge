const assert=require('node:assert/strict');
const {convert,fitSheet,scaleBar,barSvg}=require('./scales.js');
let n=0;
function test(name,fn){fn();console.log('PASS '+name);n++}
test('10 m at 1:100 is 100 mm',()=>assert.equal(convert(10,'m','mm',100,'realToPaper'),100));
test('25 mm at 1:50 is 1.25 m',()=>assert.equal(convert(25,'mm','m',50,'paperToReal'),1.25));
test('Metric unit conversion',()=>assert.equal(convert(150,'cm','cm',20,'realToPaper'),7.5));
test('Round trip',()=>assert.equal(convert(convert(39,'m','mm',75,'realToPaper'),'mm','m',75,'paperToReal'),39));
test('Invalid conversion',()=>{assert.equal(convert(0,'m','cm',20,'realToPaper'),null);assert.equal(convert(1,'m','cm',0,'realToPaper'),null);assert.equal(convert(1,'m','cm',20,'unknown'),null)});
test('Landscape A3 fit',()=>{const r=fitSheet(20,12,'A3','landscape',15,100);assert.equal(r.recommended,75);assert.equal(r.fits,true);assert.equal(r.drawingW,200);assert.equal(r.innerW,390);assert.equal(r.innerH,267)});
test('Portrait overflow',()=>{const r=fitSheet(20,12,'A4','portrait',15,100);assert.equal(r.fits,false);assert.equal(r.recommended,125)});
test('Zero usable sheet area rejected',()=>assert.equal(fitSheet(1,1,'A4','portrait',105,20),null));
test('Generated scale bar dimensions',()=>{const b=scaleBar(100,10,5);assert.equal(b.length,100);assert.equal(b.segmentLength,20);assert.match(barSvg(b),/width="116mm"/);assert.match(barSvg(b),/width="20"/)});
test('Invalid scale bar rejected',()=>{assert.equal(scaleBar(100,0,5),null);assert.equal(scaleBar(100,10,11),null);assert.equal(scaleBar(100,1000,5),null)});
test('Unrecognized units and sheet names rejected',()=>{assert.equal(convert(5,'constructor','mm',100,'realToPaper'),null);assert.equal(fitSheet(1,1,'constructor','portrait',0,20),null)});
test('Extreme dimensions rejected',()=>assert.equal(fitSheet(Number.MAX_VALUE,1,'A4','landscape',10,100),null));
test('Margin zero allowed',()=>{const result=fitSheet(2.1,2.97,'A4','portrait',0,10);assert.equal(result.fits,true);assert.equal(result.recommended,10)});
test('Custom enlargement scale',()=>assert.equal(convert(10,'mm','mm',0.5,'realToPaper'),20));
console.log(n+' tests passed.');
