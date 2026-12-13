'use strict';
const lessons=[
['What is a tiling?','Cover a plane without gaps or overlapping interiors.','A tile is a region of the plane. A tiling is a collection of tiles whose union is the plane and whose interiors are pairwise disjoint. Boundaries may meet. A finite drawing is only a patch, not the entire tiling.','A square of side a translated by (ma,na), for integers m,n, covers the plane. Every point belongs to at least one square, and interiors never overlap.','Compare the three regular tilings. What changes at a vertex?','Regular tiling explorer','Which condition is essential?',['All tiles must be identical','No gaps or overlapping interiors','Every tile must be a square'],1,'Tiles may differ; coverage and disjoint interiors define the tiling.'],
['Angles and polygons','Discover why triangles explain which polygons can tile a plane.','A polygon with n sides can be divided into n−2 triangles by drawing diagonals from one chosen vertex. Because every triangle has an angle sum of 180°, the polygon’s interior angles add to (n−2) × 180°. In a regular polygon, all n interior angles are equal, so each is α = (n−2) × 180° / n.','Polygons that meet without a gap or overlap must contribute exactly 360° around their shared vertex. Six equilateral triangles (6 × 60°), four squares (4 × 90°), and three regular hexagons (3 × 120°) each fit. Regular pentagons have 108° angles: three leave a gap, while four overlap.','First draw the diagonals of one polygon; then see whether copies can fit around one point.','Polygon detective: triangles & angles','What is the interior angle of a regular pentagon?',['108°','120°','90°'],0,'180(5−2)/5 = 108°.'],
['Vertex configurations','Read the code for which polygons meet at one corner.','A vertex is a point where corners of tiles meet. A vertex configuration is a list of the polygons around that point, read in circular order. Each number says how many sides one polygon has: 3 = triangle, 4 = square, 6 = hexagon. Thus 3.6.3.6 means triangle → hexagon → triangle → hexagon. It does NOT mean three triangles and six hexagons.','From Module 2, a regular n-gon has interior angle 180° × (n − 2) / n. Around a point, a full turn is 360°. So 3.6.3.6 gives 60° + 120° + 60° + 120° = 360°: the four polygons fit locally. But fitting at one vertex is only the first test. A genuine tiling must extend consistently across the whole plane.','Choose a pattern, add one whole polygon at a time, and check the angle total. Compare 3.6.3.6 with 5.5.5.','Build a vertex: one polygon at a time','Does a 360° angle sum prove a global tiling exists?',['Yes, always','No, global compatibility must also hold','Only if a square appears'],1,'Local angle compatibility does not ensure consistent extension.'],
['Symmetry and transformations','Learn to recognize a slide, a turn, and a mirror flip.','A transformation changes where a shape is drawn. In this lesson, the green shape is the original and the gold shape is its image. A translation slides every point in the same direction by the same distance. A rotation turns every point around a fixed center. A reflection places every point on the opposite side of a mirror line, at exactly the same perpendicular distance from the line. All three preserve lengths and angles.','For a vertical mirror line x = 0, reflection follows (x, y) → (−x, y): the horizontal coordinate changes sign, but the height stays the same. Matching points A and A′ lie equally far from the mirror. A slide or a turn preserves the clockwise order of labeled corners; a mirror reflection reverses it. In mathematics, a symmetry is a transformation that leaves the whole figure unchanged.','Compare the green letter F with its gold image. Start with Mirror flip, then try Slide and Turn. Watch where A goes, and use the quiz clue: only a mirror flip reverses the letter without changing its size.','Transformation detective: slide, turn, or mirror?','A green letter F is on one side of a vertical mirror. Its gold image is on the other side, looks backward, and each matching point stays the same distance from the mirror line. What transformation made the image?',['Translation — a slide','Rotation — a turn','Reflection — a mirror flip'],2,'Reflection is a mirror flip. Every point moves to the opposite side of the mirror, at the same perpendicular distance. The F looks backward. A translation slides without flipping, and a rotation turns without creating a mirror image.'],
['Periodicity and lattices','A patterned parallelogram repeats: what is the cell, and what do the dot and triangle mean?','A <strong>translation</strong> moves every point by the same amount, without rotating or reflecting the pattern. A <strong>period</strong> is a nonzero translation that leaves the ENTIRE infinite decorated pattern unchanged. The pale parallelograms in our lab are <strong>cells</strong>: identical pieces laid side by side without gaps. Each cell contains a <strong>green triangle</strong> and a small <strong>orange dot</strong>. Those symbols are an invented <strong>motif</strong> (decoration) to help your eyes check alignment. They are <strong>not</strong> separate tiles, nuclei, measurements, or directions of motion.','The <strong>corners of the cells</strong> are points of a two-dimensional lattice. The dot inside each cell is <em>not</em> a lattice corner. Two vectors, <strong>u</strong> and <strong>v</strong>, describe how to move from one lattice corner to corresponding neighboring corners. All integer combinations m·u + n·v give lattice translations. In the example u=(4,0) and v=(1,3), the cell area is 4×3=12 square units. Every triangle and dot keeps exactly the same position and orientation relative to its own cell. A full move by u or v aligns all the cells and their motifs; a half-step u/2 does not.','First use the picture key to identify the pale cell, green triangle, orange dot, and lattice corners. In Activity 1, show or hide the symbols, then compare full-cell slides with a half-cell slide. In Activity 2, change the two vectors and watch how the cells change shape.','Repeating patterns: identify the motif, test a slide, build a lattice','What does the small orange dot inside every parallelogram represent?',['A lattice corner that generates the grid','A repeated decoration (part of the motif)','A cell nucleus measured in a biological experiment'],1,'The triangle and orange dot are deliberately chosen visual decorations: together they are a motif repeated in the same position inside every cell. Lattice points lie at the parallelogram corners, not at those dots.'],
["Beyond periodicity: order without repetition", "A pattern can follow a precise rule without ever repeating after a slide.", "<strong>Remember Module 5:</strong> a pattern is periodic if you can slide the <em>entire infinite pattern</em> by a nonzero distance and get exactly the same pattern again. For example, LSLSLSLS… repeats after sliding by two symbols.<br><br><strong>Nonperiodic</strong> means there is no nonzero slide that works for the whole infinite pattern. Nonperiodic does <em>not</em> mean random. We can make a highly organized nonperiodic pattern by following a simple rule.<br><br>We will start with a <strong>one-dimensional row</strong> of long (L) and short (S) intervals, then use a separate interactive lab to construct an actual <strong>two-dimensional Penrose rhombus patch</strong>.", "<strong>Our substitution rules:</strong> replace every L by LS and every S by L, all at the same time.<br><strong>Watch the first steps:</strong> L → LS → LSL → LSLLS → LSLLSLSL.<br><br>Let L<sub>k</sub> and S<sub>k</sub> be the counts after step k. The rules give L<sub>k+1</sub> = L<sub>k</sub> + S<sub>k</sub> and S<sub>k+1</sub> = L<sub>k</sub>. The ratio L<sub>k</sub>/S<sub>k</sub> approaches φ = (1+√5)/2 ≈ 1.618, an <strong>irrational</strong> number. Any endlessly repeating finite block containing both letters has a <strong>rational</strong> L/S ratio, since both counts per block are integers. Therefore the infinite Fibonacci word cannot be periodic.<br><br>Finally, <strong>an aperiodic tile set</strong> is stronger than a single nonperiodic arrangement: the permitted tiles (with their matching rules) can cover the plane, but <em>none</em> of their valid full-plane tilings can be periodic.", "First build the Fibonacci word. Next compare it with a repeating stripe. Finally open Activity 3: identify thick and thin Penrose rhombi, apply golden-ratio subdivision, and examine how a 2D patch grows more detailed. An actual proof about an infinite tiling needs more than a finite picture.", "Pattern laboratory: Fibonacci patterns and Penrose tiles", "Which statement about the infinite Fibonacci L/S pattern is true?", ["It follows an exact rule but has no nonzero repeating slide", "It is random because it does not repeat", "Every row drawn in the lab already proves nonperiodicity"], 0, "The substitutions L → LS and S → L make the pattern completely deterministic. The limit of L/S counts is irrational (φ), but a repeating finite block would have a rational count ratio. Testing a short picture alone is not a proof about an infinite pattern."],
['Proofs and obstructions','Can mathematics prove that a puzzle is impossible, without trying every arrangement?','A <strong>domino</strong> is a 1 × 2 rectangle that covers exactly two squares sharing an edge. We will use a chessboard pattern of <strong>light</strong> and <strong>dark</strong> squares. Whenever a domino lies on this board, one of its squares must be light and the other dark — even when you turn the domino vertically. This is the observation that makes the proof work.','A regular 8 × 8 board begins with <strong>32 light + 32 dark</strong> squares. Remove two opposite corner squares. They have the same color, so the board now has <strong>30 light + 32 dark</strong> squares (using the colors in our diagram). Each domino removes <strong>one of each color</strong> from the uncovered squares. If you place k dominoes, the counts become <strong>30 − k</strong> and <strong>32 − k</strong>. Their difference is always 2. Both numbers can never equal zero together, so a complete domino covering is impossible. That unchanged difference is an <strong>invariant</strong>.','Read the five short proof steps below, then try placing dominoes in the lab. Pay attention to the <strong>uncovered color counts</strong>: placing a domino changes both counts, but it never changes their difference. Switch to the balanced board to see why this test can sometimes give no answer.','Domino impossibility lab','Why can no set of dominoes cover the board after two same-colored opposite corners are removed?',['Because 62 squares is an odd area','Because dominoes cannot be turned vertically','Because every domino covers one of each color, but the board has 30 light and 32 dark squares'],2,'Correct reasoning: 62 is even, so area alone does not rule out a covering. Vertical dominoes are allowed. The obstacle is that every domino consumes one light and one dark square; the difference of 2 cannot disappear.'],
['Tiling in biology','How can simple geometry help us understand patterns of living cells?','A <strong>biological tissue is not literally made of perfect polygons</strong>. But when we look at a thin, nearly flat epithelial cell layer from above, we often see a mosaic of cells and shared boundaries. That suggests a useful mathematical question: can we model this mosaic by dividing the plane into regions? A <strong>Voronoi diagram</strong> does exactly this. Start with points called <em>seeds</em>, and give each location to its closest seed.','For a location P=(x,y) and seed S=(a,b), use the familiar distance formula <strong>d(P,S) = √((x−a)² + (y−b)²)</strong>. A Voronoi region contains the locations closest to its seed. Where two seeds tie for being closest, their shared boundary lies on the <strong>perpendicular bisector</strong> of the line between those seeds. A regular triangular arrangement of seeds produces regular hexagonal cells; unevenly spaced seeds produce irregular polygons. Real tissue shape, however, also depends on division, mechanics, and cell adhesion.','Read the illustrated five-step guide below. In Activity 1, click different positions and identify the nearest seed. In Activity 2, increase positional disorder, click individual Voronoi cells to inspect their number of sides, and examine the side-count chart.','Biological patterns: from seeds to cells','What exactly defines a Voronoi region?',['It contains all points closest to one particular seed','It must be a perfect regular hexagon','It represents a cell whose size and shape never change'],0,'A Voronoi region is defined purely by nearest-seed distance. Hexagons arise for special seed arrangements, but not for arbitrary positions. In tissues, a Voronoi region is only an approximation to a physical cell.'],
['Your first research project','From a geometric question to a reproducible undergraduate research experiment.','<strong>Research question:</strong> When points forming a perfect triangular lattice are moved by random amounts, how does the <strong>fraction of six-sided Voronoi cells</strong> change? We do not need to know the answer in advance. We make a prediction (a hypothesis), run a controlled computational experiment, calculate summary statistics, and explain what the results do and do not show.','<strong>Independent variable:</strong> disorder d, which controls the size of random movements of seed points. <strong>Dependent variable:</strong> f₆ = (six-sided interior Voronoi cells) / (all interior Voronoi cells). We hold fixed the starting triangular lattice, drawing window, nearest-seed construction, and counting rule. For each disorder level, we create 10 pseudorandom trials with documented seeds, then report the mean and sample standard deviation of their f₆ values.','Read the guided experiment below. In Activity 1, inspect one Voronoi sample and calculate f₆. In Activity 2, predict a direction, run 60 reproducible trials, inspect the graph and table, and download both the raw data and a paper outline.','Research studio: inspect, experiment, explain','Which statement correctly describes a result from this simulation?',['The graph proves that living epithelial tissues behave this way','The graph describes how this particular geometric model responds to changing seed disorder','One randomly generated example is enough to establish a general trend'],1,'The experiment measures a mathematical model. Multiple simulated trials help describe model variability, but claims about actual tissues require biological measurements and validation.']];
const $=id=>document.getElementById(id), svg=$('viz'), colors=['#5ba99a','#e7bb67','#90a8cb','#d98c7d'];let idx=0,done=[];try{done=JSON.parse(localStorage.getItem('tiling-complete')||'[]')}catch{};let removed=new Set([0,63]);let currentCSV='';
function el(tag,attrs={},parent=svg){let e=document.createElementNS('http://www.w3.org/2000/svg',tag);for(let [k,v] of Object.entries(attrs))e.setAttribute(k,v);parent.append(e);return e}function poly(p,fill,extra={}){return el('polygon',{points:p.map(q=>q.join(',')).join(' '),fill,stroke:'#244e48','stroke-width':1.2,...extra})}function txt(x,y,t){let e=el('text',{x,y,fill:'#193b39','font-size':14});e.textContent=t}function clear(){svg.replaceChildren()}function select(label,opts,fn){let l=document.createElement('label');l.textContent=label;let s=document.createElement('select');opts.forEach((o,i)=>s.add(new Option(o,i)));l.append(s);$('controls').append(l);s.onchange=()=>fn(+s.value);return s}function range(label,min,max,val,step,fn){let l=document.createElement('label');l.textContent=label;let s=document.createElement('input');Object.assign(s,{type:'range',min,max,value:val,step});s.setAttribute('aria-label',label);let out=document.createElement('output');out.textContent=val;l.append(s,out);$('controls').append(l);s.oninput=()=>{out.textContent=s.value;fn(+s.value)};return s}function button(t,fn){let b=document.createElement('button');b.textContent=t;b.onclick=fn;$('controls').append(b)}function say(t){$('readout').textContent=t}function regular(cx,cy,r,n,angle=0){return Array.from({length:n},(_,i)=>[cx+r*Math.cos(angle+i*2*Math.PI/n),cy+r*Math.sin(angle+i*2*Math.PI/n)])}
function tiling(k){clear();let a=55,h=a*Math.sqrt(3)/2;if(k===0){for(let j=-1;j<9;j++)for(let i=-2;i<16;i++){let x=i*a+j*a/2,y=j*h;poly([[x,y],[x+a,y],[x+a/2,y+h]],colors[0]);poly([[x+a,y],[x+1.5*a,y+h],[x+a/2,y+h]],colors[1])}}else if(k===1){for(let y=0;y<340;y+=a)for(let x=0;x<720;x+=a)poly([[x,y],[x+a,y],[x+a,y+a],[x,y+a]],colors[(x/a+y/a)%2])}else{for(let i=-1;i<11;i++)for(let j=-1;j<8;j++)poly(regular(i*1.5*42,(j+(i%2)/2)*Math.sqrt(3)*42,42,6),colors[((i+j)%3+3)%3])}say(['Six triangles meet at each vertex.','Four squares meet at each vertex.','Three hexagons meet at each vertex.'][k])}
// Module 3: build complete regular polygons, rather than displaying abstract angle sectors.
function vertexLab(){
  const controls=$('controls'), guide=$('labintro'), stats=$('labstats');
  guide.hidden=false; stats.hidden=false;
  const samples=[
    {sequence:[3,6,3,6],title:'3.6.3.6 — alternating triangles + hexagons',note:'This is a pattern found in a full-plane uniform tiling.'},
    {sequence:[3,4,6,4],title:'3.4.6.4 — triangle + square + hexagon + square',note:'This is another pattern found in a full-plane uniform tiling.'},
    {sequence:[4,8,8],title:'4.8.8 — square + two octagons',note:'A square and two regular octagons can meet without a gap.'},
    {sequence:[3,3,3,3,6],title:'3.3.3.3.6 — four triangles + hexagon',note:'Five polygons can meet while their angles still add to one full turn.'},
    {sequence:[5,5,5],title:'5.5.5 — three pentagons (gap)',note:'Three pentagons leave a 36° gap. Their angles do not make a full turn.'},
    {sequence:[3,7,42],title:'3.7.42 — challenging local angle test',note:'Even if the sum is 360°, that does not by itself prove these shapes extend to a tiling.'}
  ];
  const names={3:'triangle',4:'square',5:'pentagon',6:'hexagon',7:'heptagon',8:'octagon',42:'42-gon'};
  let example=0,placed=0;
  const patternLabel=document.createElement('label');patternLabel.className='vertex-pattern-picker';
  patternLabel.append(document.createTextNode('Choose a vertex pattern'));
  const pick=document.createElement('select');
  samples.forEach((sample,i)=>pick.add(new Option(sample.title,String(i))));
  pick.value='0'; pick.onchange=()=>{example=Number(pick.value);placed=0;draw()};
  patternLabel.append(pick);controls.append(patternLabel);
  const pieces=document.createElement('div');pieces.className='vertex-sequence';
  pieces.setAttribute('aria-label','Polygons around the shared vertex, in order');controls.append(pieces);
  const buttons=document.createElement('div');buttons.className='lab-actions';controls.append(buttons);
  function control(label,action,style,disabled){
    const b=document.createElement('button');b.type='button';b.textContent=label;
    b.className=style||'';b.disabled=disabled;b.onclick=action;buttons.append(b);
  }
  function metric(title,val){
    const item=document.createElement('div');item.className='lab-metric';
    const small=document.createElement('span');small.className='lab-metric-label';small.textContent=title;
    const strong=document.createElement('strong');strong.textContent=val;
    item.append(small,strong);stats.append(item);
  }
  const fmt=n=>Number(n.toFixed(2)).toString();
  const angle=n=>180*(n-2)/n;
  // The two edges incident to the shared vertex must each have equal length.
  // The polygon's circumcenter lies on the bisector of the wedge at the vertex.
  function fullPolygon(cx,cy,n,side,start){
    const interior=Math.PI*(n-2)/n;
    const radius=side/(2*Math.sin(Math.PI/n));
    const centerAngle=start+interior/2;
    const midX=cx+radius*Math.cos(centerAngle);
    const midY=cy+radius*Math.sin(centerAngle);
    const first=centerAngle+Math.PI;
    return Array.from({length:n},(_,i)=>[
      midX+radius*Math.cos(first+i*2*Math.PI/n),
      midY+radius*Math.sin(first+i*2*Math.PI/n)
    ]);
  }
  function draw(){
    const ns=samples[example].sequence;
    const total=ns.slice(0,placed).reduce((a,n)=>a+angle(n),0);
    const target=ns.reduce((a,n)=>a+angle(n),0);
    pieces.replaceChildren();
    ns.forEach((n,i)=>{
      const chip=document.createElement('span');
      chip.className='vertex-chip'+(i<placed?' placed':'')+(i===placed?' next':'');
      chip.textContent=`${n} = ${names[n]} (${fmt(angle(n))}°)`;
      chip.style.setProperty('--tile-color',colors[i%colors.length]);
      pieces.append(chip);
    });
    buttons.replaceChildren();stats.replaceChildren();clear();
    guide.innerHTML='<strong>How to read a pattern</strong><p>Every number means <strong>one polygon with that many sides</strong>, in the order you encounter them around the black dot. Select a pattern, then press <strong>Add next polygon</strong>. Watch the angle total approach 360°.</p>';
    svg.setAttribute('viewBox',window.innerWidth<600?'155 0 455 420':'0 0 720 420');
    const cx=380,cy=209,maxN=Math.max(...ns);
    const side=Math.min(95,2*101*Math.sin(Math.PI/maxN));
    let start=-Math.PI/2;
    // Pale circle = one full turn (360 degrees).
    el('circle',{cx,cy,r:61,fill:'none',stroke:'#a9bdb5','stroke-width':1.8,'stroke-dasharray':'5 6'});
    for(let i=0;i<placed;i++){
      const n=ns[i],a=angle(n)*Math.PI/180;
      const p=fullPolygon(cx,cy,n,side,start);
      poly(p,colors[i%colors.length],{'fill-opacity':.7,stroke:'#28564e','stroke-width':2.1});
      // A number near the common point helps map the numerical notation to each polygon.
      const centerTheta=start+a/2;
      el('text',{x:cx+48*Math.cos(centerTheta),y:cy+48*Math.sin(centerTheta)+6,
        'font-size':19,'font-weight':800,'text-anchor':'middle','fill':'#103e39',
        stroke:'#f6f5ef','stroke-width':3.6,'paint-order':'stroke'}).textContent=String(n);
      start+=a;
    }
    // Show an uncovered angular wedge only when the current angle sum is < 360°.
    if(total<360-1e-7){
      const r=67,from=-Math.PI/2+total*Math.PI/180,to=-Math.PI/2+2*Math.PI;
      const parts=[`M ${cx} ${cy}`];
      for(let j=0;j<=90;j++){
        const t=from+(to-from)*j/90;
        parts.push(`L ${cx+r*Math.cos(t)} ${cy+r*Math.sin(t)}`);
      }
      el('path',{d:parts.join(' ')+' Z',fill:'#f6d78c','fill-opacity':.8,stroke:'#c18830','stroke-width':1.1});
    }
    el('circle',{cx,cy,r:6,fill:'#103e39',stroke:'white','stroke-width':2});
    if(window.innerWidth>=600){
      txt(16,29,'The black dot is the shared vertex.');
      txt(16,53,'Gold shows the angle not yet covered.');
    }
    metric('Polygons added',`${placed} of ${ns.length}`);
    metric('Angle total',`${fmt(total)}° of 360°`);
    metric('Remaining gap',`${fmt(Math.max(0,360-total))}°`);
    control(placed===0?'Add first polygon':'Add next polygon',()=>{placed++;draw()},'lab-primary',placed>=ns.length);
    control('Undo',()=>{placed--;draw()},'',placed===0);
    control('Show full configuration',()=>{placed=ns.length;draw()},'',placed===ns.length);
    control('Start again',()=>{placed=0;draw()},'',placed===0);
    const expression=ns.slice(0,placed).map(n=>`${fmt(angle(n))}°`).join(' + ');
    if(placed===0){
      say(`Start with ${ns.join('.')} — ${ns.length} polygons will meet at a single vertex. Press “Add first polygon” to see how the first number becomes a shape. Each regular polygon's interior angle is 180° × (n − 2) / n.`);
    }else if(placed<ns.length){
      const next=ns[placed];
      say(`${expression} = ${fmt(total)}°. You've placed ${placed} polygon${placed===1?'':'s'}. Next is a ${names[next]} (${next} sides), which adds ${fmt(angle(next))}°. The gold region is what remains of the 360° full turn.`);
    }else if(Math.abs(target-360)<1e-6){
      say(`${expression} = 360°. No gap at THIS vertex! ${samples[example].note} Passing the angle test is necessary but does not automatically prove a tiling of the whole plane exists.`);
    }else if(target<360){
      say(`${expression} = ${fmt(target)}°. There is still a ${fmt(360-target)}° gap. These ${ns.length} polygons do not fill the angle around the vertex.`);
    }else{
      say(`${expression} = ${fmt(target)}°. The polygons exceed a full turn by ${fmt(target-360)}°, so they overlap.`);
    }
    svg.setAttribute('aria-label',`${placed} of ${ns.length} polygons placed around the common vertex for ${ns.join(' point ')}; current angle sum ${fmt(total)} degrees, remaining gap ${fmt(Math.max(0,360-total))} degrees.`);
  }
  draw();
}
function rng(seed){return ()=>{seed=(Math.imul(1664525,seed)+1013904223)>>>0;return seed/4294967296}}function cells(disorder,seed,draw){let rand=rng(seed),pts=[];for(let j=-1;j<9;j++)for(let i=-1;i<16;i++)pts.push([i*50+(j%2)*25+(rand()-.5)*disorder*50,j*43.301+(rand()-.5)*disorder*50]);let counts=[];if(draw)clear();pts.forEach((p,i)=>{let v=[[0,0],[720,0],[720,340],[0,340]];for(let q of pts){if(q===p)continue;let dx=q[0]-p[0],dy=q[1]-p[1],c=(q[0]**2+q[1]**2-p[0]**2-p[1]**2)/2;let w=[];for(let j=0;j<v.length;j++){let a=v[j],b=v[(j+1)%v.length],fa=a[0]*dx+a[1]*dy-c,fb=b[0]*dx+b[1]*dy-c;if(fa<=0)w.push(a);if((fa<=0)!==(fb<=0)){let t=fa/(fa-fb);w.push([a[0]+t*(b[0]-a[0]),a[1]+t*(b[1]-a[1])])}}v=w;if(!v.length)break}if(!v.length)return;let interior=v.every(([x,y])=>x>1e-5&&x<719.99999&&y>1e-5&&y<339.99999);if(interior)counts.push(v.length);if(draw){poly(v,interior?(v.length===6?colors[0]:colors[1]):'#d7dfd6');el('circle',{cx:p[0],cy:p[1],r:2,fill:'#193b39'})}});return {n:counts.length,six:counts.filter(x=>x===6).length}}

