/* Logic Lab: puzzle generators. Every generator takes a random function r (so the daily challenge can be the same for everyone)
   and returns {q, o (correct option first), e (explanation), k (kind)}. */
(function(){
const ri=(r,a,b)=>a+Math.floor(r()*(b-a+1));
const pick=(r,a)=>a[Math.floor(r()*a.length)];
const shuf=(r,a)=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const cap=s=>s[0].toUpperCase()+s.slice(1);
const uniq=(c,ds)=>{const out=[c];for(const d of ds){if(out.length<4&&!out.includes(d)&&d>=0)out.push(d)}let k=1;while(out.length<4){if(!out.includes(c+k))out.push(c+k);k++}return out};

function seq(r,lv){let t,n,e;
if(lv===1){const a=ri(r,1,20),d=ri(r,2,9);t=[0,1,2,3,4].map(i=>a+i*d);n=a+5*d;e=`Each number goes up by ${d}.`}
else if(lv===2){const ty=ri(r,0,2);
 if(ty===0){const a=ri(r,1,5),m=ri(r,2,3);t=[0,1,2,3,4].map(i=>a*m**i);n=a*m**5;e=`Each number is ${m} times the one before.`}
 else if(ty===1){const a=ri(r,2,20),x=ri(r,3,9),y=ri(r,-4,-1);t=[a];for(let i=1;i<6;i++)t.push(t[i-1]+(i%2?x:y));n=t.pop();e=`The steps alternate: +${x}, then ${y}.`}
 else{const o=ri(r,0,5);t=[1,2,3,4,5].map(i=>i*i+o);n=36+o;e=`These are square numbers (1, 4, 9, 16, 25, 36)${o?' plus '+o:''}.`}}
else{const ty=ri(r,0,2);
 if(ty===0){const a=ri(r,1,10),d=ri(r,1,3);t=[a];for(let i=1;i<6;i++)t.push(t[i-1]+d*i);n=t.pop();e=`The gap grows each time: +${d}, +${2*d}, +${3*d}, +${4*d}, so next is +${5*d}.`}
 else if(ty===1){const a=ri(r,1,4),b=ri(r,2,6);t=[a,b];for(let i=2;i<6;i++)t.push(t[i-1]+t[i-2]);n=t.pop();e='Each number is the sum of the two before it.'}
 else{const a=ri(r,1,4);t=[a];for(let i=1;i<6;i++)t.push(t[i-1]*2+1);n=t.pop();e='Each number is double the one before, plus 1.'}}
const last=t[t.length-1],gap=last-t[t.length-2];
return {k:'Pattern',q:`What comes next? ${t.join(', ')}, ?`,o:uniq(n,[last+gap,n+ri(r,1,3),n-ri(r,1,3),n+gap]).map(String),e}}

const NAMES=['Ava','Ben','Cal','Dev','Eli','Fay','Gus','Hana','Ivy','Jay'];
const ATTR=[['taller','shorter','tallest','shortest'],['faster','slower','fastest','slowest'],['older','younger','oldest','youngest']];
function order(r,lv){const n=lv+2,ppl=shuf(r,NAMES).slice(0,n),A=pick(r,ATTR);
const clues=[];for(let i=0;i<n-1;i++)clues.push(r()<.5?`${ppl[i]} is ${A[0]} than ${ppl[i+1]}.`:`${ppl[i+1]} is ${A[1]} than ${ppl[i]}.`);
if(lv===3){const i=ri(r,0,n-3);clues.push(`${ppl[i]} is ${A[0]} than ${ppl[i+2]}.`)}
const ask=n>=4&&r()<.5?['second '+A[2],ppl[1]]:r()<.5?[A[2],ppl[0]]:[A[3],ppl[n-1]];
const others=shuf(r,ppl.filter(x=>x!==ask[1])).slice(0,3);
return {k:'Ordering',q:`${shuf(r,clues).join(' ')} Who is the ${ask[0]}?`,o:[ask[1],...others],e:`From ${A[2]} to ${A[3]}: ${ppl.join(', ')}. Link the clues into one chain.`}}

const TERMS=['blips','zorgs','fizzes','wugs','quaxes','glims','drabs','snorks','plinks','torps'];
const SYL=[
[1,'All A are B.','All B are C.','All A are C.','Valid: A sits inside B, and B sits inside C, so A sits inside C.'],
[1,'No A are B.','All C are A.','No C are B.','Valid: every C is an A, and no A is a B, so no C can be a B.'],
[1,'All A are B.','No B are C.','No A are C.','Valid: every A is a B, and no B is a C, so no A is a C.'],
[1,'Some A are B.','All B are C.','Some A are C.','Valid: the A that are B must also be C.'],
[0,'All A are B.','All C are B.','All A are C.','Invalid: A and C both sit inside B, but they could be completely separate. Cats and dogs are both animals; that does not make cats dogs.'],
[0,'Some A are B.','Some B are C.','Some A are C.','Invalid: the B that are A might be different B from the ones that are C.'],
[0,'All A are B.','Some B are C.','Some A are C.','Invalid: the B that are C might be B that are not A.'],
[0,'All A are B.','','All B are A.','Invalid: all dogs are animals, but not all animals are dogs. You cannot flip an "all" statement.'],
[0,'No A are B.','No B are C.','No A are C.','Invalid: knowing what B is not tells you nothing about how A and C relate.']];
function syl(r,lv){const f=lv===1?pick(r,SYL.filter((x,i)=>i<5||i===7)):pick(r,SYL),[a,b,c]=shuf(r,TERMS).slice(0,3),sub=s=>s.replace(/\bA\b/g,a).replace(/\bB\b/g,b).replace(/\bC\b/g,c);
const prem=[f[1],f[2]].filter(Boolean).map(sub).join(' ');
return {k:'Syllogism',q:`${prem} So: ${sub(f[3])} Must the conclusion be true?`,o:f[0]?['Yes, it must be true','No, it could be false']:['No, it could be false','Yes, it must be true'],e:f[4].replace(/\bA\b/g,a).replace(/\bB\b/g,b).replace(/\bC\b/g,c)}}

const RULES=[
['it is raining','the match is cancelled','it is not raining','the match is not cancelled'],
['you score over 90%','you get a gold badge','you do not score over 90%','you do not get a gold badge'],
['a number ends in 0','it can be divided by 5','a number does not end in 0','it cannot be divided by 5'],
['a shape is a square','it has four sides','a shape is not a square','it does not have four sides'],
['the alarm rings','Sam wakes up','the alarm does not ring','Sam does not wake up'],
['the shop is open','the lights are on','the shop is not open','the lights are not on']];
function cond(r,lv){const R=pick(r,RULES),f=lv===1?pick(r,[0,1]):pick(r,[0,1,2,3]),none='Nothing certain follows';
const rule=`Rule: if ${R[0]}, then ${R[1]}.`;
const F=[[R[0],cap(R[1]),'If the "if" part is true, the "then" part must be true.'],[R[3],cap(R[2]),'If the result did not happen, the cause cannot have happened, or the result would have.'],[R[1],none,'The result could have another cause. Assuming the cause from the result is a classic mistake (affirming the consequent).'],[R[2],none,'The result could still happen for another reason. This mistake is called denying the antecedent.']][f];
const all=[cap(R[1]),cap(R[3]),cap(R[0]),cap(R[2]),none];
const rest=all.filter(x=>x!==F[1]&&x!==none);return {k:'If-then',q:`${rule} Fact: ${F[0]}. What follows for certain?`,o:F[1]===none?[none,...shuf(r,rest).slice(0,3)]:[F[1],none,...shuf(r,rest).slice(0,2)],e:F[2]}}

const SAYS=[['B is a knave',(a,b)=>!b],['we are both knaves',(a,b)=>!a&&!b],['at least one of us is a knave',(a,b)=>!a||!b],['we are the same type',(a,b)=>a===b],['B is a knight',(a,b)=>b],['I am a knave or B is a knight',(a,b)=>!a||b]];
function knights(r){for(let t=0;t<60;t++){const s1=pick(r,SAYS),s2=pick(r,SAYS);const sol=[];for(const a of [true,false])for(const b of [true,false]){if(s1[1](a,b)===a&&s2[1](b,a)===b)sol.push([a,b])}
if(sol.length===1){const [a,b]=sol[0],nm=x=>x?'knight':'knave',flip=s=>s.replace(/\bB\b/,'A');
const opts=[[a,b],[!a,b],[a,!b],[!a,!b]].map(([x,y])=>`A is a ${nm(x)}, B is a ${nm(y)}`);
return {k:'Knights & knaves',q:`On an island, knights always tell the truth and knaves always lie. A says: "${cap(s1[0])}." B says: "${cap(flip(s2[0]))}." What are they?`,o:opts,e:`Test all four possibilities. Only A = ${nm(a)}, B = ${nm(b)} makes each statement true exactly when its speaker is a knight.`}}}
return seq(r,2)}

const ASSUME=[
['Ice-cream sales rose after we hired a new manager, so the manager caused the rise.',['Nothing else, like hot weather, explains the rise','Ice cream is popular','The manager is friendly','Sales are counted in dollars']],
['Most top students use flashcards, so flashcards make you a top student.',['Flashcards cause the high grades, rather than strong students simply tending to use them','Flashcards are cheap','Top students exist','Studying takes time']],
['Sam didn\'t reply to my message, so Sam is angry with me.',['There\'s no other reason Sam might not reply, like being busy','Sam owns a phone','Messages matter','Sam replied yesterday']],
['This app has 4.8 stars from 10 reviews, so it\'s the best app around.',['Ten reviews reflect what most users think, and no other app scores better','Stars are a rating','Apps can be downloaded','The app is free']],
['Our rival cut prices and lost money, so cutting prices always loses money.',['What happened to one company will happen to every company in every situation','Rivals exist','Prices can change','Money can be lost']],
['Nobody has proved this supplement doesn\'t work, so it must work.',['A lack of proof against something counts as proof for it','Supplements are sold in shops','Scientists study supplements','It is cheap']],
['Last year\'s champions had the most expensive kit, so expensive kit will make us win.',['The kit, not the players\' skill or training, caused the win','Kit costs money','Champions train','We want to win']],
['Everyone in my class has a phone, so every 12-year-old has a phone.',['My class is typical of all 12-year-olds','Phones are useful','My class is big','12-year-olds go to school']],
['95% of our app users say they love it, so the public loves our app.',['Our users are typical of the general public','Surveys use percentages','The app has users','Love can be measured']],
['The new road opened and traffic got worse, so the road caused the traffic.',['Nothing else changed at the same time, like a new school or stadium nearby','Roads carry cars','Traffic is annoying','The road was expensive']]];
function assume(r){const a=pick(r,ASSUME);return {k:'Hidden assumption',q:`Argument: "${a[0]}" Which hidden assumption does it rely on?`,o:a[1],e:'Strong thinkers spot what an argument quietly takes for granted. If the assumption is false, the argument falls apart.'}}

const KINDS={1:[seq,order,syl,cond],2:[seq,order,syl,cond,knights],3:[seq,order,syl,cond,knights,assume]};
window.FF_LOGIC={
gen:(r,lv,kind)=>{const fns=KINDS[lv];const f=kind!==undefined?fns[kind%fns.length]:pick(r,fns);return f(r,lv)},
round:(r,lv,n=8)=>{const fns=KINDS[lv],out=[];const order=shuf(r,[...fns,...fns,...fns]).slice(0,n);for(const f of order)out.push(f(r,lv));return out},
kinds:lv=>KINDS[lv].length,
rng:seed=>{let h=1779033703^seed.length;for(let i=0;i<seed.length;i++){h=Math.imul(h^seed.charCodeAt(i),3432918353);h=h<<13|h>>>19}let a=h>>>0;return ()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return ((t^t>>>14)>>>0)/4294967296}}
};
})();
