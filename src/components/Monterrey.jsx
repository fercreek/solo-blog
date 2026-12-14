// Fixed engraving marks stay still between builds and during navigation.
const noise = (i) => Math.abs(Math.sin(i*349.3)*123.7)%1;
const slope = (points) => points.map(([x,y],i)=>{
 if(!i)return 'M'+x+' '+y;
 const [px,py]=points[i-1];
 const steps=Math.max(1,Math.floor((x-px)/4));
 return Array.from({length:steps},(_,j)=>'L'+Math.round(px+(j+1)*(x-px)/steps)+' '+Math.round(py+(j+1)*(y-py)/steps+(noise(i*317+j)-.5)*5)).join('');
}).join('')+'V530H0Z';
const ridge=slope([[0,399],[180,328],[217,343],[270,320],[328,286],[343,283],[380,246],[413,238],[446,209],[472,152],[487,150],[498,173],[531,199],[569,206],[589,201],[611,180],[619,177],[635,140],[651,123],[667,157],[697,205],[728,233],[764,234],[785,207],[799,211],[834,244],[915,293],[980,295],[1050,350]]);
const near=slope([[0,380],[169,336],[263,370],[322,365],[384,342],[417,343],[500,315],[559,317],[651,338],[716,315],[755,311],[828,279],[893,248],[928,242],[981,210],[1050,195]]);

export default function Monterrey() {
  return (
<svg className="land" viewBox="0 0 1050 520" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
<defs>
 <linearGradient id="mountain" x2="0" y2="1"><stop stopColor="var(--forest)"/><stop offset=".8" stopColor="var(--stage)"/></linearGradient>
 <linearGradient id="sunrise" x2="0" y2="1"><stop stopColor="var(--flash)"/><stop offset="1" stopColor="var(--mint)"/></linearGradient>
 <clipPath id="ridge"><path d={ridge}/></clipPath>
</defs>
<g className="moon">
 {Array.from({length:9},(_,i)=><circle key={i} cx="560" cy="211" r={155+i*14} fill="none" stroke="var(--flash)" strokeWidth=".75" opacity={.44-i*.045}/>)}
 <circle cx="560" cy="211" r="141" fill="url(#sunrise)"/>
 {Array.from({length:17},(_,i)=><path key={i} d={'M420 '+(171+7*i)+'h280'} stroke="var(--stage-glow)" opacity=".34" strokeWidth={.65+i*.13}/>)}
</g>
<g className="peak"><g className="summit">
 <path d={ridge} fill="url(#mountain)" />
 <g clipPath="url(#ridge)" fill="var(--mint)">
  {[[480,123,293],[473,143,414],[491,162,365],[637,118,530],[648,112,606],[669,155,690],[770,188,616],[447,173,177],[542,165,440],[337,211,92]].map(([x,y,z],i)=>
    <path key={i} d={'M'+x+' '+y+' L'+(x-13)+' '+(y+72)+'L'+z+' 355Z'} opacity={.11+.13*noise(i)} />)}
  {Array.from({length:68},(_,i)=><path key={i} d={'M'+(100+13*i)+' 145l-155 245'} stroke="var(--mint)" strokeWidth=".7" opacity=".13"/>)}
 </g>
 <path d={ridge} stroke="var(--mint)" strokeWidth="1" fill="none" opacity=".47"/>
</g></g>
<path className="foothill" d={near} fill="var(--stage)" opacity=".86"/>
<g className="city">
<g className="windows" fill="var(--flash)">{Array.from({length:380},(_,i)=>{
 const x=Math.round(noise(i)*930+110);
 return <rect key={i} x={x} y={Math.round(393+noise(i+501)*85+Math.sin(x/84)*12)} width={1+noise(i+340)*3} height="1.3" opacity={noise(i+3)*.72}/>;
})}</g>
<g fill="var(--stage)">
{Array.from({length:66},(_,i)=>{const h=Math.round(15+noise(i)*64);return <rect key={i} x={i*16} y={520-h} width="17" height={h}/>})}
<path d="M715 510V370l8-9v-18l28-22v189ZM768 510v-98h14v-11h8v109ZM384 508v-86l22-10v96Z"/>
</g>
<path stroke="var(--mint)" opacity=".6" d="M715 449V370l8-9v-18l28-22" fill="none"/>
{Array.from({length:16},(_,i)=><path key={i} opacity={.22+noise(i)*.48} stroke="var(--flash)" d={'M727 '+(356+i*6)+'h12'}/>)}
</g>
</svg>
  );
}