// Module 2: two guided activities instead of an unexplained angle-sector plot.
function polygonLab(){
  const controls=$('controls'), guide=$('labintro'), stats=$('labstats');
  guide.hidden=false;stats.hidden=false;
  let part=0, n=6, diagonals=0, placed=1;
  const names={3:'triangle',4:'square',5:'pentagon',6:'hexagon',7:'heptagon',8:'octagon',9:'nonagon',10:'decagon',11:'11-gon',12:'dodecagon'};
  const tabRow=document.createElement('div');tabRow.className='lab-tabs';controls.append(tabRow);
  const tabs=['1 · Make triangles','2 · Test a vertex'].map((name,i)=>{
    const b=document.createElement('button');b.type='button';b.textContent=name;
    b.className='lab-tab';b.onclick=()=>{part=i;draw();};tabRow.append(b);return b;
  });
  const sides=range('Polygon sides (n)',3,12,n,1,value=>{
    n=value;diagonals=0;placed=1;draw();
  });
  sides.parentElement.classList.add('lab-side-control');
  const actionRow=document.createElement('div');actionRow.className='lab-actions';controls.append(actionRow);
  function action(text,fn,style='',disabled=false){
    const b=document.createElement('button');b.type='button';b.textContent=text;
    if(style)b.className=style;b.disabled=disabled;b.onclick=fn;actionRow.append(b);
  }
  function metric(label,value){
    const item=document.createElement('div');item.className='lab-metric';
    const a=document.createElement('span');a.className='lab-metric-label';a.textContent=label;
    const b=document.createElement('strong');b.textContent=value;item.append(a,b);stats.append(item);
  }
  function fmt(x){return Number(x.toFixed(2)).toString()}
  function paintTriangles(){
    const points=regular(405,169,126,n,-Math.PI/2);
    // Start with the uncut polygon and fill each triangle as it is completed.
    poly(points,'#f8fbf8',{stroke:'#28564e','stroke-width':2.5});
    const finished=(diagonals===n-3)?n-2:diagonals;
    for(let j=1;j<=finished;j++){
      const triangle=[points[0],points[j],points[j+1]];
      poly(triangle,colors[(j-1)%colors.length],{opacity:.66,stroke:'#ffffff','stroke-width':2});
      const cx=triangle.reduce((a,v)=>a+v[0],0)/3;
      const cy=triangle.reduce((a,v)=>a+v[1],0)/3;
      el('text',{x:cx,y:cy+5,fill:'#123b38','font-size':16,'font-weight':700,'text-anchor':'middle'}).textContent=j;
    }
    poly(points,'none',{stroke:'#214e46','stroke-width':2.5});
    for(let j=2;j<=diagonals+1;j++){
      const p=points[j];
      el('line',{x1:points[0][0],y1:points[0][1],x2:p[0],y2:p[1],stroke:'#bd6028','stroke-width':3,'stroke-dasharray':'7 5'});
    }
    points.forEach(([x,y],i)=>{
      el('circle',{cx:x,cy:y,r:i===0?6:3.8,fill:i===0?'#b85421':'#28564e'});
      const angle=-Math.PI/2+i*2*Math.PI/n;
      el('text',{'x':x+20*Math.cos(angle),'y':y+20*Math.sin(angle)+5,
        'font-size':15,'font-weight':i===0?800:500,'text-anchor':'middle','fill':i===0?'#b85421':'#214e46'}).textContent='ABCDEFGHIJKL'[i];
    });
    if(window.innerWidth>=600){
      txt(18,32,'Each dashed line starts at A.');
      txt(18,56,'Colored regions are triangles.');
    }
    metric('Sides of polygon',`${n}`);
    metric('Diagonals drawn',`${diagonals} / ${n-3}`);
    metric('Triangles completed',`${finished} / ${n-2}`);
    const total=(n-2)*180,angle=total/n;
    if(n===3){
      say(`A triangle already has 1 triangle! No diagonal is needed. Its angle sum is 180°, and each angle of a regular triangle is 60°.`);
    }else if(diagonals===n-3){
      say(`Finished! ${n-3} diagonals create ${n-2} triangles. Total interior angle sum = ${n-2} × 180° = ${total}°. Each angle of a regular ${names[n]} = ${total}° ÷ ${n} = ${fmt(angle)}°. Now try Step 2!`);
    }else{
      const next='ABCDEFGHIJKL'[diagonals+2];
      say(`${diagonals===0?'Start at vertex A.':'Good!'} Draw ${diagonals===0?'a diagonal':'the next diagonal'} from A to ${next}. A ${names[n]} needs ${n-3} diagonals to make ${n-2} triangles. Each triangle contributes 180° to its interior-angle sum.`);
    }
    svg.setAttribute('aria-label',`${n}-sided polygon with ${diagonals} of ${n-3} diagonals drawn from vertex A; ${finished} of ${n-2} triangles completed.`);
  }
  function regularAtVertex(cx,cy,sides,side,theta){
    const pts=[[cx,cy]];let x=cx,y=cy;
    for(let i=0;i<sides-1;i++){
      const a=theta+i*2*Math.PI/sides;
      x+=side*Math.cos(a);y+=side*Math.sin(a);pts.push([x,y]);
    }
    return pts;
  }
  function paintVertex(){
    const alpha=180*(n-2)/n,theta=alpha*Math.PI/180,total=placed*alpha;
    const center=[398,169],side=145*Math.sin(Math.PI/n);
    for(let i=0;i<placed;i++){
      const p=regularAtVertex(center[0],center[1],n,side,-Math.PI/2+i*theta);
      const over=(i+1)*alpha>360+1e-7;
      poly(p,over?'#e5a091':colors[i%colors.length],{
        opacity:.73,stroke:over?'#a63d37':'#28564e','stroke-width':2
      });
    }
    const remaining=Math.max(0,360-total);
    if(remaining>1e-7){
      const r=46,begin=-Math.PI/2+total*Math.PI/180,end=-Math.PI/2+2*Math.PI;
      const path=[`M ${center[0]} ${center[1]}`];
      for(let t=0;t<=32;t++){
        const angle=begin+(end-begin)*t/32;
        path.push(`L ${center[0]+r*Math.cos(angle)} ${center[1]+r*Math.sin(angle)}`);
      }
      path.push('Z');
      el('path',{d:path.join(' '),fill:'#f6d78c',opacity:.85,stroke:'#ad7e20','stroke-width':1.2});
    }
    el('circle',{cx:center[0],cy:center[1],r:6,fill:'#123b38',stroke:'#fff','stroke-width':2});
    if(window.innerWidth>=600){
      txt(18,32,'All polygons share the dark point.');
      txt(18,56,'Gold wedge = uncovered gap.');
    }
    metric('Angle per polygon',`${fmt(alpha)}°`);
    metric('Polygons placed',`${placed}`);
    metric('Angles around point',`${fmt(total)}° / 360°`);
    if(Math.abs(total-360)<1e-7){
      say(`${placed} × ${fmt(alpha)}° = 360°. Perfect fit at this vertex! The local angle test passes. For a full tiling, shapes must also fit everywhere else.`);
    }else if(total<360){
      say(`${placed} × ${fmt(alpha)}° = ${fmt(total)}°. There is a ${fmt(360-total)}° gap (gold). Add another ${names[n]} to see if it closes.`);
    }else{
      say(`${placed} × ${fmt(alpha)}° = ${fmt(total)}°. That is ${fmt(total-360)}° too much: the last polygon overlaps the first. Undo one and compare.`);
    }
    svg.setAttribute('aria-label',`${placed} regular ${names[n]} polygons meeting at one vertex, each angle ${fmt(alpha)} degrees, total ${fmt(total)} degrees ${Math.abs(total-360)<1e-7?'with perfect fit':total<360?'with gap':'with overlap'}.`);
  }
  function draw(){
    tabs.forEach((b,i)=>{
      b.setAttribute('aria-pressed',String(i===part));
      b.classList.toggle('selected',i===part);
    });
    guide.innerHTML=part===0?
      '<strong>Step 1 — Why n − 2 triangles?</strong><p>Pick a number of sides. Start at the orange vertex <strong>A</strong>, and press <strong>Draw next diagonal</strong> to split the polygon into triangles. A diagonal connects A to a non-neighboring vertex inside the polygon.</p>':
      '<strong>Step 2 — Will these polygons fit around one point?</strong><p>Each regular polygon contributes one interior angle at the shared point. Add copies and look for <strong>exactly 360°</strong>. Less than 360° leaves a gap; more than 360° causes overlap.</p>';
    actionRow.replaceChildren();stats.replaceChildren();clear();
    svg.setAttribute('viewBox',window.innerWidth<600?'218 0 370 340':'0 0 720 340');
    if(part===0){
      action('Draw next diagonal',()=>{diagonals++;draw()},'lab-primary',diagonals>=n-3);
      action('Undo',()=>{diagonals--;draw()},'',diagonals<=0);
      action('Show all triangles',()=>{diagonals=n-3;draw()},'',diagonals>=n-3);
      paintTriangles();
    }else{
      const alpha=180*(n-2)/n,maximum=Math.floor(360/alpha+1e-7)+1;
      action('Add a polygon',()=>{placed++;draw()},'lab-primary',placed>=maximum);
      action('Remove one',()=>{placed--;draw()},'',placed<=1);
      action('Fill as many as possible',()=>{placed=Math.floor(360/alpha+1e-7);draw()},'');
      paintVertex();
    }
  }
  draw();
}
// Module 4: show both an asymmetric original shape and its image.
// A clear letter F makes mirror reversal visible; a symmetric shape does not.
function transformLab(){
  const controls=$('controls'),guide=$('labintro'),stats=$('labstats');
  guide.hidden=false;stats.hidden=false;
  let mode=2,amount=80,showPairs=true;
  const modes=['Slide (translation)','Turn (rotation)','Mirror flip (reflection)'];
  const labels=['Slide','Turn','Mirror flip'];
  const line=document.createElement('div');line.className='transformation-select';
  const operation=document.createElement('label');operation.textContent='Choose a transformation';
  const selector=document.createElement('select');
  modes.forEach((s,i)=>selector.add(new Option(s,i)));
  selector.value='2';operation.append(selector);line.append(operation);controls.append(line);
  const adjust=document.createElement('div');adjust.className='transformation-adjust';controls.append(adjust);
  const actions=document.createElement('div');actions.className='lab-actions';controls.append(actions);
  const points=document.createElement('button');points.type='button';points.textContent='Hide matching points';
  points.onclick=()=>{showPairs=!showPairs;points.textContent=(showPairs?'Hide':'Show')+' matching points';draw()};actions.append(points);
  const reset=document.createElement('button');reset.type='button';reset.textContent='Reset example';
  reset.onclick=()=>{mode=2;amount=80;showPairs=true;selector.value='2';points.textContent='Hide matching points';rebuild()};actions.append(reset);
  selector.onchange=()=>{mode=Number(selector.value);amount=[125,90,80][mode];rebuild()};
  function metric(label,value){const box=document.createElement('div');box.className='lab-metric';
    const t=document.createElement('span');t.className='lab-metric-label';t.textContent=label;
    const v=document.createElement('strong');v.textContent=value;box.append(t,v);stats.append(box)}
  function t(x,y,str,attrs={}){const e=el('text',{x,y,fill:'#193b39','font-size':14,...attrs});e.textContent=str;return e}
  function path(d,attrs){return el('path',{d,...attrs})}
  // Ten vertices in an asymmetric block letter F, measured from its top-left corner.
  const letter=[[0,0],[92,0],[92,22],[30,22],[30,46],[73,46],[73,68],[30,68],[30,122],[0,122]];
  function polygon(pts,fill){poly(pts,fill,{'stroke-width':2.2,'fill-opacity':.84})}
  const toPoints=(ox,oy,scale=1)=>letter.map(([x,y])=>[ox+x*scale,oy+y*scale]);
  function draw(){
    clear();stats.replaceChildren();
    const mobile=window.innerWidth<600;
    const w=mobile?440:720,h=340,cx=w/2,cy=174;
    svg.setAttribute('viewBox',`0 0 ${w} ${h}`);
    const sc=mobile?.70:.85;
    const lw=92*sc,lh=122*sc;
    let original,transformed;
    if(mode===2){
      // Reflection in x=cx. Original is entirely left; reflected image entirely right.
      const d=mobile?Math.min(amount*.76,85):amount;
      const x0=cx-d-lw,y0=cy-lh/2;
      original=toPoints(x0,y0,sc);
      transformed=original.map(([x,y])=>[2*cx-x,y]);
      path(`M ${cx} 39 V 288`,{stroke:'#b66a39','stroke-width':2.7,'stroke-dasharray':'7 5'});
      t(cx,25,'MIRROR LINE',{'text-anchor':'middle','font-weight':'bold','font-size':13,fill:'#98552e'});
      if(showPairs){
        // Dashed horizontal correspondence: equal distances, same y-coordinate.
        for(const k of [0,3,6]){
          const a=original[k],b=transformed[k];
          path(`M ${a[0]} ${a[1]} H ${b[0]}`,{stroke:'#997b58','stroke-width':1.4,'stroke-dasharray':'3 5',opacity:.9});
        }
      }
      polygon(original,'#5ba99a');polygon(transformed,'#e7bb67');
      metric('Transformation','Mirror flip');
      metric('Matching heights','The same');
      metric('Left-right order','Reversed');
      say('Reflection: green F → gold backward F. The dashed orange line is a mirror. Matching corners A and A′ are at the SAME HEIGHT and the SAME DISTANCE from the mirror, on opposite sides. The letter faces the other way. That is why the quiz answer is reflection—not a slide or turn.');
      guide.innerHTML='<strong>Reflection = a mirror flip</strong><p>Look at the two F shapes. The green F stays on the left; the gold F is its <strong>backward mirror image</strong>. The orange dashed line is the mirror. A and A′ are the same distance from it, on opposite sides. Click <strong>Slide</strong> and <strong>Turn</strong> to compare.</p>';
    }else if(mode===0){
      const x0=mobile?75:195,y0=cy-lh/2;
      original=toPoints(x0,y0,sc);
      transformed=original.map(([x,y])=>[x+amount*(mobile?.85:1),y]);
      if(showPairs){
        const a=original[0],b=transformed[0];
        path(`M ${a[0]} ${a[1]-25} L ${b[0]} ${b[1]-25}`,{stroke:'#b66a39','stroke-width':3});
        path(`M ${b[0]-10} ${b[1]-31} L ${b[0]} ${b[1]-25} L ${b[0]-10} ${b[1]-19}`,{stroke:'#b66a39','stroke-width':3,fill:'none'});
      }
      polygon(original,'#5ba99a');polygon(transformed,'#e7bb67');
      metric('Transformation','Slide');metric('Point movement','Same direction');metric('Letter facing','Unchanged');
      say(`Translation: every point slides ${amount} units to the right (diagram uses scaled display units on a narrow screen). A and A′ move in the same direction; the F still faces the same way. Formula: (x,y) → (x + ${amount},y). It is NOT a mirror image.`);
      guide.innerHTML='<strong>Translation = a slide</strong><p>The gold F is just shifted to the right. Nothing is turned around or reversed. Each point moves in the <strong>same direction</strong> by the <strong>same amount</strong>. Compare this with the backward F under Mirror flip.</p>';
    }else{
      const pivot=[cx,cy];
      const x0=cx-95*sc-55*sc,y0=cy-52*sc;
      original=toPoints(x0,y0,sc);
      const a=amount*Math.PI/180;
      transformed=original.map(([x,y])=>[cx+(x-cx)*Math.cos(a)-(y-cy)*Math.sin(a),cy+(x-cx)*Math.sin(a)+(y-cy)*Math.cos(a)]);
      el('circle',{cx,cy,r:4,fill:'#a44d32',stroke:'#fff','stroke-width':1.5});
      t(cx+12,cy-9,'TURN CENTER',{'font-size':11,'font-weight':'bold',fill:'#98552e'});
      if(showPairs){
        const v=original[0],v2=transformed[0];
        path(`M ${cx} ${cy} L ${v[0]} ${v[1]} M ${cx} ${cy} L ${v2[0]} ${v2[1]}`,{stroke:'#997b58','stroke-width':1.5,'stroke-dasharray':'5 5'});
      }
      polygon(original,'#5ba99a');polygon(transformed,'#e7bb67');
      metric('Transformation','Turn');metric('Center','Fixed point');metric('Letter facing','Turned, not flipped');
      say(`Rotation: the gold F turns ${amount}° around the orange point. Each corner follows a circular path about the center. The letter rotates as a whole, rather than appearing as a backward image across a mirror line.`);
      guide.innerHTML='<strong>Rotation = a turn</strong><p>The gold F has turned around the orange center dot. Corners travel along circles centered at that point. The letter has <strong>rotated</strong>, not been flipped in a mirror.</p>';
    }
    const a0=original[0],a1=transformed[0];
    // Label corresponding vertices after drawing polygons so they remain visible.
    if(showPairs){
      el('circle',{cx:a0[0],cy:a0[1],r:4.7,fill:'#103e39',stroke:'#fff','stroke-width':1.2});
      el('circle',{cx:a1[0],cy:a1[1],r:4.7,fill:'#9d631f',stroke:'#fff','stroke-width':1.2});
      t(a0[0]-8,a0[1]-9,'A',{'font-weight':'bold','text-anchor':'end'});
      t(a1[0]+8,a1[1]-9,'A′',{'font-weight':'bold'});
    }
    t(mobile?18:26,316,'GREEN = ORIGINAL     GOLD = RESULT',{'font-size':12,'font-weight':'bold',fill:'#4d7066'});
    svg.setAttribute('aria-label',`${labels[mode]}: green original F and gold transformed F. ${mode===2?'A vertical dashed mirror line separates the original letter F from a backward F; matching points are opposite and equally distant.':mode===0?'Both letters face the same direction; one is slid to the right.':'One F is rotated about a fixed orange point.'}`);
  }
  function rebuild(){
    adjust.replaceChildren();
    const lab=document.createElement('label');lab.className='lab-side-control';
    const label=['Slide distance','Turn angle','Distance from mirror'][mode];
    lab.append(document.createTextNode(label));
    const slider=document.createElement('input');Object.assign(slider,{type:'range',min:mode===0?50:mode===1?15:35,max:mode===0?205:mode===1?180:110,step:5,value:amount});
    slider.setAttribute('aria-label',label);
    const out=document.createElement('output');out.textContent=amount+(mode===1?'°':'');
    slider.oninput=()=>{amount=Number(slider.value);out.textContent=amount+(mode===1?'°':'');draw()};
    lab.append(slider,out);adjust.append(lab);draw();
  }
  rebuild();
}
// Module 5: guide students from a single slide to two-dimensional periodicity.
function periodicLab(){
  const controls=$('controls'),guide=$('labintro'),stats=$('labstats');
  guide.hidden=false;stats.hidden=false;
  let part=0,shift=0,progress=0,a=4,b=1,c=3,showTriangle=true,showDot=true,showCorners=false;
  const shifts=[
    {label:'u — 4 units to the right',m:1,n:0,valid:true},
    {label:'v — 1 right, 3 up',m:0,n:1,valid:true},
    {label:'u + v — both moves together',m:1,n:1,valid:true},
    {label:'u/2 — only halfway right',m:.5,n:0,valid:false}
  ];
  const tabs=document.createElement('div');tabs.className='lab-tabs';controls.append(tabs);
  const names=['1 · Find a repeating slide','2 · Build a lattice'];
  const tabButtons=names.map((name,i)=>{
    const e=document.createElement('button');e.type='button';e.className='lab-tab';e.textContent=name;
    e.onclick=()=>{part=i;draw()};tabs.append(e);return e;
  });
  const choose=document.createElement('div');choose.className='period-choices';controls.append(choose);
  const adjust=document.createElement('div');adjust.className='period-sliders';controls.append(adjust);
  const actions=document.createElement('div');actions.className='lab-actions';controls.append(actions);
  const markerOptions=document.createElement('fieldset');markerOptions.className='period-markers';
  const markerLegend=document.createElement('legend');markerLegend.textContent='Explore the picture: show or hide the symbols';markerOptions.append(markerLegend);
  function markerSwitch(label,value,update){
    const lab=document.createElement('label');const input=document.createElement('input');
    input.type='checkbox';input.checked=value;input.onchange=()=>{update(input.checked);draw()};
    lab.append(input,document.createTextNode(label));markerOptions.append(lab);
  }
  markerSwitch('Green triangles (motif)',showTriangle,v=>showTriangle=v);
  markerSwitch('Orange dots (motif)',showDot,v=>showDot=v);
  markerSwitch('Dark lattice corners',showCorners,v=>showCorners=v);
  controls.append(markerOptions);
  const moveLabel=document.createElement('label');moveLabel.className='period-picker';moveLabel.textContent='Which slide should we test?';
  const moveSelect=document.createElement('select');
  shifts.forEach((it,i)=>moveSelect.add(new Option(it.label,i)));
  moveSelect.onchange=()=>{shift=Number(moveSelect.value);progress=0;draw()};
  moveLabel.append(moveSelect);choose.append(moveLabel);
  const sampleLabel=document.createElement('label');sampleLabel.className='lab-side-control';sampleLabel.append(document.createTextNode('Slide the orange sample'));
  const sampleRange=document.createElement('input');Object.assign(sampleRange,{type:'range',min:0,max:100,step:10,value:0});
  sampleRange.setAttribute('aria-label','Move the sample tile from 0 to 100 percent');
  const sampleOutput=document.createElement('output');sampleOutput.textContent='0%';
  sampleRange.oninput=()=>{progress=Number(sampleRange.value);draw()};
  sampleLabel.append(sampleRange,sampleOutput);choose.append(sampleLabel);
  const sliders=[];
  function controlSlider(label,key,min,max){
    const row=document.createElement('label');row.className='lab-side-control';row.append(document.createTextNode(label));
    const input=document.createElement('input');Object.assign(input,{type:'range',min,max,step:1,value:({a,b,c})[key]});
    input.setAttribute('aria-label',label);const output=document.createElement('output');output.textContent=input.value;
    input.oninput=()=>{({a:v=>a=v,b:v=>b=v,c:v=>c=v})[key](Number(input.value));draw()};
    row.append(input,output);sliders.push([input,output]);adjust.append(row);
  }
  controlSlider('u length: a','a',3,6);
  controlSlider('v sideways: b','b',-2,2);
  controlSlider('v upward: c','c',0,5);
  function action(t,fn,style='',disabled=false){
    const btn=document.createElement('button');btn.type='button';btn.textContent=t;btn.className=style;btn.disabled=disabled;btn.onclick=fn;actions.append(btn);
  }
  function metric(t,v){const box=document.createElement('div');box.className='lab-metric';
    const label=document.createElement('span');label.className='lab-metric-label';label.textContent=t;
    const val=document.createElement('strong');val.textContent=v;box.append(label,val);stats.append(box)}
  function textAt(x,y,t,attrs={}){const node=el('text',{x,y,fill:'#214e46','font-size':14,...attrs});node.textContent=t;return node}
  function line(x1,y1,x2,y2,attrs={}){return el('line',{x1,y1,x2,y2,...attrs})}
  function arrow(x1,y1,x2,y2,color,label){
    line(x1,y1,x2,y2,{stroke:color,'stroke-width':3.2,'stroke-linecap':'round'});
    const theta=Math.atan2(y2-y1,x2-x1),len=12;
    poly([[x2,y2],[x2-len*Math.cos(theta-.48),y2-len*Math.sin(theta-.48)],
      [x2-len*Math.cos(theta+.48),y2-len*Math.sin(theta+.48)]],color,{stroke:'none'});
    if(label)textAt((x1+x2)/2+7,(y1+y2)/2-10,label,{'font-weight':800,'font-size':18,
      stroke:'#edf2eb','stroke-width':4,'paint-order':'stroke'});
  }
  function draw(){
    clear();stats.replaceChildren();actions.replaceChildren();
    const mobile=window.innerWidth<600;
    const W=mobile?440:720,H=mobile?340:340;
    svg.setAttribute('viewBox',`0 0 ${W} ${H}`);
    const A=part===0?4:a,B=part===0?1:b,C=part===0?3:c;
    const scale=mobile?21:25;
    const u=[A*scale,0],v=[B*scale,-C*scale];
    const origin=[W/2-((u[0]+v[0])/2),H/2-((u[1]+v[1])/2)];
    const pos=(i,j)=>[origin[0]+i*u[0]+j*v[0],origin[1]+i*u[1]+j*v[1]];
    const quad=(i,j)=>[pos(i,j),pos(i+1,j),pos(i+1,j+1),pos(i,j+1)];
    const patch=(i,j,opts={})=>{
      const P=quad(i,j);
      poly(P,opts.fill||'#eef5ef',{stroke:opts.stroke||'#9fbfb0','stroke-width':opts.width||1,
        'fill-opacity':opts.opacity===undefined?1:opts.opacity,'stroke-dasharray':opts.dash||'none'});
    };
    const motifs=(i,j,tint='#267b6d')=>{
      const xy=(r,s)=>pos(i+r,j+s);
      const shape=[xy(.19,.24),xy(.72,.30),xy(.33,.66)];
      if(showTriangle)poly(shape,tint,{stroke:'#edf4ef','stroke-width':1});
      if(showDot){const dot=xy(.72,.72);el('circle',{cx:dot[0],cy:dot[1],r:mobile?3.2:4,fill:'#bc722d'});}
    };
    if(C!==0){
      // The one-color base cell and asymmetric motif are identically translated in EVERY cell.
      // Avoid checkerboard colors: those would not be invariant under u or v.
      for(let j=-9;j<=9;j++)for(let i=-12;i<=12;i++){
        const center=pos(i+.5,j+.5);
        if(center[0]<-180||center[0]>W+180||center[1]<-160||center[1]>H+160)continue;
        patch(i,j);motifs(i,j);
      }
    }else{
      // A zero vertical component makes the fundamental cell collapse to a line.
      line(20,H/2,W-20,H/2,{stroke:'#a4b7ad','stroke-width':2,'stroke-dasharray':'6 6'});
      for(let i=-7;i<=7;i++){
        const p=pos(i,0);if(p[0]>15&&p[0]<W-15)el('circle',{cx:p[0],cy:H/2,r:4,fill:'#267b6d'});
      }
    }
    // Lattice points are the cell corners, NOT the little orange decoration dots.
    if(C!==0&&showCorners){
      for(let j=-9;j<=9;j++)for(let i=-12;i<=12;i++){
        const p=pos(i,j);
        if(p[0]>=1&&p[0]<=W-1&&p[1]>=1&&p[1]<=H-1){
          el('circle',{cx:p[0],cy:p[1],r:mobile?2.3:2.8,fill:'#173b37',stroke:'#eaf3ed','stroke-width':.75});
        }
      }
    }
    if(part===0){
      const chosen=shifts[shift],t=progress/100;
      // Use the midpoint of the original unit cell as the reference for the slide.
      const src=pos(.5,.5),end=pos(.5+chosen.m,.5+chosen.n),dst=pos(.5+t*chosen.m,.5+t*chosen.n);
      patch(0,0,{fill:'#5ba99a',opacity:.20,stroke:'#115e54',width:3});
      arrow(src[0],src[1],end[0],end[1],'#a6602c',chosen.m===.5?'u/2':shift===2?'u + v':shift===0?'u':'v');
      patch(t*chosen.m,t*chosen.n,{fill:'#efb45c',opacity:.52,stroke:'#b46b2c',width:3.2,dash:'7 4'});
      motifs(t*chosen.m,t*chosen.n,'#b46b2c');
      el('circle',{cx:src[0],cy:src[1],r:5.4,fill:'#14564d',stroke:'#fff','stroke-width':1.3});
      el('circle',{cx:end[0],cy:end[1],r:5.3,fill:'#ad5e27',stroke:'#fff','stroke-width':1.4});
      sampleRange.value=progress;sampleOutput.textContent=`${progress}%`;
      metric('Slide complete',`${progress}%`);
      metric('Chosen movement',shift===0?'u = (4, 0)':shift===1?'v = (1, 3)':shift===2?'u+v = (5, 3)':'u/2 = (2, 0)');
      metric('Perfect pattern match',progress!==100?'Not tested yet':chosen.valid?'YES':'NO');
      guide.innerHTML='<strong>Activity 1 — Identify the cell and its markings, then test a slide</strong><p><strong>Pale parallelogram = cell.</strong> The <strong>green triangle and small orange dot</strong> are decorations (the <strong>motif</strong>) repeated in the same positions in every cell. They do not represent separate tiles or lattice points. The <strong>dark dots at the cell corners</strong>, if enabled above, are the actual lattice points. The solid green outline marks the starting cell; the orange dashed outline shows a sample that slides. Choose u, v, or u/2, and move to <strong>100%</strong>.</p>';
      if(progress<100){
        say(`Move the orange sample to 100%. “${chosen.label}” is the proposed slide. Compare where the cell borders, green triangle, and orange dot land. You can hide the markings to concentrate on the cells; this changes only the display, not which slides are valid. A period must work for the entire infinite pattern.`);
      }else if(chosen.valid){
        say(`YES — ${shift===0?'u=(4,0)':shift===1?'v=(1,3)':'u+v=(5,3)'} is a translation period. The complete parallelogram cell lands on a matching cell. Its triangle and orange dot, if visible, also land on corresponding triangle and dot marks. Every cell has that same motif, so the entire infinite decorated pattern repeats.`);
      }else{
        say('NO — u/2 = (2,0) moves only halfway across a complete cell. The cell borders do not align with cell borders, and the green triangle / orange dot motif (if shown) also fails to align. This particular half-step is not a period.');
      }
      action('Finish slide (100%)',()=>{progress=100;draw()},'lab-primary',progress===100);
      action('Start slide again',()=>{progress=0;draw()},'',progress===0);
      action('Try a half-step',()=>{shift=3;moveSelect.value='3';progress=100;draw()},'',shift===3&&progress===100);
      svg.setAttribute('aria-label',`Repeated parallelogram cells. Green triangle and small orange dot are interior decorative motifs, not lattice points. ${showCorners?'Dark cell corner lattice points are shown.':''} The orange sample moved ${progress} percent of ${chosen.label}. ${progress===100?(chosen.valid?'The pattern aligns, so this is a period.':'The pattern does not align, so it is not a period.'):'The slide is still in progress.'}`);
    }else{
      // Show the two independent vectors, fundamental parallelogram, and area.
      if(C>0){
        patch(0,0,{fill:'#f3cb79',opacity:.64,stroke:'#b06526',width:3});
        motifs(0,0,'#246d63');
        const O=pos(0,0),U=pos(1,0),V=pos(0,1),UV=pos(1,1);
        el('circle',{cx:O[0],cy:O[1],r:5.5,fill:'#123b38',stroke:'#fff','stroke-width':1.4});
        arrow(O[0],O[1],U[0],U[1],'#246c68','u');
        arrow(O[0],O[1],V[0],V[1],'#b0682a','v');
        textAt(O[0]-12,O[1]+20,'O',{'font-weight':800});
        if(!mobile)textAt(UV[0]+8,UV[1]-7,'O+u+v',{'font-size':12,'font-weight':700});
      }else{
        const O=[W/2-90,H/2],U=[O[0]+A*scale,O[1]],V=[O[0]+B*scale,O[1]];
        el('circle',{cx:O[0],cy:O[1],r:5.5,fill:'#123b38'});
        arrow(O[0],O[1],U[0],U[1],'#246c68','u');
        if(B!==0)arrow(O[0],O[1],V[0],V[1],'#b0682a','v');
        else textAt(O[0]+10,O[1]-30,'v = (0,0)',{'font-weight':700});
        textAt(mobile?18:48,75,'Both moves stay on ONE line.',{'font-size':mobile?16:20,'font-weight':800});
        textAt(mobile?18:48,102,'No two-dimensional cell can form.',{'font-size':mobile?14:17});
      }
      const area=A*C;
      metric('Horizontal move u',`(${A}, 0)`);
      metric('Second move v',`(${B}, ${C})`);
      metric('Cell area',`${area} square units`);
      guide.innerHTML='<strong>Activity 2 — Build the lattice using its corners</strong><p>The <strong>dark point O</strong> is one lattice corner. <strong>u = (a, 0)</strong> moves right to another corner; <strong>v = (b, c)</strong> moves sideways and upward to a third corner. The pale parallelogram is still the cell, while its triangle and orange dot are still decorations, not generating points. Turn on <strong>Dark lattice corners</strong> to reveal the repeating point grid. The arrows must be nonparallel for a 2D lattice; move c to 0 to see the cell collapse.</p>';
      if(C===0){
        say(`Now u=(${A},0) and v=(${B},0) both lie on the same horizontal line. They cannot reach points above or below it. The fundamental parallelogram collapses: area = ${A} × 0 = 0. These vectors are DEPENDENT, not a 2D lattice basis.`);
      }else{
        say(`The repeated cell is the gold parallelogram. Its corners are O, O+u, O+v, O+u+v. Here u=(${A},0) and v=(${B},${C}). The base is ${A}, the vertical height is ${C}, so the area is ${A} × ${C} = ${area} square units. ${B===0?'The grid is straight (no sideways shear).':`The sideways shift b=${B} slants the cell, but does not change its height or area.`} Since the area is not zero, the vectors are independent.`);
      }
      sliders.forEach(([input,output])=>output.textContent=input.value);
      action('Show why parallel fails',()=>{c=0;sliders[2][0].value=0;draw()},'lab-primary',C===0);
      action('Restore 2D lattice',()=>{a=4;b=1;c=3;sliders.forEach(([input],i)=>input.value=[a,b,c][i]);draw()});
      svg.setAttribute('aria-label',C===0?`Both arrows are horizontal, and the area is zero: no two-dimensional lattice.`:`A periodic parallelogram grid with vectors u=(${A},0) and v=(${B},${C}), and a highlighted fundamental cell of area ${area} square units.`);
    }
    tabs.hidden=false;choose.hidden=part!==0;adjust.hidden=part!==1;
    tabButtons.forEach((e,i)=>{e.classList.toggle('selected',i===part);e.setAttribute('aria-pressed',String(i===part))});
  }
  draw();
}
// Module 6: scaffold substitution, visual candidate shifts, then the mathematical distinction.
function fibonacciLab(){
  const controls=$('controls'),guide=$('labintro'),stats=$('labstats');
  guide.hidden=false;stats.hidden=false;
  let part=window.TILING_PREVIEW_PENROSE===true?2:0,step=0,selected=0,pattern=0,shift=2,penroseLevel=0,penroseHighlight='both',penroseSelected=-1,penroseShowHalves=false,penroseMode='triangles',penroseGuidedStage=0,penroseTimer=null,penrosePairType='thick';
  const words=['L'];
  for(let k=0;k<12;k++)words.push([...words[words.length-1]].map(c=>c==='L'?'LS':'L').join(''));
  const phi=(1+Math.sqrt(5))/2;
  const refWord='LS'.repeat(110);
  const maxStep=7;
  const tabs=document.createElement('div');tabs.className='lab-tabs';controls.append(tabs);
  const steps=['1 · Build Fibonacci','2 · Test a slide','3 · Penrose rhombi'];
  const tabButtons=steps.map((title,i)=>{
    const b=document.createElement('button');b.type='button';b.className='lab-tab';b.textContent=title;
    b.onclick=()=>{if(i!==2)stopPenroseAnimation();part=i;draw();};tabs.append(b);return b;
  });
  const rules=document.createElement('div');rules.className='fib-rules';controls.append(rules);
  rules.innerHTML='<div class="fib-rule"><strong>Rule 1</strong><span class="fib-L">L</span><span aria-hidden="true">→</span><span class="fib-L">L</span><span class="fib-S">S</span></div><div class="fib-rule"><strong>Rule 2</strong><span class="fib-S">S</span><span aria-hidden="true">→</span><span class="fib-L">L</span></div><p>Every symbol changes <strong>at the same time</strong>. L is a long interval (green); S is a short interval (gold).</p>';
  const settings=document.createElement('div');settings.className='fib-compare-settings';controls.append(settings);
  const choose=document.createElement('label');choose.className='fib-picker';choose.textContent='Which pattern should we test?';
  const selector=document.createElement('select');
  selector.add(new Option('Repeating example: LSLSLSLS…','0'));
  selector.add(new Option('Fibonacci pattern: LSL LSL…','1'));
  selector.value='0';selector.onchange=()=>{pattern=Number(selector.value);draw()};
  choose.append(selector);settings.append(choose);
  const penroseSettings=document.createElement('div');penroseSettings.className='penrose-settings';controls.append(penroseSettings);
  const penroseLevelLabel=document.createElement('label');penroseLevelLabel.className='lab-side-control';penroseLevelLabel.textContent='Subdivision round:';
  const penroseSlider=document.createElement('input');Object.assign(penroseSlider,{type:'range',min:0,max:7,step:1,value:penroseLevel});penroseSlider.setAttribute('aria-label','Penrose subdivision round');
  const penroseOut=document.createElement('output');penroseOut.textContent=String(penroseLevel);penroseSlider.oninput=()=>{stopPenroseAnimation();penroseGuidedStage=-1;penroseLevel=Number(penroseSlider.value);penroseOut.textContent=penroseSlider.value;penroseSelected=-1;draw()};
  penroseLevelLabel.append(penroseSlider,penroseOut);penroseSettings.append(penroseLevelLabel);
  const penroseFocusLabel=document.createElement('label');penroseFocusLabel.className='fib-picker';penroseFocusLabel.textContent='Which rhombi do you want to highlight?';
  const penroseFocus=document.createElement('select');[['both','Show both types'],['thick','Highlight thick (72°)'],['thin','Highlight thin (36°)']].forEach(([v,t])=>penroseFocus.add(new Option(t,v)));
  penroseFocus.onchange=()=>{stopPenroseAnimation();penroseGuidedStage=-1;penroseHighlight=penroseFocus.value;draw()};penroseFocusLabel.append(penroseFocus);penroseSettings.append(penroseFocusLabel);
  const penroseModeLabel=document.createElement('label');penroseModeLabel.className='fib-picker';penroseModeLabel.textContent='Which view helps you most?';
  const penroseModeSelect=document.createElement('select');[['paired','Paired rhombi (recommended)'],['triangles','Triangle building blocks'],['finished','Finished patch only']].forEach(([v,t])=>penroseModeSelect.add(new Option(t,v)));
  penroseModeSelect.value='triangles';
  penroseModeSelect.onchange=()=>{stopPenroseAnimation();penroseGuidedStage=-1;penroseMode=penroseModeSelect.value;penroseShowHalves=penroseMode!=='finished';penroseHalves.checked=penroseShowHalves;draw()};
  penroseModeLabel.append(penroseModeSelect);penroseSettings.append(penroseModeLabel);
  const penroseHalfLabel=document.createElement('label');penroseHalfLabel.className='penrose-halves';
  const penroseHalves=document.createElement('input');penroseHalves.type='checkbox';penroseHalves.checked=false;penroseShowHalves=false;penroseHalves.onchange=()=>{stopPenroseAnimation();penroseGuidedStage=-1;penroseShowHalves=penroseHalves.checked;draw()};
  penroseHalfLabel.append(penroseHalves,document.createTextNode('Show triangle construction lines'));penroseSettings.append(penroseHalfLabel);

  // A focus diagram explains the pairing directly, with an arrow between two
  // separated Robinson triangles and the resulting rhombus.
  const penroseBuildDemo=document.createElement('section');
  penroseBuildDemo.className='penrose-build-demo';
  penroseBuildDemo.setAttribute('aria-label','From two triangles to one rhombus');
  penroseSettings.append(penroseBuildDemo);
  const penroseStagePanel=document.createElement('section');
  penroseStagePanel.className='penrose-stage-panel';
  penroseStagePanel.setAttribute('aria-live','polite');
  penroseSettings.append(penroseStagePanel);
  const penroseGuidedControls=document.createElement('div');
  penroseGuidedControls.className='penrose-guided-controls';
  penroseSettings.append(penroseGuidedControls);
  const guidedFrames=[
    {label:'Start with ten triangles',level:0,mode:'triangles',details:'This is the starting wheel. Ten congruent skinny golden triangles meet at the center; no subdivision has happened yet.'},
    {label:'Cut each triangle once',level:1,mode:'triangles',details:'Every old triangle is replaced by two or three smaller golden triangles using fixed golden-ratio cuts.'},
    {label:'Repeat the same subdivision',level:2,mode:'triangles',details:'We apply the SAME rule to every new triangle. Notice how many more small triangles appear.'},
    {label:'Pair triangular halves',level:2,mode:'paired',details:'Now join matched neighboring triangles along a shared diagonal. Two halves form one thick or thin rhombus. White dashed segments identify the joining seams.'},
    {label:'View the larger Penrose patch',level:4,mode:'finished',details:'Repeating the subdivision produces a detailed patch of two kinds of rhombi. This is still finite: a proof of nonperiodicity requires reasoning about infinite valid tilings.'}
  ];
  function stopPenroseAnimation(){if(penroseTimer!==null){clearInterval(penroseTimer);penroseTimer=null;}}
  // Clean up an interval when the user navigates to another course module.
  window.addEventListener('hashchange',stopPenroseAnimation,{once:true});
  function updateGuidedStage(i){
    penroseGuidedStage=Math.max(0,Math.min(guidedFrames.length-1,i));
    const frame=guidedFrames[penroseGuidedStage];
    penroseLevel=frame.level;penroseMode=frame.mode;penroseSelected=-1;
    penroseSlider.value=String(penroseLevel);penroseOut.textContent=String(penroseLevel);
    penroseModeSelect.value=penroseMode;
    penroseShowHalves=penroseMode==='paired';penroseHalves.checked=penroseShowHalves;
    draw();
    if(penroseTimer!==null && !(window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches)){
      try{svg.animate([{opacity:.25},{opacity:1}],{duration:520,easing:'ease-out'});}catch{}
    }
  }
  function togglePenrosePlay(){
    if(penroseTimer!==null){stopPenroseAnimation();draw();return;}
    if(penroseGuidedStage<0||penroseGuidedStage===guidedFrames.length-1)updateGuidedStage(0);
    else updateGuidedStage(penroseGuidedStage);
    penroseTimer=setInterval(()=>{
      if(penroseGuidedStage>=guidedFrames.length-1){stopPenroseAnimation();draw();return;}
      updateGuidedStage(penroseGuidedStage+1);
      if(penroseGuidedStage===guidedFrames.length-1){stopPenroseAnimation();draw();}
    },3000);
    draw();
  }
  function nextGuidedStage(delta){
    stopPenroseAnimation();
    updateGuidedStage(Math.max(0,penroseGuidedStage)+delta);
  }
  function drawPairDiagram(){
    // Both input triangles are exactly the halves of the output rhombus.
    const theta=(penrosePairType==='thick'?72:36)*Math.PI/180;
    const s=66,dx=s*Math.cos(theta),dy=-s*Math.sin(theta);
    const A=[0,0],B=[s,0],C=[s+dx,dy],D=[dx,dy];
    const at=(pts,ox,oy)=>pts.map(([x,y])=>`${(x+ox).toFixed(2)},${(y+oy).toFixed(2)}`).join(' ');
    const color=penrosePairType==='thick'?'#5aa99a':'#efc477';
    const border=penrosePairType==='thick'?'#245c52':'#91692a';
    const tag=penrosePairType==='thick'?'THICK · 72°':'THIN · 36°';
    penroseBuildDemo.innerHTML=`<div class="penrose-demo-heading"><strong>Look closely: 2 triangles → 1 rhombus</strong><span class="penrose-demo-note">Select which tile to inspect:</span><button type="button" data-tile="thick" aria-pressed="${penrosePairType==='thick'}">Green thick (72°)</button><button type="button" data-tile="thin" aria-pressed="${penrosePairType==='thin'}">Gold thin (36°)</button></div><svg viewBox="0 0 440 162" role="img" aria-label="Two separated ${penrosePairType} triangle halves on the left, an arrow pointing right, and one complete ${penrosePairType} rhombus joined along a dashed line on the right"><polygon points="${at([A,B,D],20,104)}" fill="${color}" stroke="${border}" stroke-width="2"/><polygon points="${at([D,B,C],45,96)}" fill="${color}" opacity=".72" stroke="${border}" stroke-width="2"/><path d="M193 70 H234 M224 62 L234 70 L224 78" fill="none" stroke="#b16027" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><polygon points="${at([A,B,C,D],265,104)}" fill="${color}" stroke="${border}" stroke-width="2.6"/><line x1="${(B[0]+265).toFixed(2)}" y1="${(B[1]+104).toFixed(2)}" x2="${(D[0]+265).toFixed(2)}" y2="${(D[1]+104).toFixed(2)}" stroke="#fff" stroke-width="3" stroke-dasharray="5 4"/><text x="86" y="145" fill="#34524c" font-size="14" font-weight="700" text-anchor="middle">2 matching halves</text><text x="323" y="145" fill="#34524c" font-size="14" font-weight="700" text-anchor="middle">1 ${penrosePairType} rhombus</text><text x="350" y="18" fill="${border}" font-size="13" font-weight="800" text-anchor="middle">${tag}</text></svg><p>The two triangles on the left fit together <strong>edge to edge</strong>. The white dashed diagonal in the completed tile marks their shared edge. This shows <em>pairing</em>; the golden-ratio cuts happen in a separate subdivision step.</p>`;
    penroseBuildDemo.querySelectorAll('button[data-tile]').forEach(b=>b.onclick=()=>{penrosePairType=b.dataset.tile;drawPairDiagram();});
  }
  function drawGuidedPanel(){
    const i=penroseGuidedStage;
    if(i<0){
      penroseStagePanel.innerHTML='<strong>Free exploration</strong><p>Use the subdivision slider and view selector above, or press “Restart guided build” to learn the construction from the beginning.</p>';
    }else{
      const f=guidedFrames[i];
      penroseStagePanel.innerHTML=`<div class="penrose-stage-top"><strong>Guided build · Step ${i+1} of ${guidedFrames.length}</strong><span>3 seconds per step</span></div><h3>${f.label}</h3><p>${f.details}</p><div class="penrose-stage-progress" role="progressbar" aria-label="Guided build progress" aria-valuemin="1" aria-valuemax="${guidedFrames.length}" aria-valuenow="${i+1}"><span style="width:${(i+1)/guidedFrames.length*100}%"></span></div>`;
    }
    penroseGuidedControls.replaceChildren();
    const make=(label,cb,disabled=false,primary=false)=>{const b=document.createElement('button');b.type='button';b.textContent=label;b.disabled=disabled;if(primary)b.className='lab-primary';b.onclick=cb;penroseGuidedControls.append(b);};
    make(penroseTimer!==null?'⏸ Pause animation':'▶ Play slow animation',togglePenrosePlay,false,true);
    make('← Previous step',()=>nextGuidedStage(-1),i<=0);
    make('Next step →',()=>nextGuidedStage(+1),i===guidedFrames.length-1);
    make('Restart guided build',()=>{stopPenroseAnimation();updateGuidedStage(0);});
  }
  drawPairDiagram();
  const shiftLabel=document.createElement('label');shiftLabel.className='lab-side-control';shiftLabel.textContent='Try moving by this many positions:';
  const slider=document.createElement('input');Object.assign(slider,{type:'range',min:1,max:8,step:1,value:2});slider.setAttribute('aria-label','Candidate shift in positions');
  const out=document.createElement('output');out.textContent='2';
  slider.oninput=()=>{shift=Number(slider.value);out.textContent=String(shift);draw()};
  shiftLabel.append(slider,out);settings.append(shiftLabel);
  const actions=document.createElement('div');actions.className='lab-actions';controls.append(actions);
  function action(t,cb,style='',disabled=false){let b=document.createElement('button');b.type='button';b.textContent=t;b.className=style;b.disabled=disabled;b.onclick=cb;actions.append(b)}
  function metric(t,v){const e=document.createElement('div');e.className='lab-metric';const l=document.createElement('span');l.className='lab-metric-label';l.textContent=t;const val=document.createElement('strong');val.textContent=v;e.append(l,val);stats.append(e)}
  function text(x,y,t,attrs={}){const e=el('text',{x,y,fill:'#193b39','font-size':15,...attrs});e.textContent=t;return e}
  function strip(word,y,W,rangeFrom=0,rangeLength=0,clickable=false){
    const x0=28,available=W-56;
    const sum=[...word].reduce((x,c)=>x+(c==='L'?phi:1),0);
    const factor=available/sum;
    let x=x0;
    for(let i=0;i<word.length;i++){
      const c=word[i],w=(c==='L'?phi:1)*factor;
      const hilite=i>=rangeFrom&&i<rangeFrom+rangeLength;
      const rect=el('rect',{x:x.toFixed(2),y,width:Math.max(w,.65).toFixed(2),height:37,rx:Math.min(2,w/5),fill:c==='L'?'#5ba99a':'#e7bb67',stroke:hilite?'#9b481e':'#fff','stroke-width':hilite?Math.min(2.5,w/4):.65,tabindex:clickable?'0':'-1'});
      if(clickable){rect.setAttribute('role','button');rect.setAttribute('aria-label',`Inspect tile ${i+1}, ${c}`);
        rect.onclick=()=>{selected=i;draw()};rect.onkeydown=ev=>{if(ev.key==='Enter'||ev.key===' '){ev.preventDefault();selected=i;draw()}};
        rect.style.cursor='pointer';}
      if(w>17)text(x+w/2,y+25,c,{'text-anchor':'middle','font-size':15,'font-weight':800,fill:'#163e37','pointer-events':'none'});
      x+=w;
    }
  }

  const penroseCache=new Map();
  // A Penrose P3 patch: 10 alternating Robinson triangles, recursively deflated.
  // Type 0 has angles 36°/72°/72° (half of a THIN rhombus).
  // Type 1 has angles 108°/36°/36° (half of a THICK rhombus).
  // Pair mirrored halves along the short/long diagonal to display whole rhombi.
  function penroseGeometry(level){
    if(penroseCache.has(level))return penroseCache.get(level);
    const ph=(1+Math.sqrt(5))/2,interpolate=(a,b,t)=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t];
    let triangles=[];
    for(let i=0;i<10;i++){
      let B=[Math.cos((2*i-1)*Math.PI/10),Math.sin((2*i-1)*Math.PI/10)];
      let C=[Math.cos((2*i+1)*Math.PI/10),Math.sin((2*i+1)*Math.PI/10)];
      if(i%2===0)[B,C]=[C,B];
      triangles.push({type:'thin',v:[[0,0],B,C]});
    }
    for(let k=0;k<level;k++){
      const next=[];
      for(const t of triangles){
        const [A,B,C]=t.v;
        if(t.type==='thin'){
          const P=interpolate(A,B,1/ph);
          next.push({type:'thin',v:[C,P,B]},{type:'thick',v:[P,C,A]});
        }else{
          const Q=interpolate(B,A,1/ph),R=interpolate(B,C,1/ph);
          next.push({type:'thick',v:[R,C,A]},{type:'thick',v:[Q,R,B]},{type:'thin',v:[R,Q,A]});
        }
      }
      triangles=next;
    }
    const pointKey=p=>`${p[0].toFixed(7)},${p[1].toFixed(7)}`;
    const unmatched=new Map(),rhombi=[];
    for(const t of triangles){
      const sides=[0,1,2].map(i=>({i,length:(t.v[i][0]-t.v[(i+1)%3][0])**2+(t.v[i][1]-t.v[(i+1)%3][1])**2}));
      sides.sort((a,b)=>a.length-b.length);
      const j=(t.type==='thin'?sides[0]:sides[2]).i;
      const U=t.v[j],V=t.v[(j+1)%3],apex=t.v[(j+2)%3];
      const key=`${t.type}:${[pointKey(U),pointKey(V)].sort().join('/')}`;
      if(unmatched.has(key)){
        const other=unmatched.get(key);unmatched.delete(key);
        rhombi.push({type:t.type,points:[other.apex,U,apex,V],seam:[U,V]});
      }else unmatched.set(key,{type:t.type,apex,v:t.v});
    }
    const partial=[...unmatched.values()];
    const counts={thin:0,thick:0};for(const r of rhombi)counts[r.type]++;
    const result={rhombi,partial,counts,triangles};penroseCache.set(level,result);return result;
  }
  function drawPenrose(mobile){
    const W=mobile?460:720,H=mobile?410:430;
    svg.setAttribute('viewBox',`0 0 ${W} ${H}`);
    const info=penroseGeometry(penroseLevel),radius=mobile?174:192;
    const place=p=>[W/2+radius*p[0],H/2+radius*p[1]];
    function drawTrianglePatch(){
      info.triangles.forEach(t=>{
        const pts=t.v.map(place);
        const fill=t.type==='thin'?'#f6d9a2':'#b9ddd6';
        const outline=t.type==='thin'?'#8c6a32':'#235b50';
        const tri=poly(pts,fill,{stroke:outline,'stroke-width':penroseLevel>=6?.7:1.05,'fill-opacity':.96});
        const tooltip=document.createElementNS('http://www.w3.org/2000/svg','title');
        tooltip.textContent=`${t.type==='thin'?'Thin-half':'Thick-half'} Robinson triangle`;tri.append(tooltip);
      });
    }
    function drawRhombi(alwaysSeam){
      for(const half of info.partial){poly(half.v.map(place),'#d2dcd2',{stroke:'#9daf9f','stroke-width':.75,'stroke-dasharray':'3 3'});}
      for(let i=0;i<info.rhombi.length;i++){
        const r=info.rhombi[i],emphasized=penroseHighlight==='both'||r.type===penroseHighlight;
        const selectedTile=i===penroseSelected;
        const color=r.type==='thick'?'#5aa99a':'#efc477';
        const pts=r.points.map(place);
        const shape=poly(pts,color,{stroke:selectedTile?'#a7442f':'#235b50','stroke-width':selectedTile?3.8:penroseLevel>=6?.65:1.2,'fill-opacity':emphasized?1:.22,tabindex:'0',role:'button','aria-label':`${r.type} Penrose rhombus, ${r.type==='thick'?'72':'36'} degree acute angle; select to inspect`});
        shape.style.cursor='pointer';
        const tooltip=document.createElementNS('http://www.w3.org/2000/svg','title');tooltip.textContent=`${r.type==='thick'?'Thick':'Thin'} rhombus · acute angle ${r.type==='thick'?'72°':'36°'}`;shape.append(tooltip);
        shape.onclick=()=>{penroseSelected=i;draw()};
        shape.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();penroseSelected=i;draw();}};
        if(alwaysSeam || penroseShowHalves){
          const [a,b]=r.seam.map(place);el('line',{x1:a[0],y1:a[1],x2:b[0],y2:b[1],stroke:'#fff','stroke-width':penroseLevel>=5?.8:1.5,'stroke-dasharray':'3 2','pointer-events':'none'});
        }
      }
    }
    if(penroseMode==='triangles') drawTrianglePatch();
    else if(penroseMode==='paired') drawRhombi(true);
    else drawRhombi(false);
    el('circle',{cx:W/2,cy:H/2,r:2.5,fill:'#143e38','pointer-events':'none'});
    guide.innerHTML=`<strong>Activity 3 — See how the Penrose patch is built</strong>
      <p><strong>Step 1: start with a wheel of 10 skinny triangles.</strong> All of them meet at the center. The center dot in the picture marks that original meeting point.</p>
      <p><strong>Step 2: subdivide every triangle using the golden ratio.</strong> A thin golden triangle produces <strong>2</strong> pieces (one thin, one thick); a thick triangle produces <strong>3</strong> (two thick, one thin). Look at the labeled cuts in STEP B above. Use the slider or the button <strong>“Subdivide once”</strong>. The pieces get smaller, but the whole circular patch stays about the same size.</p>
      <p><strong>Step 3: pair neighboring triangles into rhombi.</strong> Follow the large orange arrow in the picture above: <strong>2 matching triangles → 1 rhombus</strong>. Use <strong>“Triangle building blocks”</strong>, then <strong>“Paired rhombi”</strong>, to find the same relationship in the full patch.</p>
      <p><strong>Step 4: compare the two rhombi.</strong> Thick rhombi are green with acute angle 72°. Thin rhombi are gold with acute angle 36°. Click one rhombus to inspect it.</p>
      <p class="penrose-warning"><strong>What this picture is for:</strong> it helps you <em>see the construction</em>. It does not by itself prove a theorem about the infinite tiling. The full Penrose theorem also uses matching rules and an argument about all valid infinite tilings.</p>`;
    drawGuidedPanel();
    const countThin=info.counts.thin,countThick=info.counts.thick;
    const ratio=countThin?(countThick/countThin).toFixed(3):'—';
    metric('View',penroseMode==='triangles'?'Triangle building blocks':penroseMode==='paired'?'Paired rhombi':'Finished patch');
    metric('Subdivision round',String(penroseLevel));
    metric('Complete tiles (thick / thin)',`${countThick} / ${countThin}`);
    metric('Count ratio (target φ ≈ 1.618)',ratio);
    const chosen=info.rhombi[penroseSelected];
    const tileRead=chosen?` You selected a ${chosen.type.toUpperCase()} rhombus. Its angles are ${chosen.type==='thick'?'72° and 108°':'36° and 144°'}, with equal-length edges.`:' Click a complete green or gold rhombus to inspect its angles.';
    if(penroseMode==='triangles'){
      say(`You are viewing the triangular building blocks BEFORE they are paired into rhombi. At round ${penroseLevel}, the patch contains ${info.triangles.length} Robinson triangles. The goal of this view is to show where the Penrose rhombi come from.`);
    }else if(penroseMode==='paired'){
      say(`You are viewing the patch in the most explanatory mode: each finished rhombus is shown together with the white dashed seam that splits it into two triangles. Round ${penroseLevel} has ${countThick} thick rhombi and ${countThin} thin rhombi. The ${info.partial.length} gray boundary pieces are incomplete halves cut off by the edge of this finite patch.${tileRead}`);
    }else{
      say(`Round ${penroseLevel}: ${countThick} complete thick rhombi and ${countThin} complete thin rhombi; thick/thin = ${ratio}. This is the finished patch view, without emphasizing the internal triangle halves. Switch back to “Paired rhombi” if you want to see how the shapes are built.${tileRead}`);
    }
    action('← One round back',()=>{stopPenroseAnimation();penroseGuidedStage=-1;penroseLevel=Math.max(0,penroseLevel-1);penroseSlider.value=String(penroseLevel);penroseOut.textContent=String(penroseLevel);penroseSelected=-1;draw()},'',penroseLevel===0);
    action('Subdivide once →',()=>{stopPenroseAnimation();penroseGuidedStage=-1;penroseLevel=Math.min(7,penroseLevel+1);penroseSlider.value=String(penroseLevel);penroseOut.textContent=String(penroseLevel);penroseSelected=-1;draw()},'lab-primary',penroseLevel===7);
    action('Reset to round 4',()=>{stopPenroseAnimation();penroseGuidedStage=-1;penroseLevel=4;penroseSlider.value='4';penroseOut.textContent='4';penroseHighlight='both';penroseFocus.value='both';penroseSelected=-1;penroseShowHalves=true;penroseHalves.checked=true;penroseMode='paired';penroseModeSelect.value='paired';draw()},'',penroseLevel===4&&penroseHighlight==='both'&&penroseShowHalves&&penroseSelected<0&&penroseMode==='paired');
    svg.setAttribute('aria-label',`Penrose patch after ${penroseLevel} subdivisions in ${penroseMode} view. ${countThick} complete thick rhombi, ${countThin} complete thin rhombi, and ${info.partial.length} incomplete boundary halves.`);
  }

  function draw(){
    stats.replaceChildren();actions.replaceChildren();clear();
    const mobile=window.innerWidth<600,W=mobile?460:720;
    svg.setAttribute('viewBox',`0 0 ${W} 310`);
    tabButtons.forEach((b,i)=>{b.classList.toggle('selected',i===part);b.setAttribute('aria-pressed',String(i===part))});
    rules.hidden=part!==0;settings.hidden=part!==1;penroseSettings.hidden=part!==2;
    if(part===2){drawPenrose(mobile);return;}
    if(part===0){
      const before=words[step],after=words[step+1];selected=Math.min(selected,before.length-1);
      const leadLength=[...before.slice(0,selected)].reduce((a,c)=>a+(c==='L'?2:1),0);
      const replacement=before[selected]==='L'?'LS':'L';
      guide.innerHTML='<strong>Activity 1 — Apply the rules, one round at a time</strong><p>Begin with one <strong>L</strong>. The <strong>top</strong> strip is what you have now; the <strong>bottom</strong> strip previews the NEXT round. Replace <em>every</em> L with LS and <em>every</em> S with L. Press <strong>Apply substitution</strong> to move forward. The orange outline shows how one selected symbol changes; click any tile in the top strip or use “Inspect next tile”.</p>';
      text(28,39,`NOW  ·  round ${step}  ·  ${before.length} symbols`,{'font-weight':800,'font-size':mobile?15:17});
      strip(before,56,W,selected,1,true);
      text(28,152,`NEXT  ·  round ${step+1}  ·  ${after.length} symbols`,{'font-weight':800,'font-size':mobile?15:17});
      strip(after,170,W,leadLength,replacement.length,false);
      text(28,254,`Selected tile ${selected+1}:  ${before[selected]} → ${replacement}`,{'font-size':mobile?17:19,'font-weight':800,fill:'#994816'});
      text(28,285,'The strip grows by REPLACEMENT, not by copying a fixed block.',{'font-size':mobile?12.5:15});
      const countL=[...before].filter(c=>c==='L').length,countS=before.length-countL;
      metric('Round completed',String(step));metric('L and S now',`${countL} L   ·   ${countS} S`);
      metric('Current ratio L/S',countS===0?'Not yet defined':(countL/countS).toFixed(4));
      action('Apply substitution →',()=>{step=Math.min(maxStep,step+1);selected=0;draw()},'lab-primary',step===maxStep);
      action('Go back one round',()=>{step--;selected=0;draw()},'',step===0);
      action('Inspect next tile',()=>{selected=(selected+1)%before.length;draw()},'',before.length<2);
      action('Start from L',()=>{step=0;selected=0;draw()},'',step===0);
      say(`Round ${step}: ${before}. Green L becomes green L followed by gold S; gold S becomes green L. We replace every tile simultaneously. ${countS===0?'The L/S ratio is undefined at the start because there are no S tiles yet.':`There are ${countL} L blocks and ${countS} S blocks: L/S = ${countL}/${countS} = ${(countL/countS).toFixed(4)}. As the rounds continue, this ratio approaches about 1.6180.`} Select a tile in NOW to see exactly where it goes in NEXT.`);
      svg.setAttribute('aria-label',`Fibonacci substitution at round ${step}. Current word ${before}; next word ${after}. Selected ${before[selected]} changes to ${replacement}.`);
    }else{
      const source=pattern===0?refWord:words[12];
      const count=mobile?30:42,head=source.slice(0,count),shifted=source.slice(shift,shift+count);
      const mismatches=[...head].reduce((sum,c,i)=>sum+(c!==shifted[i]?1:0),0);
      guide.innerHTML='<strong>Activity 2 — Would a slide recreate the same pattern?</strong><p>A <strong>period</strong> is a positive shift that makes the <em>whole infinite pattern</em> look identical. Compare the top row with the row shifted left by the chosen number of positions. Orange/red outlines mark <strong>mismatched</strong> pairs. First use the repeating LSLS… row with shift 2. Then switch to Fibonacci with the same shift and observe the difference.</p>';
      text(28,39,'ORIGINAL ROW',{'font-size':17,'font-weight':800});
      const x0=28,slot=(W-56)/count;
      function compareRow(word,y){for(let i=0;i<count;i++){
        const c=word[i],different=head[i]!==shifted[i];
        el('rect',{x:x0+i*slot+.5,y,width:slot-1,height:38,fill:c==='L'?'#5ba99a':'#e7bb67',stroke:different?'#c44d35':'#fff','stroke-width':different?2.3:.8});
        if(slot>12)text(x0+(i+.5)*slot,y+25,c,{'text-anchor':'middle','font-weight':800,'font-size':mobile?11:14,fill:'#163e37'});
      }}
      compareRow(head,57);
      text(28,149,`AFTER SHIFT OF ${shift} POSITION${shift===1?'':'S'}`,{'font-size':mobile?15:17,'font-weight':800});
      compareRow(shifted,168);
      text(28,257,mismatches===0?'✓ All shown positions match.':'✕ Orange outlines mark differences.',{'font-weight':800,'font-size':mobile?15:17,fill:mismatches?'#a0442c':'#17654b'});
      text(28,288,`This checks ${count} positions — not the entire infinite pattern.`,{'font-size':mobile?12.5:14});
      metric('Candidate slide',`${shift} positions`);
      metric('Mismatched symbols',`${mismatches} of ${count}`);
      metric('This sample',mismatches?'Does not match':'Matches');
      action('Try repeating row (shift 2)',()=>{pattern=0;shift=2;selector.value='0';slider.value='2';out.textContent='2';draw()},'lab-primary',pattern===0&&shift===2);
      action('Compare Fibonacci (shift 2)',()=>{pattern=1;shift=2;selector.value='1';slider.value='2';out.textContent='2';draw()},'',pattern===1&&shift===2);
      if(pattern===0&&mismatches===0){
        say(`YES! The repeating pattern LSLSLS… agrees at every checked position after a slide of ${shift}. Since we KNOW the entire infinite pattern is repetitions of LS, every even-numbered shift is truly a period. Sliding by one position would swap L and S, so it fails.`);
      }else if(pattern===0){
        say(`NO. An odd-numbered slide swaps L with S in the alternating LSLS… pattern. ${mismatches} of ${count} visible positions differ, so this shift is not a period. Change the shift to 2 to find a working slide.`);
      }else{
        say(`For the Fibonacci pattern, this slide produces ${mismatches} mismatches among ${count} tested positions. That rules out THIS shift for the infinite word because one mismatch suffices. But testing only a few shifts cannot prove that NO shift ever works. The mathematical proof uses the irrational limiting ratio L/S ≈ 1.618034, which is impossible for an endlessly repeated finite block.`);
      }
      svg.setAttribute('aria-label',`${pattern===0?'Alternating periodic':'Fibonacci'} pattern; comparing ${count} visible symbols with a shift of ${shift}. ${mismatches} mismatch.`);
    }
  }
  function setupPenroseStepD(){
    const panel=document.getElementById('penrose-stepd');if(!panel)return;
    const s=id=>document.getElementById(id);
    const back=s('stepd-back'),next=s('stepd-next'),trianglesButton=s('stepd-triangles'),rhombiButton=s('stepd-rhombi');
    let leftRound=2,mode='triangles';
    const NS='http://www.w3.org/2000/svg';
    function svgElement(tag,attrs,root){
      const e=document.createElementNS(NS,tag);
      Object.entries(attrs).forEach(([k,v])=>e.setAttribute(k,String(v)));
      root.appendChild(e);return e;
    }
    function addPolygon(root,points,fill,stroke,width=1){
      const mapped=points.map(([x,y])=>`${(120+101*x).toFixed(2)},${(120+101*y).toFixed(2)}`).join(' ');
      return svgElement('polygon',{points:mapped,fill,stroke,'stroke-width':width,'stroke-linejoin':'round'},root);
    }
    function makePicture(id,round,countId,labelId){
      const root=s(id),data=penroseGeometry(round);
      root.replaceChildren();
      svgElement('rect',{x:0,y:0,width:240,height:240,fill:'#fcfefa',rx:10},root);
      if(mode==='triangles'){
        data.triangles.forEach(t=>addPolygon(root,t.v,t.type==='thin'?'#f3ca80':'#72b8ad','#ffffff',round>=5?.45:.85));
        s(countId).textContent=`${data.triangles.length} small triangles`;
      }else{
        data.partial.forEach(t=>addPolygon(root,t.v,'#dce4df','#93a9a1',.6));
        data.rhombi.forEach(t=>addPolygon(root,t.points,t.type==='thick'?'#5aa99a':'#efc477','#24594f',round>=5?.46:.8));
        s(countId).textContent=`${data.counts.thick} thick + ${data.counts.thin} thin complete rhombi`;
      }
      // Outline the ORIGINAL decagonal starting region for both stages (the same boundary).
      const boundary=Array.from({length:10},(_,k)=>{const a=(2*k+1)*Math.PI/10;return [Math.cos(a),Math.sin(a)];});
      addPolygon(root,boundary,'none','#aa6b35',1.4);
      svgElement('circle',{cx:120,cy:120,r:2.2,fill:'#173d35'},root);
      s(labelId).textContent=`Round ${round}`;
      root.setAttribute('aria-label',`Round ${round} of the Penrose construction, ${mode==='triangles'?data.triangles.length+' golden triangles':data.counts.thick+' thick rhombi and '+data.counts.thin+' thin rhombi'}, within the same decagonal boundary.`);
    }
    function update(){
      makePicture('stepd-svg-left',leftRound,'stepd-count-left','stepd-label-left');
      makePicture('stepd-svg-right',leftRound+1,'stepd-count-right','stepd-label-right');
      back.disabled=leftRound<=1;next.disabled=leftRound>=5;
      trianglesButton.setAttribute('aria-pressed',String(mode==='triangles'));
      rhombiButton.setAttribute('aria-pressed',String(mode==='rhombi'));
      s('stepd-explanation').textContent=mode==='triangles'
        ? `Round ${leftRound+1} is made by substituting every thin triangle with 2 pieces and every thick triangle with 3 pieces from round ${leftRound}. Nothing slides to a new location; the SAME region receives a finer subdivision.`
        : `After each round, matching triangular halves can be paired into green thick rhombi and gold thin rhombi. The light gray shapes at the edge are unpaired halves of this finite patch. Switch to Show triangles to see the actual subdivision rule.`;
    }
    back.onclick=()=>{leftRound=Math.max(1,leftRound-1);update()};
    next.onclick=()=>{leftRound=Math.min(5,leftRound+1);update()};
    trianglesButton.onclick=()=>{mode='triangles';update()};
    rhombiButton.onclick=()=>{mode='rhombi';update()};
    update();
  }
  draw();
  setupPenroseStepD();
}


function dominoLab(){
  const controls=$('controls'),guide=$('labintro'),stats=$('labstats');
  guide.hidden=false;stats.hidden=false;
  let removedSet=new Set([0,63]);
  let dominoes=[];
  let selected=-1;
  const presets=document.createElement('div');presets.className='lab-actions';controls.append(presets);
  function action(label,fn,cls='',disabled=false){const b=document.createElement('button');b.type='button';b.textContent=label;b.className=cls;b.disabled=disabled;b.onclick=fn;presets.append(b);return b}
  function metric(label,value){const item=document.createElement('div');item.className='lab-metric';const a=document.createElement('span');a.className='lab-metric-label';a.textContent=label;const b=document.createElement('strong');b.textContent=value;item.append(a,b);stats.append(item)}
  function colorOf(i){const x=i%8,y=Math.floor(i/8);return (x+y)%2}
  function isFree(i){return !removedSet.has(i) && dominoes.every(d=>d.a!==i && d.b!==i)}
  function dominoAt(i){return dominoes.findIndex(d=>d.a===i || d.b===i)}
  function adjacent(a,b){const ax=a%8,ay=Math.floor(a/8),bx=b%8,by=Math.floor(b/8);return Math.abs(ax-bx)+Math.abs(ay-by)===1}
  function setBoard(which){
    selected=-1;dominoes=[];
    if(which==='mutilated')removedSet=new Set([0,63]);
    if(which==='balanced')removedSet=new Set([0,7]);
    if(which==='full')removedSet=new Set();
    draw();
  }
  function handle(i){
    if(removedSet.has(i))return;
    const existing=dominoAt(i);
    if(existing>=0){dominoes.splice(existing,1);selected=-1;draw();return;}
    if(selected===-1){selected=i;draw();return;}
    if(selected===i){selected=-1;draw();return;}
    if(isFree(selected) && isFree(i) && adjacent(selected,i)){
      dominoes.push({a:selected,b:i});selected=-1;draw();return;
    }
    selected=i;draw();
  }
  function draw(){
    clear();stats.replaceChildren();
    const mobile=window.innerWidth<600,W=mobile?460:720,H=340,s=mobile?34:37,b=8*s,x0=(W-b)/2,y0=22;
    svg.setAttribute('viewBox',`0 0 ${W} ${H}`);
    guide.innerHTML='<strong>Activity — Place dominoes and track the invariant</strong><p>Choose a board, then <strong>click one uncovered square and one edge-adjacent uncovered square</strong> to place a domino. Click any placed domino square to remove that domino. Every domino covers <strong>one light</strong> and <strong>one dark</strong> square, so the difference between the two color counts never changes.</p>';
    const light='#f7f1db',dark='#28564e',removed='#d98c7d';
    let available=[0,0],covered=[0,0];
    for(let i=0;i<64;i++)if(!removedSet.has(i))available[colorOf(i)]++;
    dominoes.forEach(d=>{covered[colorOf(d.a)]++;covered[colorOf(d.b)]++;});
    const uncovered=[available[0]-covered[0],available[1]-covered[1]];
    const diff=uncovered[0]-uncovered[1], totalUncovered=uncovered[0]+uncovered[1];
    for(let i=0;i<64;i++){
      const col=i%8,row=Math.floor(i/8),x=x0+col*s,y=y0+row*s,c=colorOf(i),fill=removedSet.has(i)?removed:(c?dark:light);
      const free=isFree(i), canPair=selected!==-1 && selected!==i && isFree(selected) && free && adjacent(selected,i);
      const stroke=selected===i?'#c16127':canPair?'#1f7a60':'#b6c4bb';
      const sw=selected===i?3:canPair?2.6:1.2;
      const rect=el('rect',{x,y,width:s,height:s,fill,stroke,'stroke-width':sw,rx:2,role:'button',tabindex:0,'aria-label':`Row ${row+1} column ${col+1}${removedSet.has(i)?', removed square':''}${!removedSet.has(i)&&dominoAt(i)>=0?', occupied by a domino':''}${selected===i?', selected':''}`});
      rect.onclick=()=>handle(i);
      rect.onkeydown=ev=>{if(ev.key==='Enter'||ev.key===' '){ev.preventDefault();handle(i)}};
      if(removedSet.has(i)){
        el('line',{x1:x+6,y1:y+6,x2:x+s-6,y2:y+s-6,stroke:'#8b2d26','stroke-width':2.2});
        el('line',{x1:x+s-6,y1:y+6,x2:x+6,y2:y+s-6,stroke:'#8b2d26','stroke-width':2.2});
      } else if(canPair){
        el('circle',{cx:x+s/2,cy:y+s/2,r:mobile?3.2:4,fill:'#1f7a60',opacity:.9,'pointer-events':'none'});
      }
    }
    dominoes.forEach((d,k)=>{
      const cells=[d.a,d.b].sort((m,n)=>m-n),a=cells[0],b2=cells[1],ax=a%8,ay=Math.floor(a/8),bx=b2%8,by=Math.floor(b2/8);
      const left=Math.min(ax,bx),top=Math.min(ay,by),horizontal=ay===by;
      el('rect',{
        x:x0+left*s+4,y:y0+top*s+4,width:horizontal?2*s-8:s-8,height:horizontal?s-8:2*s-8,
        rx:9,fill:'#efc477',opacity:.72,stroke:'#9d6a22','stroke-width':2.2,'pointer-events':'none'
      });
      const cx=x0+((ax+bx)/2+.5)*s,cy=y0+((ay+by)/2+.5)*s;
      const lab=el('text',{x:cx,y:cy+5,'text-anchor':'middle','font-size':mobile?13:15,'font-weight':800,fill:'#734611','pointer-events':'none'});lab.textContent=String(k+1);
    });
    metric('Light squares available',String(available[0]));
    metric('Dark squares available',String(available[1]));
    metric('Dominoes placed',String(dominoes.length));
    metric('Uncovered squares',String(totalUncovered));
    metric('Uncovered balance',`${uncovered[0]} light · ${uncovered[1]} dark`);
    metric('Difference (invariant)',`${Math.abs(diff)} square${Math.abs(diff)===1?'':'s'}`);
    const presetType = removedSet.size===2 && removedSet.has(0) && removedSet.has(63) ? 'mutilated' : (removedSet.size===2 && removedSet.has(0) && removedSet.has(7) ? 'balanced' : 'other');
    if(selected===-1){
      if(diff!==0){
        say(`This board has ${available[0]} light and ${available[1]} dark available squares. After ${dominoes.length} domino${dominoes.length===1?'':'es'}, the uncovered counts are ${uncovered[0]} and ${uncovered[1]}. Because every domino removes one of each color, the difference of ${Math.abs(diff)} can never change. ${presetType==='mutilated'?'So the mutilated chessboard can never be fully covered.':'A full tiling is impossible whenever the two color counts are unequal.'}`);
      }else if(totalUncovered===0){
        say(`Covered! You placed ${dominoes.length} dominoes and no squares remain uncovered. Equal color counts were necessary here, and your placement succeeded on this finite board.`);
      }else{
        say(`The uncovered counts are balanced: ${uncovered[0]} light and ${uncovered[1]} dark. That means the color test does not rule out a tiling. It does NOT prove a tiling exists, but at least full coverage is still possible in principle.`);
      }
    }else{
      const selColor=colorOf(selected)?'dark':'light';
      say(`Selected a ${selColor} square. Now click a free neighboring square that shares an edge. Any legal domino will cover one light and one dark square, so it changes both uncovered counts by exactly 1.`);
    }
    svg.setAttribute('aria-label',`Chessboard with ${removedSet.size} removed squares and ${dominoes.length} dominoes placed. Uncovered counts: ${uncovered[0]} light and ${uncovered[1]} dark.`);
  }
  action('Use mutilated board',()=>setBoard('mutilated'),'lab-primary');
  action('Use balanced example',()=>setBoard('balanced'));
  action('Use full board',()=>setBoard('full'));
  action('Clear dominoes',()=>{dominoes=[];selected=-1;draw()});
  draw();
}


// Module 8: guided Voronoi lessons. Keep the original cells() model for Module 9.
function biologyLab(){
  const controls=$('controls'),guide=$('labintro'),stats=$('labstats');
  guide.hidden=false;stats.hidden=false;
  const tabs=document.createElement('div');tabs.className='lab-tabs';controls.append(tabs);
  const tab1=document.createElement('button'),tab2=document.createElement('button');
  [tab1,tab2].forEach(b=>{b.type='button';b.className='lab-tab';tabs.append(b)});
  tab1.textContent='1 · Find the nearest seed';
  tab2.textContent='2 · Build a cell mosaic';
  const settings=document.createElement('div');settings.className='bio-settings';controls.append(settings);
  const actions=document.createElement('div');actions.className='lab-actions';controls.append(actions);
  const chart=document.createElement('div');chart.className='bio-side-chart';stats.after(chart);
  let mode=0,disorder=0,seed=42,probe=[.47,.54],chosen=-1,showSeeds=true;
  function control(label,value,min,max,step,onInput){
    const container=document.createElement('label');container.className='lab-side-control';
    const title=document.createElement('span');title.textContent=label;
    const slider=document.createElement('input');Object.assign(slider,{type:'range',min,max,step,value});
    slider.setAttribute('aria-label',label);
    const out=document.createElement('output');out.textContent=Number(value).toFixed(2).replace(/\.?0+$/,'');
    slider.oninput=()=>{out.textContent=Number(slider.value).toFixed(2).replace(/\.?0+$/,'');onInput(Number(slider.value))};
    container.append(title,slider,out);settings.append(container);return slider;
  }
  function button(label,fn,primary=false){const b=document.createElement('button');b.type='button';b.textContent=label;if(primary)b.className='lab-primary';b.onclick=fn;actions.append(b);return b}
  function metric(label,value){const item=document.createElement('div');item.className='lab-metric';const a=document.createElement('span');a.className='lab-metric-label';a.textContent=label;const b=document.createElement('strong');b.textContent=value;item.append(a,b);stats.append(item)}
  function text(x,y,label,size=15,more={}){const t=el('text',{x,y,'font-size':size,fill:'#193b39',...more});t.textContent=label;return t}
  function dist(a,b){return Math.hypot(a[0]-b[0],a[1]-b[1])}
  function clip(p,seeds,w,h){
    let region=[[0,0],[w,0],[w,h],[0,h]];
    for(const q of seeds){if(p===q)continue;
      const dx=q[0]-p[0],dy=q[1]-p[1],c=(q[0]*q[0]+q[1]*q[1]-p[0]*p[0]-p[1]*p[1])/2;
      const next=[];
      for(let k=0;k<region.length;k++){
        const a=region[k],b=region[(k+1)%region.length],fa=a[0]*dx+a[1]*dy-c,fb=b[0]*dx+b[1]*dy-c;
        if(fa<=0)next.push(a);
        if((fa<=0)!==(fb<=0)){
          const t=fa/(fa-fb);next.push([a[0]+t*(b[0]-a[0]),a[1]+t*(b[1]-a[1])]);
        }
      }
      region=next;
      if(!region.length)break;
    }
    // Degenerate almost-identical consecutive vertices can appear near clipping boundaries.
    return region.filter((v,i,vs)=>dist(v,vs[(i+vs.length-1)%vs.length])>1e-5);
  }
  function geo(){const mobile=window.innerWidth<=550;return {w:mobile?480:720,h:mobile?350:350,mobile}}
  function renderNearest(){
    const {w,h,mobile}=geo();svg.setAttribute('viewBox',`0 0 ${w} ${h}`);
    const pts=[[.18*w,.28*h],[.80*w,.29*h],[.49*w,.81*h]];
    const colors3=['#80c9b7','#9bb5e2','#f3ce86'];
    const names=['A','B','C'];
    const p=[probe[0]*w,probe[1]*h];
    const distances=pts.map(q=>dist(p,q)),closest=distances.indexOf(Math.min(...distances));
    for(let i=0;i<3;i++){
      const reg=clip(pts[i],pts,w,h);
      poly(reg,colors3[i],{opacity:i===closest?.68:.42,stroke:'#47796d','stroke-width':2});
    }
    pts.forEach((q,i)=>{
      el('line',{x1:p[0],y1:p[1],x2:q[0],y2:q[1],stroke:i===closest?'#b55824':'#73938a','stroke-width':i===closest?3:1.8,'stroke-dasharray':i===closest?'':'5 5'});
      el('circle',{cx:q[0],cy:q[1],r:mobile?7:8,fill:'#173c35',stroke:'#ffffff','stroke-width':2});
      text(q[0]+13,q[1]-12,names[i],mobile?17:20,{'font-weight':800});
    });
    el('circle',{cx:p[0],cy:p[1],r:mobile?9:10,fill:'#bb6129',stroke:'white','stroke-width':3});
    text(p[0]+12,p[1]-11,'P',18,{'font-weight':800,fill:'#994617'});
    stats.replaceChildren();chart.replaceChildren();
    metric('Closest seed',names[closest]);
    metric('Distance to A',`${distances[0].toFixed(1)} units`);
    metric('Distance to B',`${distances[1].toFixed(1)} units`);
    metric('Distance to C',`${distances[2].toFixed(1)} units`);
    const list=distances.map((d,i)=>`${names[i]}: ${d.toFixed(1)}`).join(' · ');
    say(`Point P is closest to seed ${names[closest]}. Distances are ${list}. The bold orange line joins P to its nearest seed; the faint dashed lines show the alternatives. Click somewhere else to see which region P belongs to. At a boundary, two or more seeds can tie for the shortest distance.`);
    svg.setAttribute('aria-label',`Three Voronoi regions for seeds A, B, C. Test point P is nearest to ${names[closest]}. Click diagram to move P.`);
    svg.onclick=ev=>{if(mode!==0)return;const ct=svg.getScreenCTM();if(!ct)return;const sp=svg.createSVGPoint();sp.x=ev.clientX;sp.y=ev.clientY;const at=sp.matrixTransform(ct.inverse());probe=[Math.max(.015,Math.min(.985,at.x/w)),Math.max(.015,Math.min(.985,at.y/h))];draw()};
  }
  function renderMosaic(){
    const {w,h,mobile}=geo();svg.setAttribute('viewBox',`0 0 ${w} ${h}`);
    const spacing=mobile?40:48,dy=spacing*Math.sqrt(3)/2;
    const random=rng(seed),seeds=[];
    const rows=Math.ceil(h/dy)+4,cols=Math.ceil(w/spacing)+4;
    for(let j=-2;j<=rows;j++)for(let i=-2;i<=cols;i++){
      const x=i*spacing+(j%2)*spacing/2+(random()-.5)*disorder*spacing;
      const y=j*dy+(random()-.5)*disorder*spacing;
      seeds.push([x,y]);
    }
    const regions=[],distribution={};let clippedCount=0;
    seeds.forEach((p,source)=>{
      const polygon=clip(p,seeds,w,h);if(polygon.length<3)return;
      const interior=polygon.every(([x,y])=>x>1e-4 && x<w-1e-4 && y>1e-4 && y<h-1e-4);
      let number=-1;if(interior){number=regions.length;regions.push({p,polygon,sides:polygon.length,source});distribution[polygon.length]=(distribution[polygon.length]||0)+1}else clippedCount++;
      const selected=number===chosen;
      const fill=interior?(polygon.length===5?'#e78d72':polygon.length===6?'#76beaa':polygon.length===7?'#8fa4e8':'#e9c779'):'#dce3df';
      const elem=poly(polygon,fill,{stroke:selected?'#ad5329':'#5d8077','stroke-width':selected?3:1.4,opacity:selected?1:.92});
      elem.style.cursor='pointer';elem.setAttribute('role','button');elem.setAttribute('tabindex','0');
      elem.setAttribute('aria-label',interior?`Inspect interior cell with ${polygon.length} sides`:'Boundary region (excluded from statistics)');
      const callback=()=>{chosen=interior?number:-1;draw()};
      elem.onclick=ev=>{ev.stopPropagation();callback()};
      elem.onkeydown=ev=>{if(ev.key==='Enter'||ev.key===' '){ev.preventDefault();callback()}};
    });
    // Draw seeds after regions; keep the polygons clickable.
    if(showSeeds)seeds.forEach(p=>{if(p[0]>0&&p[0]<w&&p[1]>0&&p[1]<h)el('circle',{cx:p[0],cy:p[1],r:mobile?2.2:2.6,fill:'#173b39','pointer-events':'none'})});
    const n=regions.length,six=distribution[6]||0;
    const mean=n?regions.reduce((a,r)=>a+r.sides,0)/n:0;
    if(chosen>=n)chosen=-1;
    // Label the selected cell at the center of its actual polygon, not above its seed.
    // The label does not intercept clicks; very narrow cells get a smaller count-only label.
    if(chosen>=0){const target=regions[chosen];if(target){
      const vertices=target.polygon;
      const center=vertices.reduce((sum,[x,y])=>[sum[0]+x,sum[1]+y],[0,0]).map(v=>v/vertices.length);
      const [cx,cy]=center;
      const width=Math.max(...vertices.map(v=>v[0]))-Math.min(...vertices.map(v=>v[0]));
      const height=Math.max(...vertices.map(v=>v[1]))-Math.min(...vertices.map(v=>v[1]));
      const compact=Math.min(width,height)<36;
      const badgeWidth=compact?22:43,badgeHeight=compact?21:22;
      el('rect',{x:cx-badgeWidth/2,y:cy-badgeHeight/2,width:badgeWidth,height:badgeHeight,rx:badgeHeight/2,
        fill:'#fffdf7',stroke:'#9b4a31','stroke-width':1.6,opacity:.96,'pointer-events':'none'});
      text(cx,cy+(compact?3.5:4),compact?String(target.sides):`${target.sides} sides`,compact?12:10.8,
        {'text-anchor':'middle','font-weight':800,fill:'#71351e','pointer-events':'none'});
    }}
    stats.replaceChildren();chart.replaceChildren();
    metric('Interior regions',`${n}`);
    metric('Six-sided regions',`${six}`);
    metric('Six-sided fraction',n?`${(six/n*100).toFixed(1)}%`:'—');
    metric('Average side count',n?mean.toFixed(2):'—');
    metric('Seed disorder',disorder.toFixed(2));
    metric('Random seed',`${seed}`);
    const header=document.createElement('h3');header.textContent='How many sides do the interior regions have?';chart.append(header);
    const bars=document.createElement('div');bars.className='bio-bars';chart.append(bars);
    const keys=[...new Set([3,4,5,6,7,8,9,...Object.keys(distribution).map(Number)])].sort((a,b)=>a-b);
    const max=Math.max(1,...Object.values(distribution));
    for(const k of keys){const row=document.createElement('div');row.className='bio-bar-row';
      const label=document.createElement('span');label.textContent=`${k} sides`;
      const track=document.createElement('div');track.className='bio-bar-track';
      const tone=(k===5?' five':k===6?' six':k===7?' seven':'');const bar=document.createElement('div');bar.className='bio-bar-fill'+tone;bar.style.width=`${100*(distribution[k]||0)/max}%`;track.append(bar);
      const count=document.createElement('strong');count.textContent=String(distribution[k]||0);row.append(label,track,count);bars.append(row)}
    if(chosen>=0&&regions[chosen]){
      const target=regions[chosen];const tone=target.sides===5?'coral':target.sides===6?'green':target.sides===7?'blue':'gold';
      say(`Selected an INTERIOR region with ${target.sides} sides (shown by the small label inside the cell). This ${tone} region ${target.sides===6?'contributes to the six-sided count N₆.':'does not contribute to N₆.'} Across ${n} interior regions, ${six} have six sides (f₆ = ${six}/${n} = ${(100*six/n).toFixed(1)}%).`);
    }else{
      say(`Coral = five-sided interior regions; green = six-sided interior regions; blue = seven-sided interior regions; gold = other interior regions; gray = boundary-clipped regions (excluded). At disorder ${disorder.toFixed(2)}, ${six} of ${n} interior regions have six sides, so f₆ = ${n?`${six}/${n} = ${(100*six/n).toFixed(1)}%`:'not defined'}. Click a region to see its side count labeled inside the cell. Changing the random seed gives a different realization.`);
    }
    svg.setAttribute('aria-label',`Voronoi cell mosaic with ${n} interior regions, ${six} six-sided, and ${clippedCount} clipped boundary regions. Click a cell to inspect its side count.`);
    svg.onclick=null;
  }
  function draw(){
    clear();settings.replaceChildren();actions.replaceChildren();
    tabs.querySelectorAll('button').forEach((b,i)=>{b.classList.toggle('selected',mode===i);b.setAttribute('aria-pressed',String(mode===i))});
    if(mode===0){
      guide.innerHTML='<strong>Activity 1 — What does “nearest seed” mean?</strong><p>Each letter is a seed point. The colored background is split into three Voronoi regions. <strong>Click anywhere</strong> to move the orange test point <strong>P</strong>. The nearest seed is the one with the shortest straight-line distance to P. A boundary is where two or more nearest seeds tie in distance.</p>';
      button('Move P close to A',()=>{probe=[.23,.25];draw()},true);
      button('Move P close to B',()=>{probe=[.77,.27];draw()});
      button('Move P close to C',()=>{probe=[.48,.80];draw()});
      button('Reset test point',()=>{probe=[.47,.54];draw()});
      renderNearest();
    }else{
      guide.innerHTML='<strong>Activity 2 — Why do some regions have six sides?</strong><p>Begin with <strong>disorder = 0</strong>: the seeds form a regular triangular lattice and interior regions are hexagons. Increase disorder to move each seed randomly by up to <strong>(half the seed spacing) × disorder</strong> units horizontally and vertically (the exact perturbation varies from seed to seed). <strong>Coral</strong> regions have 5 sides, <strong>green</strong> regions have 6 sides, <strong>blue</strong> regions have 7 sides, <strong>gold</strong> regions have another number, and <strong>gray</strong> regions are clipped by the border. <strong>Click a region</strong> to see a small side-count label inside it, then read the chart below.</p>';
      control('Seed disorder',disorder,0,1.5,.05,value=>{disorder=value;chosen=-1;draw()});
      button('Perfect triangular lattice',()=>{disorder=0;chosen=-1;draw()},true);
      button('Irregular example',()=>{disorder=.65;chosen=-1;draw()});
      button('New random arrangement',()=>{seed+=1;chosen=-1;draw()});
      button(showSeeds?'Hide seed dots':'Show seed dots',()=>{showSeeds=!showSeeds;draw()});
      renderMosaic();
    }
  }
  tab1.onclick=()=>{mode=0;draw()};tab2.onclick=()=>{mode=1;chosen=-1;draw()};
  draw();
}



function researchLab(){
  const controls=$('controls'),guide=$('labintro'),stats=$('labstats');
  guide.hidden=false;stats.hidden=false;
  const levels=[0,0.3,0.6,0.9,1.2,1.5],replicates=10;
  let mode=0,disorder=.6,seed=42,prediction='decrease',results=null,selectedLevel=0;
  const resultPanel=document.createElement('div');resultPanel.className='research-result-panel';
  stats.after(resultPanel);
  const tabs=document.createElement('div');tabs.className='lab-tabs';controls.append(tabs);
  const settings=document.createElement('div');settings.className='research-controls';controls.append(settings);
  const tabButtons=[];
  for(const [i,label] of ['1 · Inspect one trial','2 · Run the experiment'].entries()){
    const b=document.createElement('button');b.type='button';b.className='lab-tab';b.textContent=label;
    b.onclick=()=>{mode=i;renderControls();draw()};tabs.append(b);tabButtons.push(b);
  }
  const fmt=n=>Number(n.toFixed(3)).toString();
  function addMetric(label,value){const item=document.createElement('div');item.className='lab-metric';const small=document.createElement('span');small.className='lab-metric-label';small.textContent=label;const strong=document.createElement('strong');strong.textContent=value;item.append(small,strong);stats.append(item)}
  function action(label,fn,css=''){const b=document.createElement('button');b.type='button';b.textContent=label;b.className=css;b.onclick=fn;settings.append(b);return b;}
  function slider(label,min,max,value,step,fn){
    const l=document.createElement('label');l.className='research-slider';
    const text=document.createElement('span');text.textContent=label;
    const input=document.createElement('input');input.type='range';input.min=min;input.max=max;input.step=step;input.value=value;input.setAttribute('aria-label',label);
    const output=document.createElement('output');output.textContent=Number(value).toFixed(2).replace(/0+$/,'').replace(/\.$/,'');
    input.oninput=()=>{output.textContent=Number(input.value).toFixed(2).replace(/0+$/,'').replace(/\.$/,'');fn(Number(input.value))};
    l.append(text,input,output);settings.append(l);return input;
  }
  function download(content,name,mime){
    const url=URL.createObjectURL(new Blob([content],{type:mime}));
    const a=document.createElement('a');a.href=url;a.download=name;document.body.append(a);a.click();a.remove();
    window.setTimeout(()=>URL.revokeObjectURL(url),1000);
  }
  function createReport(){
    const meanTable=results?results.map(r=>`| ${r.d.toFixed(1)} | ${r.rep.length} | ${(100*r.mean).toFixed(1)}% | ${(100*r.sd).toFixed(1)}% | ${r.meanInterior.toFixed(1)} |`).join('\n'):'| (Run the experiment and insert your results here) | | | | |';
    const csvInfo=results?'The accompanying CSV contains 60 trial-level measurements.':'Run Activity 2 first to produce trial-level measurements.';
    return `# Undergraduate Research Report — Voronoi Seed Disorder\n\n## Title\nHow Seed Position Disorder Affects Six-Sided Cells in a Simulated Voronoi Mosaic\n\n## Abstract\n[Write 100–200 words summarizing the question, model, results, and limitations after completing the study.]\n\n## 1. Introduction\nWhat is a Voronoi tessellation? Why do six-sided cell-like regions matter geometrically? Explain why this simulation is a simplified model, not tissue data.\n\n**Research question:** Does increasing positional disorder decrease the fraction of six-sided interior Voronoi cells?\n\n**Prediction selected:** ${prediction==='decrease'?'Mean fraction decreases':prediction==='increase'?'Mean fraction increases':'No clear direction predicted'}.\n\n## 2. Methods\n- Model: a fixed triangular seed lattice with seed centers approximately 50 drawing units apart horizontally and 43.301 vertically.\n- Independent variable: disorder d in {0, 0.3, 0.6, 0.9, 1.2, 1.5}.\n- Perturbation: each seed coordinate independently receives a uniform displacement between -25d and +25d drawing units.\n- Replicates: 10 deterministic pseudorandom seeds per disorder; 60 trials total.\n- Seed formula: seed = 1000 + 100 × levelIndex + replicateIndex, with indices beginning at 0.\n- Analysis window: 720 × 340 drawing units. Regions clipped by the edge are excluded.\n- Outcome per trial: f6 = N6 / Ninterior, where N6 counts six-sided interior polygons.\n- Summaries: arithmetic mean of trial-level fractions and sample SD using denominator n−1. Baseline d=0 is deterministic, so its trials repeat the same configuration.\n- Limitations: finite rectangular window, pseudorandom sample design, nearest-seed-only geometry, no forces or biological dynamics.\n\n## 3. Results\n\n| Disorder d | Trials | Mean f6 | Sample SD | Mean number interior |\n|---|---:|---:|---:|---:|\n${meanTable}\n\n${csvInfo}\n\n**Figure 1:** Insert a screenshot of the mean fraction vs disorder graph (error bars = sample SD, not confidence intervals).\n\n## 4. Discussion\n- Describe the direction and shape of the trend, including any non-monotonic levels.\n- Compare your hypothesis with the descriptive results; avoid saying a statistical hypothesis has been proved.\n- Explain the role of finite size, clipping, pseudorandom seeds, and assumptions about epithelial shape.\n- Explain how real membrane-segmentation data could be used for biological validation.\n\n## 5. Conclusion\n[Summarize precisely what the simulation supports; do not generalize automatically to living cells.]\n\n## References\n- Voronoi cell morphology study (2016): https://pmc.ncbi.nlm.nih.gov/articles/PMC5122581/\n- Simulation uncertainty and sampling (2018): https://pmc.ncbi.nlm.nih.gov/articles/PMC6286151/\n`;
  }
  function exportCSV(){if(!results){say('Run the 60-trial experiment first; then the raw CSV data will be available.');return}download(currentCSV,'voronoi-disorder-60-trials.csv','text/csv;charset=utf-8')}
  function renderControls(){
    settings.replaceChildren();
    tabButtons.forEach((b,i)=>{b.classList.toggle('selected',i===mode);b.setAttribute('aria-pressed',String(i===mode))});
    if(mode===0){
      slider('Disorder d',0,1.5,disorder,.05,v=>{disorder=v;draw()});
      const seedLabel=document.createElement('label');seedLabel.className='research-seed-label';
      const t=document.createElement('span');t.textContent='Sample seed';
      const inp=document.createElement('input');inp.type='number';inp.min='1';inp.max='999999';inp.step='1';inp.value=seed;inp.setAttribute('aria-label','Sample seed');
      inp.onchange=()=>{seed=Math.max(1,Math.min(999999,Math.trunc(Number(inp.value)||42)));inp.value=seed;draw()};
      seedLabel.append(t,inp);settings.append(seedLabel);
      const actions=document.createElement('div');actions.className='lab-actions';settings.append(actions);
      function sampleButton(label,fn){const b=document.createElement('button');b.type='button';b.textContent=label;b.onclick=fn;actions.append(b)}
      sampleButton('Perfect lattice (d=0)',()=>{disorder=0;renderControls();draw()});
      sampleButton('Irregular example (d=0.9)',()=>{disorder=.9;renderControls();draw()});
      sampleButton('Try another seed',()=>{seed++;renderControls();draw()});
    }else{
      const form=document.createElement('label');form.className='research-prediction';
      const p=document.createElement('span');p.textContent='Before running: what do you predict as disorder increases?';
      const choice=document.createElement('select');choice.setAttribute('aria-label','Prediction');
      [['decrease','Fewer six-sided cells'],['increase','More six-sided cells'],['unclear','No clear direction']].forEach(([v,label])=>choice.add(new Option(label,v)));
      choice.value=prediction;choice.onchange=()=>{prediction=choice.value;if(results)draw()};
      form.append(p,choice);settings.append(form);
      const actions=document.createElement('div');actions.className='lab-actions';settings.append(actions);
      const make=(label,fn,primary=false)=>{const b=document.createElement('button');b.type='button';b.textContent=label;if(primary)b.className='lab-primary';b.onclick=fn;actions.append(b)};
      make('Run 60 reproducible trials',runExperiment,true);
      make('Download raw CSV',exportCSV);
      make('Download paper outline (.md)',()=>download(createReport(),'voronoi-research-outline.md','text/markdown;charset=utf-8'));
    }
  }
  function runExperiment(){
    const rows=['disorder,seed,interior_cells,six_sided,fraction'];
    results=levels.map((d,k)=>{
      const rep=[];
      for(let j=0;j<replicates;j++){
        const s=1000+100*k+j;
        const r=cells(d,s,false);
        if(!r.n)throw new Error('A trial produced no interior Voronoi cells');
        const f=r.six/r.n;
        rep.push({seed:s,n:r.n,six:r.six,f});
        rows.push([d.toFixed(1),s,r.n,r.six,f.toFixed(8)].join(','));
      }
      const mean=rep.reduce((sum,r)=>sum+r.f,0)/rep.length;
      const sd=Math.sqrt(rep.reduce((sum,r)=>sum+(r.f-mean)**2,0)/(rep.length-1));
      const meanInterior=rep.reduce((sum,r)=>sum+r.n,0)/rep.length;
      return {d,rep,mean,sd,meanInterior};
    });
    selectedLevel=0;currentCSV=rows.join('\n')+'\n';
    draw();
  }
  function drawSample(){
    svg.setAttribute('viewBox','0 0 720 340');
    const r=cells(disorder,seed,true);
    const f=r.n?r.six/r.n:0;
    addMetric('Disorder d',disorder.toFixed(2));
    addMetric('Interior regions',String(r.n));
    addMetric('Six-sided regions',String(r.six));
    addMetric('Six-sided fraction f₆',`${r.six}/${r.n} = ${(100*f).toFixed(1)}%`);
    resultPanel.hidden=false;
    resultPanel.innerHTML=`<div class="research-help"><strong>Read one simulation:</strong> The green polygons have six sides; gold polygons have a different number; gray polygons touch the edge and are <em>not counted</em>. This image is one trial. A new seed changes the random positions even if disorder stays the same.</div>`;
    say(`At disorder d = ${fmt(disorder)} and sample seed ${seed}, ${r.six} of ${r.n} interior regions have six sides. The fraction is f₆ = ${r.six}/${r.n} = ${(100*f).toFixed(1)}%. This is one sample, not the average of repeated experiments.`);
  }
  function drawResults(){
    clear();svg.setAttribute('viewBox','0 0 720 340');
    if(!results){
      const t=el('text',{x:360,y:105,'text-anchor':'middle','font-size':23,'font-weight':800,fill:'#1e554a'});t.textContent='Your experiment starts here';
      const p=el('text',{x:360,y:153,'text-anchor':'middle','font-size':16,fill:'#49685f'});p.textContent='6 disorder levels × 10 trials = 60 measurements';
      const q=el('text',{x:360,y:195,'text-anchor':'middle','font-size':15,fill:'#49685f'});q.textContent='Choose your prediction, then run the simulations.';
      addMetric('Disorder levels','6');addMetric('Trials per level','10');addMetric('Total trials','60');
      resultPanel.hidden=true;
      say('Click “Run 60 reproducible trials.” For each disorder level we generate 10 seed arrangements, compute f₆ in every trial, and summarize the 10 fractions by their mean and sample standard deviation.');
      return;
    }
    const baseY=279,plotTop=52,scale=215,xStart=115,spacing=93;
    // chart background, lines, and y-axis labels
    [0,.25,.5,.75,1].forEach(v=>{
      const y=baseY-v*scale;
      el('line',{x1:78,y1:y,x2:692,y2:y,stroke:'#c5d6ca','stroke-width':1,'stroke-dasharray':v===0?'none':'3 4'});
      const label=el('text',{x:65,y:y+5,'text-anchor':'end','font-size':14,fill:'#31554c'});label.textContent=`${Math.round(v*100)}%`;
    });
    const heading=el('text',{x:81,y:30,'font-size':16,'font-weight':800,fill:'#193b39'});heading.textContent='Mean fraction of six-sided cells (± sample SD)';
    results.forEach((r,k)=>{
      const center=xStart+k*spacing,y=baseY-r.mean*scale,barWidth=56,chosen=k===selectedLevel;
      el('rect',{x:center-barWidth/2,y,width:barWidth,height:Math.max(0,baseY-y),rx:2,fill:chosen?'#177f71':'#74b8a6',stroke:chosen?'#164b43':'#529783','stroke-width':chosen?2:1});
      // Error bars show mean ± sample SD; clipped to the valid fraction range.
      const hi=Math.min(1,r.mean+r.sd),lo=Math.max(0,r.mean-r.sd);
      const highY=baseY-hi*scale,lowY=baseY-lo*scale;
      el('line',{x1:center,y1:highY,x2:center,y2:lowY,stroke:'#193b39','stroke-width':2.8});
      el('line',{x1:center-9,y1:highY,x2:center+9,y2:highY,stroke:'#193b39','stroke-width':2.8});
      el('line',{x1:center-9,y1:lowY,x2:center+9,y2:lowY,stroke:'#193b39','stroke-width':2.8});
      const top=el('text',{x:center,y:Math.max(46,highY-9),'font-size':14,'font-weight':chosen?800:600,'text-anchor':'middle',fill:'#154d43'});top.textContent=`${(r.mean*100).toFixed(0)}%`;
      const tick=el('text',{x:center,y:301,'font-size':16,'font-weight':chosen?800:600,'text-anchor':'middle',fill:'#193b39'});tick.textContent=r.d.toFixed(1);
      const box=el('rect',{x:center-spacing/2+6,y:45,width:spacing-11,height:252,fill:'#ffffff',opacity:0,role:'button',tabindex:0,'aria-label':`Inspect disorder ${r.d.toFixed(1)} results`});
      box.onclick=()=>{selectedLevel=k;draw()};box.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();selectedLevel=k;draw()}};
    });
    const ax=el('text',{x:384,y:330,'text-anchor':'middle','font-size':14,fill:'#35594f'});ax.textContent='Disorder d (unitless)';
    const first=results[0],last=results[results.length-1],delta=100*(last.mean-first.mean);
    const direction=delta<-.000001?'decreases':delta>.000001?'increases':'does not change at the two endpoints';
    const changes=results.slice(1).filter((r,i)=>r.mean<results[i].mean).length;
    const chosen=results[selectedLevel];
    addMetric('Trials completed','60');
    addMetric('Baseline mean (d=0)',`${(100*first.mean).toFixed(1)}%`);
    addMetric('Highest-disorder mean',`${(100*last.mean).toFixed(1)}%`);
    addMetric('Endpoint difference',`${delta>=0?'+':''}${delta.toFixed(1)} percentage points`);
    const explanation=`Each result is the mean of 10 trial fractions, not the fraction from one picture. From d = 0 to d = 1.5, mean f₆ ${direction} (a change of ${delta.toFixed(1)} percentage points). It falls between ${changes} of 5 neighboring disorder levels. A visual trend is descriptive, not a statistical proof.`;
    const pred=(prediction==='decrease'?'You predicted a decrease.':prediction==='increase'?'You predicted an increase.':'You predicted no clear direction.');
    say(`${pred} ${explanation} The error bars are the sample SD across pseudorandom trials, not confidence intervals and not evidence about real tissue.`);
    const tableRows=results.map((r,i)=>`<tr class="${i===selectedLevel?'selected':''}"><td><button class="research-row-select" data-level="${i}" aria-label="Inspect disorder ${r.d.toFixed(1)}">${r.d.toFixed(1)}</button></td><td>${r.rep.length}</td><td>${(100*r.mean).toFixed(1)}%</td><td>${(100*r.sd).toFixed(1)}%</td><td>${r.meanInterior.toFixed(1)}</td></tr>`).join('');
    const trialValues=chosen.rep.map(r=>`${(100*r.f).toFixed(1)}%`).join(' · ');
    resultPanel.hidden=false;
    resultPanel.innerHTML=`<h3>Results by disorder level</h3><p class="research-table-caption">Click a disorder value to inspect its 10 trials. All values are computed locally from the same documented pseudorandom seeds.</p><div class="research-table-scroll"><table class="research-table"><thead><tr><th>Disorder d</th><th>Trials</th><th>Mean f₆</th><th>Sample SD</th><th>Mean interior cells</th></tr></thead><tbody>${tableRows}</tbody></table></div><div class="research-inspect"><strong>At d = ${chosen.d.toFixed(1)}:</strong> the ten trial fractions are ${trialValues}. Their arithmetic mean is <strong>${(chosen.mean*100).toFixed(1)}%</strong>; their sample SD is <strong>${(chosen.sd*100).toFixed(1)} percentage points</strong>.</div><p class="research-chart-note">The black whiskers are <strong>mean ± sample SD</strong>. They indicate trial-to-trial variation, not uncertainty in the estimated mean. At d = 0, all 10 identical configurations have SD = 0. A percentage-point difference compares percentages directly: 70% − 50% = 20 percentage points.</p>`;
    resultPanel.querySelectorAll('.research-row-select').forEach(b=>b.onclick=()=>{selectedLevel=Number(b.dataset.level);draw()});
  }
  function draw(){
    tabButtons.forEach((b,i)=>{b.classList.toggle('selected',i===mode);b.setAttribute('aria-pressed',String(i===mode))});
    stats.replaceChildren();
    if(mode===0){
      guide.innerHTML='<strong>Activity 1 — See how one measurement is made.</strong><p>Change the <strong>disorder</strong> slider or sample seed. Green = six-sided region, gold = different number of sides, gray = boundary cell excluded from counting. Read the live formula <strong>f₆ = six-sided interior cells ÷ all interior cells</strong>. This is just <em>one trial</em>; it cannot establish a general trend.</p>';
      drawSample();
    }else{
      guide.innerHTML='<strong>Activity 2 — Put the scientific method into practice.</strong><p><strong>1.</strong> Choose your prediction before running the experiment. <strong>2.</strong> Run 6 disorder levels × 10 trials each (60 total). <strong>3.</strong> Read each bar as the mean of 10 fractions; the whisker is their sample SD. <strong>4.</strong> Inspect the table, export the 60 raw measurements, and download a paper outline. Running again gives the same values because the seeds are fixed.</p>';
      drawResults();
    }
  }
  renderControls();draw();
}

function researchWalkthrough(){
  $('lesson').insertAdjacentHTML('beforeend', `
  <section class="research-lesson" aria-label="Undergraduate research project explained step by step">
    <h2>A complete research project, one step at a time</h2>
    <p class="research-lead">We will use only geometry, fractions, averages, and standard deviation. The goal is to investigate a <strong>mathematical model</strong> that might be useful for thinking about cell arrangements—not to claim that a simulation proves what real cells do.</p>
    <div class="research-steps">
      <section class="research-step"><span class="research-step-num">STEP 1 · ASK</span><h3>What are we trying to find out?</h3><p>Start with seeds arranged in perfect triangular rows. Their interior Voronoi regions are hexagons. If we move the seeds away from those perfect positions, do we still get mostly six-sided regions?</p><p><strong>Question:</strong> How does seed disorder <em>d</em> affect the fraction of interior Voronoi cells that have six sides, <em>f₆</em>?</p></section>
      <section class="research-step"><span class="research-step-num">STEP 2 · PREDICT</span><h3>Write a hypothesis before seeing the data</h3><p>A reasonable hypothesis is: <strong>greater disorder will lead to a lower six-sided fraction</strong>. This is a prediction to test, not a fact to assume. A null hypothesis would be that no systematic difference is detectable in this setup.</p></section>
      <section class="research-step"><span class="research-step-num">STEP 3 · CONTROL</span><h3>Change just one variable</h3><p>Change <strong>d</strong>, the disorder level. Keep the original triangular seed spacing and simulation window fixed. At disorder <strong>d = 0</strong>, the seeds remain perfectly aligned. Here the horizontal and vertical shifts are drawn from <strong>uniform ranges from −25d to +25d drawing units</strong>, separately for each seed.</p><p>For example, when <strong>d = 0.6</strong>, each horizontal and vertical shift falls between <strong>−15 and +15</strong> drawing units.</p></section>
      <section class="research-step"><span class="research-step-num">STEP 4 · MEASURE</span><h3>Calculate a fraction for one trial</h3><p>Count how many Voronoi regions have exactly six sides. Count only regions that do <strong>not</strong> touch the window boundary, because a cut-off polygon may have a misleading side count. Then divide:</p><div class="research-math">f₆ = N₆ / N<sub>interior</sub></div><p>For instance, if 28 of 40 interior regions have six sides, <strong>f₆ = 28/40 = 0.70 = 70%</strong>. That is one trial, not an experimental average.</p></section>
      <section class="research-step"><span class="research-step-num">STEP 5 · REPEAT</span><h3>Do not rely on one attractive picture</h3><p>Run <strong>10 trials at each of six disorder levels</strong>: d = 0, 0.3, 0.6, 0.9, 1.2, 1.5. Each trial uses a recorded pseudorandom seed to produce an arrangement. In total, <strong>6 × 10 = 60 trials</strong>. At d = 0, all trials are identical because the random movements have zero amplitude.</p></section>
      <section class="research-step"><span class="research-step-num">STEP 6 · SUMMARIZE</span><h3>What does each bar mean?</h3><p><strong>What are the 10 fractions?</strong> For each disorder level, we generate <strong>10 separate Voronoi diagrams</strong> using different random seeds. For each diagram, we calculate the fraction of interior cells having exactly six sides: <em>f₆ = (six-sided interior cells) ÷ (all interior cells)</em>. This gives us <strong>10 fractions</strong>—one number from each simulated mosaic, <em>not</em> one fraction from each of 10 individual cells.</p><p>We calculate the <strong>average (mean)</strong> of those 10 fractions and their <strong>sample standard deviation (SD)</strong>. The mean tells us the average proportion of six-sided cells at that disorder level, while the SD tells us how much this proportion varies <strong>between the 10 simulations</strong>. The bar shows the mean, and the error bar extends <strong>one SD below and above the mean</strong>. An SD error bar is <strong>not a confidence interval</strong>.</p><div class="research-math">Mean = (f₁ + ··· + f₁₀) / 10</div><div class="research-math">SD = √[ Σ(fᵢ − Mean)² / 9 ]</div></section>
      <section class="research-step"><span class="research-step-num">STEP 7 · INTERPRET</span><h3>What conclusion would be justified?</h3><p>If the average f₆ decreases as d increases, you can conclude that <strong>greater disorder is associated with fewer six-sided regions in this simulation</strong>. You cannot conclude that the same relationship must hold for living tissue. Also check the spread between trials and whether the trend is smooth or uneven.</p></section>
      <section class="research-step"><span class="research-step-num">STEP 8 · WRITE</span><h3>Turn your results into a paper</h3><p>Use <strong>Introduction</strong> (why the question matters), <strong>Methods</strong> (the exact reproducible procedure), <strong>Results</strong> (the figure and table), <strong>Discussion</strong> (interpretation and limits), and <strong>Conclusion</strong> (what the model supports). Activity 2 can download a Markdown draft outline containing your results.</p></section>
    </div>
    <div class="research-caution"><strong>Model limitation:</strong> These are synthetic seed positions—not microscope images or experimentally measured epithelial cells. Voronoi cells are an idealized approximation. Real tissues include curved boundaries, division, growth, forces, and adhesion. The simulation tests the mathematical hypothesis only; biological claims would require separately collected data.</div>
    <details class="research-reference"><summary>Further reading: model validation and statistical reporting</summary><p><a target="_blank" rel="noopener noreferrer" href="https://pmc.ncbi.nlm.nih.gov/articles/PMC5122581/">Limits of applicability of nucleus-center Voronoi diagrams to epithelial morphology (2016)</a></p><p><a target="_blank" rel="noopener noreferrer" href="https://pmc.ncbi.nlm.nih.gov/articles/PMC6286151/">Best practices for uncertainty and sampling in simulations (2018)</a></p></details>
  </section>`);
}


function periodicWalkthrough(){
  $('lesson').insertAdjacentHTML('beforeend', `
  <section class="period-explainer" aria-label="Module 5 detailed explanation of repeating cell and motif">
    <h2>First, what are the objects in the picture?</h2>
    <p>Think of a wallpaper made from copies of one decorated parallelogram. The whole parallelogram is the <strong>cell</strong>. The colored marks <strong>inside</strong> it help you recognize which copy matches which — mathematicians call this small design a <strong>motif</strong>.</p>
    <div class="period-concept-grid">
      <figure class="period-diagram">
        <svg viewBox="0 0 350 215" role="img" aria-label="Labeled parallelogram cell. A green triangle and orange dot are decorations inside. Dark dots at the four corners are lattice points. The arrows u and v link corners.">
          <polygon points="45,162 233,162 282,52 94,52" fill="#e5f2e9" stroke="#367367" stroke-width="2.5"/>
          <polygon points="100,127 200,120 135,73" fill="#2c8b74" stroke="white" stroke-width="2"/>
          <circle cx="217" cy="88" r="6" fill="#bc722d" stroke="white" stroke-width="1.4"/>
          <circle cx="45" cy="162" r="5.5" fill="#173b37"/><circle cx="233" cy="162" r="5.5" fill="#173b37"/>
          <circle cx="94" cy="52" r="5.5" fill="#173b37"/><circle cx="282" cy="52" r="5.5" fill="#173b37"/>
          <path d="M45 177 L233 177 M45 177 L53 171 M233 177 L225 171" stroke="#246c68" stroke-width="2" fill="none"/>
          <path d="M31 154 L80 44 M31 154 L29 144 M80 44 L72 52" stroke="#a7672c" stroke-width="2" fill="none"/>
          <g fill="#214e46" font-size="14" font-weight="700">
            <text x="39" y="194">O</text><text x="140" y="201">u</text><text x="22" y="94">v</text>
            <text x="144" y="101" fill="#134a41">triangle</text><text x="227" y="85" fill="#99521e">dot</text>
          </g>
        </svg>
        <figcaption>One decorated <strong>fundamental cell</strong>: the green triangle and orange dot are <em>inside</em>; dark points are at the corners.</figcaption>
      </figure>
      <div class="period-concept-list">
        <p><strong><span class="period-symbol period-symbol-cell"></span> Pale parallelogram — the cell.</strong> Its translated copies cover the plane. The cell is not a triangle.</p>
        <p><strong><span class="period-symbol period-symbol-triangle"></span> Green triangle — part of the motif.</strong> Its shape and direction give your eyes a way to tell whether a slide preserves the pattern. It is not a lattice vector.</p>
        <p><strong><span class="period-symbol period-symbol-dot"></span> Orange dot — part of the same motif.</strong> It is a second, smaller reference mark. Its fixed position inside the cell helps reveal a misaligned slide. It is not a lattice point or a cell nucleus.</p>
        <p><strong><span class="period-symbol period-symbol-corner"></span> Dark points at cell corners — lattice points.</strong> These are where the vectors <em>u</em> and <em>v</em> start or end. The small orange dots in the interior are different.</p>
      </div>
    </div>
    <h2>Why do we draw both a dot and a triangle?</h2>
    <p>Neither symbol has an extra mathematical value in this experiment. They are <strong>visual landmarks</strong>. We put the <em>same two symbols at the same relative positions</em> inside every cell. If we slide the whole decorated pattern by one complete cell width, the triangle lands on another triangle and the dot on another dot.</p>
    <div class="period-steps">
      <div><span>EXPERIMENT A</span><strong>Try a full horizontal slide, u = (4,0).</strong><p>Move the orange sample by 100%. The cell boundaries, triangle, and dot all match their new locations. This is a period.</p></div>
      <div><span>EXPERIMENT B</span><strong>Try only half the slide, u/2 = (2,0).</strong><p>Move the sample by 100%. The triangle and dot do not land in the same relative places. This is <strong>not</strong> a period.</p></div>
      <div><span>EXPERIMENT C</span><strong>Make the lattice two-dimensional.</strong><p>In Activity 2, use u=(4,0) and v=(1,3). The two nonparallel vectors move a cell horizontally and diagonally; combinations of both cover the plane.</p></div>
    </div>
    <p class="period-important"><strong>Important:</strong> A motif is a marking <em>on</em> the cells, not a new kind of tile. Even if you temporarily hide the markings to see the lattice more clearly, the example still has its original repeating construction.</p>
  </section>`);
}

function lab(){ document.querySelector('#labstats + .bio-side-chart')?.remove();document.querySelector('#labstats + .research-result-panel')?.remove(); $('controls').replaceChildren();$('labintro').hidden=true;$('labstats').hidden=true;svg.setAttribute('viewBox','0 0 720 340');clear();switch(idx){case 0:select('Tile',['Triangle','Square','Hexagon'],tiling);tiling(0);break;case 1:polygonLab();break;case 2:vertexLab();break;case 3:transformLab();break;case 4:periodicLab();break;case 5:fibonacciLab();break;case 6:dominoLab();break;case 7:biologyLab();break;case 8:researchLab();break}}
// Module 6: carefully staged setup and worked Fibonacci substitution proof.
function module6MathReasoning(){
  const stages=['L','LS','LSL','LSLLS','LSLLSLSL','LSLLSLSLLSLLS'];
  const stageRows=stages.map((word,k)=>{
    const a=[...word].filter(c=>c==='L').length,b=word.length-a;
    const strip=[...word].map(c=>`<span class="fib-letter fib-letter-${c}" aria-label="${c==='L'?'Long':'Short'}">${c}</span>`).join('');
    return `<tr><th scope="row">${k}</th><td><span class="fib-word" aria-label="${word}">${strip}</span></td><td>${a}</td><td>${b}</td><td>${b?(a/b).toFixed(3):'undefined'}</td></tr>`;
  }).join('');
  return `<section class="concept fib-math" aria-labelledby="fib-math-title">
    <h2 id="fib-math-title">Mathematical reasoning — begin with the setup</h2>
    <p class="fib-math-lead"><strong>Our question:</strong> Can we build an infinite pattern that follows a precise mathematical rule but never repeats after a nonzero slide? We will first build a row, then use simple <strong>counting</strong> to answer that question.</p>
    <div class="fib-math-steps">
      <section class="fib-math-step"><span class="fib-step-label">STEP 1 · DEFINE THE OBJECTS</span><h3>What are L and S?</h3>
        <p>Imagine making a row from two kinds of intervals (small pieces of a line): <span class="fib-letter fib-letter-L">L</span> is a <strong>long</strong> interval, shown in green; <span class="fib-letter fib-letter-S">S</span> is a <strong>short</strong> interval, shown in gold. For example, <strong>LSL</strong> means long, short, long, in that order.</p>
        <p>For this proof we count <strong>how many pieces of each kind</strong> appear. We do not need to measure their physical lengths. The letters are names, not variables or multiplication.</p>
      </section>
      <section class="fib-math-step"><span class="fib-step-label">STEP 2 · CHOOSE A STARTING PATTERN</span><h3>Start with just one L</h3>
        <p>Call our starting row <strong>round 0</strong>: <span class="fib-word"><span class="fib-letter fib-letter-L">L</span></span>. It contains <strong>1 long piece and 0 short pieces</strong>.</p>
        <p>A <strong>substitution round</strong> means replacing <em>every letter in the current row at the same time</em>, using these two rules:</p>
        <div class="fib-math-rules" aria-label="Substitution rules"><div><span class="fib-letter fib-letter-L">L</span> <span aria-hidden="true">→</span> <span class="fib-letter fib-letter-L">L</span><span class="fib-letter fib-letter-S">S</span></div><div><span class="fib-letter fib-letter-S">S</span> <span aria-hidden="true">→</span> <span class="fib-letter fib-letter-L">L</span></div></div>
        <p>So an L creates <strong>one L and one S</strong>. An S creates <strong>one L</strong>. Notice that we replace an entire old row; we are not repeatedly adding letters to just one end.</p>
      </section>
      <section class="fib-math-step fib-math-wide"><span class="fib-step-label">STEP 3 · WORK OUT THE FIRST FEW ROUNDS</span><h3>Watch the sequence grow and count the letters</h3>
        <p>The table shows the complete word <em>after</em> each simultaneous replacement. The final column is <strong>number of L pieces ÷ number of S pieces</strong>, not a ratio of interval lengths.</p>
        <p class="fib-math-scroll-hint">On a phone, swipe the table sideways to see the L count, S count, and ratio columns.</p><div class="fib-math-table-scroll"><table class="fib-math-table"><thead><tr><th scope="col">Round k</th><th scope="col">Pattern</th><th scope="col">L count</th><th scope="col">S count</th><th scope="col">L/S</th></tr></thead><tbody>${stageRows}</tbody></table></div>
        <p class="fib-math-note"><strong>Why is the first ratio “undefined”?</strong> At round 0 there are no S pieces, so the denominator is 0. We cannot divide by 0.</p>
      </section>
      <section class="fib-math-step"><span class="fib-step-label">STEP 4 · MAKE A COUNTING FORMULA</span><h3>How can we predict the next counts?</h3>
        <p>Write <strong>N<sub>L</sub>(k)</strong> for the number of L pieces in round k and <strong>N<sub>S</sub>(k)</strong> for the number of S pieces in round k. Here <strong>k</strong> is just the round number.</p>
        <p>Every old L makes one new L, and every old S also makes one new L. Therefore:</p>
        <p class="fib-equation">N<sub>L</sub>(k+1) = N<sub>L</sub>(k) + N<sub>S</sub>(k)</p>
        <p>Only an old L makes a new S. Therefore:</p>
        <p class="fib-equation">N<sub>S</sub>(k+1) = N<sub>L</sub>(k)</p>
        <p><strong>Worked example:</strong> At round 3, we have 3 L and 2 S. The next round has <strong>3 + 2 = 5 L</strong> and <strong>3 S</strong>, which gives the word LSLLSLSL in the table.</p>
      </section>
      <section class="fib-math-step"><span class="fib-step-label">STEP 5 · MEET THE GOLDEN RATIO</span><h3>Why does 1.618 appear?</h3>
        <p>The L/S ratios from rounds 1–5 are <strong>1, 2, 1.5, 1.667, 1.6</strong>. They move above and below a number near 1.618 and get closer to it.</p>
        <p>If we call the ratio r<sub>k</sub> = N<sub>L</sub>(k) / N<sub>S</sub>(k), the counting formulas give <strong>r<sub>k+1</sub> = 1 + 1/r<sub>k</sub></strong> (whenever these ratios are defined). These ratios converge to a positive number r satisfying:</p>
        <p class="fib-equation">r = 1 + 1/r → r² − r − 1 = 0</p>
        <p>The positive solution is <strong>φ = (1 + √5)/2 ≈ 1.618034</strong>, called the <em>golden ratio</em>. It is <strong>irrational</strong>: it cannot be written as a ratio of two integers.</p>
      </section>
      <section class="fib-math-step fib-math-wide"><span class="fib-step-label">STEP 6 · EXPLAIN WHY IT DOES NOT REPEAT</span><h3>Compare a repeating row with the Fibonacci row</h3>
        <p>A repeating row such as <strong>LSLSLSLS…</strong> uses the same small block <strong>LS</strong> forever. Each block has 1 L and 1 S, so the long-run count ratio is <strong>1/1 = 1</strong>. More generally, any fixed block repeated forever has a <strong>rational</strong> long-run L/S ratio, because the block contains whole-number counts.</p>
        <p>Our Fibonacci substitution creates longer and longer <strong>prefixes of one infinite word</strong> (each new word begins with the entire previous word). Its long-run count ratio is the <strong>irrational</strong> number φ. A single infinite word cannot have both a rational and irrational long-run count ratio. <strong>Therefore the infinite Fibonacci word is not periodic.</strong></p>
        <p class="fib-math-note"><strong>One last caution:</strong> A short drawing can demonstrate that <em>one proposed slide</em> fails, but it cannot prove that <em>every possible nonzero slide</em> fails. The counting argument proves this for the infinite Fibonacci word. The Penrose construction below is a <strong>different, two-dimensional</strong> example; this one-dimensional counting argument is not by itself a proof for Penrose tilings.</p>
      </section>
    </div>
    <section class="penrose-visual-setup" aria-labelledby="penrose-visual-title">
      <h2 id="penrose-visual-title">Visual setup — how is the Penrose picture built?</h2>
      <p class="penrose-visual-lead">The Penrose part of Module 6 is <strong>two-dimensional</strong>, so let us separate the construction into a few visual steps. You do <em>not</em> need to memorize formulas here. The point is to see what is being repeated.</p>
      <div class="penrose-build-grid">
        <div class="penrose-build-card"><span>STEP A</span><strong>Start with a wheel of 10 triangles</strong><svg viewBox="0 0 180 120" role="img" aria-label="Ten congruent skinny triangles arranged symmetrically around one center point"><circle cx="90" cy="60" r="4" fill="#143e38"/><circle cx="90" cy="60" r="48" fill="none" stroke="#ead9ad" stroke-width="1.2" stroke-dasharray="3 3"/><g fill="#efc477" stroke="#8c6a32" stroke-width="1.4"><polygon points="90,60 90.0,12.0 118.2,21.2"/><polygon points="90,60 118.2,21.2 135.7,45.2"/><polygon points="90,60 135.7,45.2 135.7,74.8"/><polygon points="90,60 135.7,74.8 118.2,98.8"/><polygon points="90,60 118.2,98.8 90.0,108.0"/><polygon points="90,60 90.0,108.0 61.8,98.8"/><polygon points="90,60 61.8,98.8 44.3,74.8"/><polygon points="90,60 44.3,74.8 44.3,45.2"/><polygon points="90,60 44.3,45.2 61.8,21.2"/><polygon points="90,60 61.8,21.2 90.0,12.0"/></g></svg><p>All the skinny triangles meet at one center point. This gives a symmetric starting patch.</p></div>
        <div class="penrose-build-card penrose-build-card-expanded"><span>STEP B</span><strong>Subdivide each triangle using the golden ratio</strong>
  <p><strong>Two types of golden triangles have different rules.</strong> The dividing point lies on an edge at a fraction 1/φ ≈ 0.618 of its length.</p>
  <div class="penrose-rule-mini"><div><strong>Thin triangle → 2 pieces</strong><svg viewBox="0 0 195 136" role="img" aria-label="thin golden triangle subdivided according to the actual Penrose rule, into 2 smaller golden triangles"><polygon points="160.59,101.50 112.39,35.16 160.59,19.50" fill="#f2c87b" stroke="white" stroke-width="2.4" stroke-linejoin="round"/><polygon points="112.39,35.16 160.59,101.50 34.41,60.50" fill="#68b2a5" stroke="white" stroke-width="2.4" stroke-linejoin="round"/><polygon points="34.41,60.50 160.59,19.50 160.59,101.50" fill="none" stroke="#225449" stroke-width="2.1" stroke-linejoin="round"/><circle cx="34.41" cy="60.50" r="2.6" fill="#164c41"/><text x="21.4" y="64.5" font-size="11.4" text-anchor="middle" fill="#284c44" font-weight="700">A</text><circle cx="160.59" cy="19.50" r="2.6" fill="#164c41"/><text x="171.5" y="16.4" font-size="11.4" text-anchor="middle" fill="#284c44" font-weight="700">B</text><circle cx="160.59" cy="101.50" r="2.6" fill="#164c41"/><text x="171.5" y="112.6" font-size="11.4" text-anchor="middle" fill="#284c44" font-weight="700">C</text><circle cx="112.39" cy="35.16" r="2.6" fill="#164c41"/><text x="116.4" y="30.2" font-size="11.4" text-anchor="middle" fill="#284c44" font-weight="700">P</text></svg><p>Mark P on AB so that <strong>AP = AB / φ</strong>. Join P to C. You get <strong>1 thin</strong> and <strong>1 thick</strong> triangle.</p></div>
  <div><strong>Thick triangle → 3 pieces</strong><svg viewBox="0 0 195 136" role="img" aria-label="thick golden triangle subdivided according to the actual Penrose rule, into 3 smaller golden triangles"><polygon points="80.15,69.62 24.00,51.38 114.85,21.86" fill="#68b2a5" stroke="white" stroke-width="2.4" stroke-linejoin="round"/><polygon points="136.30,51.38 80.15,69.62 171.00,99.14" fill="#68b2a5" stroke="white" stroke-width="2.4" stroke-linejoin="round"/><polygon points="80.15,69.62 136.30,51.38 114.85,21.86" fill="#f2c87b" stroke="white" stroke-width="2.4" stroke-linejoin="round"/><polygon points="114.85,21.86 171.00,99.14 24.00,51.38" fill="none" stroke="#225449" stroke-width="2.1" stroke-linejoin="round"/><circle cx="114.85" cy="21.86" r="2.6" fill="#164c41"/><text x="120.2" y="14.0" font-size="11.4" text-anchor="middle" fill="#284c44" font-weight="700">A</text><circle cx="171.00" cy="99.14" r="2.6" fill="#164c41"/><text x="182.5" y="109.2" font-size="11.4" text-anchor="middle" fill="#284c44" font-weight="700">B</text><circle cx="24.00" cy="51.38" r="2.6" fill="#164c41"/><text x="11.1" y="53.8" font-size="11.4" text-anchor="middle" fill="#284c44" font-weight="700">C</text><circle cx="136.30" cy="51.38" r="2.6" fill="#164c41"/><text x="140.3" y="46.4" font-size="11.4" text-anchor="middle" fill="#284c44" font-weight="700">Q</text><circle cx="80.15" cy="69.62" r="2.6" fill="#164c41"/><text x="84.1" y="64.6" font-size="11.4" text-anchor="middle" fill="#284c44" font-weight="700">R</text></svg><p>Mark Q on BA and R on BC, each a fraction <strong>1/φ</strong> from B. Join the new points as shown. You get <strong>2 thick</strong> and <strong>1 thin</strong> triangle.</p></div></div>
  <p class="penrose-rule-note">The colors distinguish triangle types here; they are <strong>not yet whole rhombi</strong>. The dashed lines in STEP C show where pairs of triangles later join.</p>
</div>
        <div class="penrose-build-card penrose-build-card-expanded"><span>STEP C</span><strong>Pair matching triangles into rhombi</strong>
  <p>A <strong>rhombus</strong> is a four-sided shape with four equal sides. Two matching triangular halves can be joined along a diagonal. That diagonal is the <strong>white dashed seam</strong>.</p>
  <div class="penrose-rule-mini"><div><strong>Thick rhombus · 72°</strong><svg viewBox="0 0 300 128" role="img" aria-label="Two congruent triangular halves joined edge to edge to create a thick Penrose rhombus">
      <polygon points="12.0,70.0 62.0,70.0 27.5,22.4" fill="#5aa99a" stroke="#235b50" stroke-width="1.7"/>
      <polygon points="49.5,32.4 84.0,80.0 99.5,32.4" fill="#5aa99a" fill-opacity=".65" stroke="#235b50" stroke-width="1.7"/>
      <path d="M135 52 L158 52 M149 46 L158 52 L149 58" fill="none" stroke="#b96a35" stroke-width="3" stroke-linejoin="round"/>
      <polygon points="162.0,76.0 212.0,76.0 227.5,28.4 177.5,28.4" fill="#5aa99a" stroke="#235b50" stroke-width="2"/>
      <polyline points="212.0,76.0 177.5,28.4" fill="none" stroke="#fff" stroke-width="2.6" stroke-dasharray="4 3"/>
      <text x="60" y="117" font-size="12" font-weight="700" fill="#34524c" text-anchor="middle">2 halves</text>
      <text x="227" y="117" font-size="12" font-weight="700" fill="#34524c" text-anchor="middle">1 thick rhombus</text>
    </svg><p>Two halves meet along the diagonal and make one green thick rhombus.</p></div>
  <div><strong>Thin rhombus · 36°</strong><svg viewBox="0 0 300 128" role="img" aria-label="Two congruent triangular halves joined edge to edge to create a thin Penrose rhombus">
      <polygon points="12.0,70.0 62.0,70.0 52.5,40.6" fill="#efc477" stroke="#8c6a32" stroke-width="1.7"/>
      <polygon points="74.5,50.6 84.0,80.0 124.5,50.6" fill="#efc477" fill-opacity=".65" stroke="#8c6a32" stroke-width="1.7"/>
      <path d="M135 52 L158 52 M149 46 L158 52 L149 58" fill="none" stroke="#b96a35" stroke-width="3" stroke-linejoin="round"/>
      <polygon points="162.0,76.0 212.0,76.0 252.5,46.6 202.5,46.6" fill="#efc477" stroke="#8c6a32" stroke-width="2"/>
      <polyline points="212.0,76.0 202.5,46.6" fill="none" stroke="#fff" stroke-width="2.6" stroke-dasharray="4 3"/>
      <text x="60" y="117" font-size="12" font-weight="700" fill="#34524c" text-anchor="middle">2 halves</text>
      <text x="227" y="117" font-size="12" font-weight="700" fill="#34524c" text-anchor="middle">1 thin rhombus</text>
    </svg><p>Two halves meet along the diagonal and make one gold thin rhombus.</p></div></div>
  <p class="penrose-rule-note"><strong>Important:</strong> Pairing is <em>not</em> another subdivision. We are removing the internal seam visually to recognize a four-sided tile. Use the interactive pairing diagram in Activity 3 to check both examples.</p>
</div>
        <div class="penrose-build-card penrose-build-card-expanded penrose-stepd" id="penrose-stepd">
          <span>STEP D · COMPARE TWO REAL STAGES</span>
          <strong>Apply the same subdivision rules to every triangle again</strong>
          <p>The word <strong>repeat</strong> here does <em>not</em> mean copying a row of rhombi and sliding it to the side. It means taking <strong>every triangle</strong> in the existing patch and replacing it using the same rule from STEP B.</p>
          <p><strong>Below are two views of the SAME decagonal region.</strong> The outer boundary stays in place. The right-hand picture is one subdivision later, so it contains <strong>more, smaller pieces</strong>.</p>
          <div class="penrose-stepd-controls" role="group" aria-label="Compare Penrose subdivision rounds">
            <button type="button" id="stepd-back">← Earlier rounds</button>
            <button type="button" id="stepd-next">Next pair of rounds →</button>
            <button type="button" id="stepd-triangles" aria-pressed="true">Show triangles</button>
            <button type="button" id="stepd-rhombi" aria-pressed="false">Show rhombi</button>
          </div>
          <div class="penrose-stepd-compare">
            <figure><figcaption><strong id="stepd-label-left">Round 2</strong> · before another subdivision</figcaption><svg id="stepd-svg-left" role="img" aria-label="Penrose patch before another subdivision" viewBox="0 0 240 240"></svg><p id="stepd-count-left">Earlier patch</p></figure>
            <div class="penrose-stepd-between" aria-hidden="true"><span>Subdivide every triangle</span><b>→</b></div>
            <figure><figcaption><strong id="stepd-label-right">Round 3</strong> · one round later</figcaption><svg id="stepd-svg-right" role="img" aria-label="Same Penrose patch after one more subdivision" viewBox="0 0 240 240"></svg><p id="stepd-count-right">More, smaller pieces</p></figure>
          </div>
          <p class="penrose-stepd-readout" id="stepd-explanation" aria-live="polite">The right picture follows from applying the same subdivision rule to each triangle in the left picture.</p>
          <p class="penrose-rule-note"><strong>Important:</strong> These are finite patches, not the entire infinite plane. When you choose <strong>Show rhombi</strong>, the gray triangular pieces along the outer boundary are unpaired halves. The construction illustrates Penrose order; a picture alone is not a proof of aperiodicity.</p>
        </div>
      </div>
      <p class="fib-math-note"><strong>Best way to use the lab:</strong> Open <strong>Activity 3</strong> and press <strong>Play slow animation</strong>. The five stages start with ten triangles, show two rounds of subdivision, and reveal exactly where two triangular halves join into a rhombus. The large orange arrow in the interactive diagram illustrates this pairing.</p>
    </section>
    <p class="fib-math-next"><strong>Try this in the lab:</strong> First do Activities 1 and 2 for the one-dimensional Fibonacci word. Then open <strong>Activity 3 · Penrose rhombi</strong>, switch the view to <strong>Triangle building blocks</strong>, and press <strong>Subdivide once</strong> a few times. After that, switch to <strong>Paired rhombi</strong> to see how the triangles combine into thick and thin rhombi.</p>
  </section>`;
}

function render(){let l=lessons[idx];$('nav').innerHTML=lessons.map((x,i)=>`<a href="#${i}" class="${i===idx?'active':''}" ${i===idx?'aria-current="page"':''}>${done.includes(i)?'✓':String(i+1).padStart(2,'0')} · ${x[0]}</a>`).join('');$('progress').textContent=`${done.length} / 9 modules complete`;$('bar').value=done.length;$('lesson').innerHTML=`<div class="eyebrow">MODULE ${String(idx+1).padStart(2,'0')} / 09</div><h1>${l[0]}</h1><p class="lead">${l[1]}</p><h2>Core idea</h2><p>${l[2]}</p>${idx===5?module6MathReasoning():`<div class="concept"><strong>Mathematical reasoning</strong><p>${l[3]}</p></div>`}<p><strong>Try it:</strong> ${l[4]}</p>`;if(idx===6){$('lesson').insertAdjacentHTML('beforeend',`<section class="proof-walkthrough" aria-labelledby="proof-heading"><h2 id="proof-heading">The proof, step by step</h2><p class="proof-overview">Our goal is to show that <strong>no possible arrangement</strong> of dominoes can cover all the remaining squares. We will count colors instead of trying every arrangement.</p><div class="proof-steps"><section class="proof-step"><span class="proof-step-label">STEP 1</span><h3>One domino always covers two different colors</h3><div class="proof-domino" role="img" aria-label="A domino covering one light square and one dark square"><span class="proof-light">LIGHT</span><span class="proof-dark">DARK</span></div><p>Squares that share an edge on a checkerboard have opposite colors. So each horizontal <em>or vertical</em> domino covers <strong>1 light + 1 dark</strong>.</p></section><section class="proof-step"><span class="proof-step-label">STEP 2</span><h3>Start with 32 squares of each color</h3><p>The full 8 × 8 board has 64 squares, half light and half dark.</p><div class="proof-counts"><span><i class="proof-swatch proof-swatch-light"></i>32 light</span><span><i class="proof-swatch proof-swatch-dark"></i>32 dark</span></div></section><section class="proof-step"><span class="proof-step-label">STEP 3</span><h3>Remove two opposite corners</h3><p>The two corners have the <strong>same color</strong>. In our diagram, both are light. Removing them leaves 62 squares:</p><div class="proof-counts"><span><i class="proof-swatch proof-swatch-light"></i><strong>30 light</strong></span><span><i class="proof-swatch proof-swatch-dark"></i><strong>32 dark</strong></span></div></section><section class="proof-step"><span class="proof-step-label">STEP 4</span><h3>Watch what happens after each domino</h3><p>Every domino takes away one light and one dark square. The difference in counts stays equal to 2.</p><div class="proof-table-wrap"><table class="proof-table"><thead><tr><th>Dominoes placed</th><th>Light left</th><th>Dark left</th><th>Difference</th></tr></thead><tbody><tr><td>0</td><td>30</td><td>32</td><td>2</td></tr><tr><td>1</td><td>29</td><td>31</td><td>2</td></tr><tr><td>2</td><td>28</td><td>30</td><td>2</td></tr><tr><td><em>k</em></td><td>30 − <em>k</em></td><td>32 − <em>k</em></td><td>2</td></tr></tbody></table></div></section><section class="proof-step"><span class="proof-step-label">STEP 5</span><h3>Explain why a complete covering is impossible</h3><p>A perfect covering would leave <strong>0 light and 0 dark</strong> squares. But the difference is still 2 after every legal placement. It can never become 0, so a perfect covering is impossible — <strong>no matter how you arrange the dominoes</strong>.</p><p class="proof-formula">(32 − k) − (30 − k) = 2</p></section></div><div class="proof-warning"><strong>Important distinction:</strong> Unequal color counts <em>prove impossibility</em>. Equal counts only mean this one test does not rule out a tiling; they do <em>not</em> automatically prove a tiling is possible.</div><div class="proof-next"><strong>Now try the lab:</strong> Click one free square, then an edge-neighboring square. Watch both uncovered counts drop by one. Use <strong>“Use balanced example”</strong> to compare what happens when the board starts with equal counts.</div></section>`)};if(idx===4)periodicWalkthrough();if(idx===5){$('lesson').insertAdjacentHTML('beforeend',`<section class="fib-concepts"><h2>Three terms that sound alike — but are different</h2><div class="fib-definitions"><div><strong>Periodic pattern</strong><p>Slide it by some nonzero distance and the whole infinite pattern matches itself. Example: LSLSLS… repeats after two places.</p></div><div><strong>Nonperiodic pattern</strong><p>No nonzero translation matches the entire pattern. It can still follow precise mathematical rules — like the Fibonacci word below.</p></div><div><strong>Aperiodic tile set</strong><p>A collection of shapes <em>with matching rules</em> that can tile the whole plane, but cannot make any periodic tiling. Penrose tiles are a famous 2D example.</p></div></div><div class="penrose-explainer"><h2>Next: from a line to a two-dimensional Penrose tiling</h2><p>The Fibonacci word is a row of intervals (one dimension). A <strong>Penrose tiling</strong> uses two types of rhombi to cover a <strong>two-dimensional plane</strong> without any repeating translation, as long as its matching constraints are respected. A rhombus is a four-sided polygon with four equal sides.</p><div class="penrose-tile-key"><div><svg viewBox="0 0 148 88" role="img" aria-label="Thick rhombus with a 72 degree acute angle"><polygon points="16,75 79,75 98.5,15.1 35.5,15.1" fill="#5aa99a" stroke="#235b50" stroke-width="2"/><text x="26" y="69" font-size="13" font-weight="700">72°</text></svg><strong>Thick rhombus</strong><span>72° and 108° angles</span></div><div><svg viewBox="0 0 148 88" role="img" aria-label="Thin rhombus with a 36 degree acute angle"><polygon points="16,74 79,74 130,37 67,37" fill="#efc477" stroke="#8c6a32" stroke-width="2"/><text x="31" y="68" font-size="13" font-weight="700">36°</text></svg><strong>Thin rhombus</strong><span>36° and 144° angles</span></div></div><p>The angles come in multiples of 36°. With equal side length <em>a</em>, their areas are <em>a² sin 72°</em> and <em>a² sin 36°</em>. The ratio of these areas is the golden ratio, φ ≈ 1.618. The interactive 2D example is under <strong>Activity 3 · Penrose rhombi</strong>.</p><p class="fib-caution"><strong>Watch out:</strong> Using the same two rhombus shapes does not automatically produce a Penrose tiling. The mathematical aperiodicity result depends on the allowed arrangements (matching rules). A finite picture can illustrate those rules, not prove the entire infinite pattern is nonperiodic.</p></div></section>`)};if(idx===7){$('lesson').insertAdjacentHTML('beforeend',`<section class="bio-lesson" aria-label="Voronoi model explained step by step"><h2>From living tissue to a mathematical mosaic</h2><p class="bio-sublead">Follow these five steps before using the interactive lab. You only need basic geometry and the distance formula.</p><div class="bio-steps"><div class="bio-step"><span class="bio-step-tag">STEP 1 · OBSERVE</span><h3>Why do cells look like tiles?</h3><p>In a thin epithelial sheet viewed from above, neighboring cells share boundaries. The cells are not usually regular shapes: some have five sides, some six, some seven, and so on. The cell outline is the biological observation; the polygon is a geometric approximation.</p></div><div class="bio-step"><span class="bio-step-tag">STEP 2 · SIMPLIFY</span><h3>Represent each cell by one point</h3><p>Place one <strong>seed</strong> near the center of each cell. A seed is a mathematical marker, not necessarily the true biological center or nucleus. We have replaced complicated outlines with a much simpler set of points.</p></div><div class="bio-step"><span class="bio-step-tag">STEP 3 · BUILD</span><h3>Assign every location to its nearest seed</h3><p>For example, if A=(2,2) and B=(8,2), all points on the vertical line <strong>x=5</strong> are equally far from A and B. This line is their <strong>perpendicular bisector</strong>. The borders of a Voronoi diagram are made from such equal-distance conditions.</p><div class="bio-equation">d(P,S) = √((x−a)² + (y−b)²)</div></div><div class="bio-step"><span class="bio-step-tag">STEP 4 · PREDICT</span><h3>Why do hexagons appear?</h3><p>If seeds form a regular <strong>triangular lattice</strong>, each interior seed has six nearest neighboring seeds, and its Voronoi region is a regular hexagon. When seeds move irregularly, some regions gain or lose sides. <strong>Six-sided does not mean regular or equal-area.</strong></p></div><div class="bio-step"><span class="bio-step-tag">STEP 5 · MEASURE</span><h3>Calculate the six-sided fraction</h3><p>We count only <strong>interior</strong> regions, since regions touching the edge of the simulation window are clipped. Define <strong>f₆ = number of six-sided interior regions ÷ number of all interior regions</strong>. Changing seed positions lets us test a mathematical hypothesis, not prove how a tissue forms.</p><div class="bio-equation">f₆ = N₆ / N<sub>interior</sub></div></div></div><div class="bio-note"><strong>Mathematics vs biology:</strong> The honeycomb theorem describes an ideal equal-area perimeter-minimization problem. It does <em>not</em> mean real cells always become hexagons to minimize perimeter. Cell division, junction tension, and many other factors can matter. Voronoi regions are a useful approximation, but they are not identical to measured cell membranes.</div><details class="bio-sources"><summary>Scientific references and further reading</summary><p><a href="https://www.nature.com/articles/nature05014" target="_blank" rel="noopener noreferrer">Gibson et al. (2006), Nature — geometric order in proliferating epithelia</a></p><p><a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC5122581/" target="_blank" rel="noopener noreferrer">Study of how nucleus-center Voronoi diagrams approximate epithelial cell morphology (2016)</a></p><p><a href="https://mathworld.wolfram.com/HoneycombConjecture.html" target="_blank" rel="noopener noreferrer">Honeycomb theorem — mathematical background</a></p></details></section>`)};if(idx===8)researchWalkthrough();$('labtitle').textContent=l[5];$('quiz').innerHTML=`<div class="eyebrow">CHECK YOUR UNDERSTANDING</div><h2>${l[6]}</h2><div class="answers"></div><p id="feedback" aria-live="polite"></p>`;l[7].forEach((a,i)=>{let b=document.createElement('button');b.textContent=a;b.onclick=()=>{$('feedback').textContent=(i===l[8]?'Correct! ':'Not quite. ')+l[9]};$('quiz').querySelector('.answers').append(b)});$('prev').disabled=idx===0;$('complete').textContent=idx===8?'Mark course complete':'Mark complete & continue →';lab()}
function route(){idx=Math.max(0,Math.min(8,parseInt(location.hash.slice(1))||0));render();window.scrollTo(0,0)}window.addEventListener('hashchange',route);$('prev').onclick=()=>location.hash=idx-1;$('complete').onclick=()=>{if(!done.includes(idx))done.push(idx);try{localStorage.setItem('tiling-complete',JSON.stringify(done))}catch{}if(idx<8)location.hash=idx+1;else render()};route();
