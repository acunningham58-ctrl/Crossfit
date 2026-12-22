// The 12-week programme: shared by the training app (index.html) and the health hub (hub.html).
const START=[2027,0,4];
const dateOf=(w,d)=>new Date(START[0],START[1],START[2]+(w-1)*7+d);
const fmtD=dt=>dt.toLocaleDateString("en-GB",{day:"numeric",month:"short"});
const DAYS=["Mon","Tue","Wed","Thu","Fri","Sat","Sun"];
const LIFTS={bs:"Back squat",fs:"Front squat",cl:"Clean",sn:"Snatch",cj:"Clean & jerk",bp:"Bench press",sp:"Strict press",pp:"Push press",dl:"Deadlift"};
const EST={fs:["bs",.85],cj:["cl",.95],sn:["cl",.78],pp:["sp",1.3]};
const BLOCKS=[
 {n:"Block 1 · Build",c:"var(--b1)",f:"Back squat · bench · cleans · pull-ups to bar muscle-ups"},
 {n:"Block 2 · Develop",c:"var(--b2)",f:"Front squat · strict press · snatches · toes-to-bar"},
 {n:"Block 3 · Peak",c:"var(--b3)",f:"Back squat · push press · C&J + snatch · bar to ring muscle-ups"}];

// ---------- the programme ----------
const WAVE=[[[5,5,70]],[[5,4,75]],[[5,3,80]],[[3,5,60]]];
const SQ_PEAK=[[[4,3,82]],[[4,2,87]],[[1,1,92],[2,2,85]],null];
const PP_PEAK=[[[5,3,80]],[[5,2,85]],[[1,1,90],[2,2,82]],null];
const TEST=[[1,3,70],[1,2,80],[1,1,87],[1,1,92],[1,1,97]];
const TESTNOTE="Then go for a new best at 100–103%. Up to three attempts, 3 minutes' rest between.";
const OLY=[
 ["cl","Power clean",[[5,3,65]],"Fast elbows, land in a quarter squat."],
 ["cl","Hang squat clean",[[5,2,72]],"From just above the knee. Ride it down into the squat."],
 ["cl","Squat clean",[[6,2,78]],"Reset between reps."],
 ["cl","Squat clean: build to a heavy single",[[2,2,70],[1,1,80],[1,1,85],[3,1,80]],"A heavy single for the day, not a max."],
 ["sn","Hang power snatch",[[5,3,60]],"Bar close, punch up hard at the top."],
 ["sn","Power snatch",[[5,2,68]],"Catch high, then stand tall before you drop it."],
 ["sn","Squat snatch",[[6,2,75]],"Use the hook grip. Reset between reps."],
 ["sn","Squat snatch: build to a heavy single",[[2,2,65],[1,1,75],[1,1,80],[1,1,85],[3,1,78]],"A heavy single for the day, not a max."],
 ["cj","Clean & jerk",[[5,2,75]],"Reset each rep. Jerk of your choice."],
 ["cj","Clean & jerk",[[6,1,84]],"Every rep from the floor, 90 seconds' rest."],
 ["cj","Clean & jerk: heavy singles",[[2,1,85],[3,1,90]],"Miss twice at a weight and you're done for the day."],
 ["cj","Clean & jerk: test",null,""]];
const FRI_OLY=[
 null,null,null,null,null,null,null,null,
 ["sn","Squat snatch",[[5,2,72]]],["sn","Squat snatch",[[6,1,80]]],["sn","Squat snatch: heavy singles",[[2,1,82],[3,1,87]]],["sn","Snatch: test",null]];
const FRI_TECH=[
 "Clean technique, light: tall clean ×3, hang power clean ×3, clean ×2. Build to about 60%. 10 minutes, quality only.",
 "Snatch technique, light: snatch balance 4 × 3 and overhead squat 3 × 5, both easy weights. 10 minutes."];

const PULL=[
 "Strict pull-ups 6 × 3, 2 s pause with chin over the bar, 60–90 s rest (band if the last reps slow down)","Strict pull-ups 5 × 4, 3 s lowering on every rep (band if needed)","Weighted strict pull-up 5 × 3, start around 2.5–5 kg (RPE 7)","Strict pull-ups 3 × 5, bodyweight",
 "Strict chest-to-bar pull-ups 5 × 3","Strict chest-to-bar pull-ups 5 × 4","Weighted strict pull-up 4 × 3 (RPE 8)","Strict pull-ups 3 × 5, bodyweight",
 "Weighted strict pull-up 4 × 2, heavy","Weighted strict pull-up 5 × 1, heavy","Weighted strict pull-up 3 × 1, near your best",null];
const MON=[
 ["EMOM 12","Engine EMOM, rotate each minute: 11 cal row · 10 toes-to-bar · 10 cal bike · 4 sandbag (or D-ball) over shoulder 70 kg","Part 1 of 3. Same EMOM in weeks 5 and 7 with more reps. Finish each minute with 15+ seconds spare. Less than 10 s spare on the bike? Take 1 cal off."],
 ["E2MOM × 6","6 power cleans 60 kg + 6 bar-facing burpees","Finish each set in about 60 seconds."],
 ["EMOM 12","Odd: 12 cal bike · Even: 15 kettlebell swings 24 kg","Unbroken swings. Leave 15–20 seconds' rest each minute."],
 ["EMOM 10","Odd: 10 cal row, easy · Even: 10 air squats + 5 push-ups","Lighter week. Breathe through your nose."],
 ["EMOM 12","Engine EMOM, rotate each minute: 12 cal row · 12 toes-to-bar · 11 cal bike · 5 sandbag (or D-ball) over shoulder 70 kg","Part 2 of 3. More work in the same minute. Still 10+ seconds spare."],
 ["Open rehearsal: 3 × 3 min on, 1 min off","3 power snatches 50 kg · 6 box jump-overs 60 cm, step down · max cal bike for the rest of the 3 minutes","Score: total calories. Treat it like an Open workout: plan your sets before you start, warm up for the movements, write your score down."],
 ["EMOM 12","Engine EMOM, rotate each minute: 13 cal row · 14 toes-to-bar · 12 cal bike · 6 sandbag (or D-ball) over shoulder 70 kg","Part 3 of 3. Compare with weeks 1 and 5: same minutes, more work."],
 ["EMOM 10","Odd: 12 cal bike, easy · Even: 8 toes-to-bar, smooth","Lighter week before the Open. Practise efficient kipping."],
 null,null,null,
 ["Flush","5 minutes easy bike and some hip mobility","Test day. Nothing hard after the lifts."]];
// Open weeks (likely weeks 9–11): the Open workout is released Thursday night UK time and is due Monday, so Monday is Open day.
// If you're not doing the Open that week, do the backup workout instead.
const OPEN_BACKUP={
 9:"EMOM 12, rotate: 12 cal bike · 10 DB box step-overs 22.5 kg · 8 burpees. Steady, same pace start to finish.",
 10:"EMOM 12. Odd: 5 hang power snatches 42.5 kg + 5 lateral burpees · Even: 13 cal row. Snatches unbroken and crisp.",
 11:"4 × 2 min on, 1 min off: 8 thrusters 43 kg, then double-unders for the rest of the 2 minutes (if they break down, keep trying: practice counts). Score: total double-unders."};
const OPEN_NO={9:"27.1",10:"27.2",11:"27.3"};
const halfSets=sch=>sch.map(([s,r,p])=>[Math.max(1,Math.ceil(s/2)),r,p]);
const duPractice=w=>`Double-under practice, 3 min: sets of 10–20, rest as needed (goal: ${w<=4?"20":w<=8?"40":"50+"} unbroken${w<=4?" by week 4":w<=8?" by week 8":""}).`;
const WED=[
 ["For time","Fran: 21-15-9 thrusters 43 kg and pull-ups","Baseline. You'll retest it in week 12, so go hard. Aim under 5 minutes.","time"],
 ["For time, 20 min cap","40 cal row · 30 wall balls 9 kg · 20 power cleans 60 kg · 10 bar muscle-ups · 30 wall balls · 40 cal row","Chipper. Break the cleans early, sets of 5. Muscle-ups in sets of 2–3, or singles: don't get stuck under the bar.","time"],
 ["For time","Grace: 30 clean & jerks, 61 kg","About 65% of your clean & jerk: quick singles, aim for 3–5 minutes.","time"],
 ["AMRAP 20","Cindy: 5 pull-ups, 10 push-ups, 15 air squats","Lighter week. Steady pace, not all-out.","rounds"],
 ["For time","Diane: 21-15-9 deadlifts 102.5 kg and handstand push-ups","Deadlifts in big sets. Aim under 8 minutes.","time"],
 ["4 rounds for time, 25 min cap","Pennywise (from Win Fitness): 40 cal row · 15 DB box step-overs 22.5 kg · 9 ring dips","A grinder. Hold one row pace for all 4 rounds and keep the dips unbroken.","time"],
 ["Open rehearsal: for time, 16 min cap","3 rounds: 15 cal row · 12 chest-to-bar pull-ups · 9 power snatches 50 kg · then 3 rounds: 30 double-unders · 5 bar muscle-ups","Plan it like the Open: hold back on the first row, break the chest-to-bar early (7 + 5), snatches as fast singles. Double-unders breaking down? 3 singles for each one left. Capped? Write CAP + reps done.","time"],
 ["3 rounds for time","Helen: 400 m run, 21 kettlebell swings 24 kg, 12 pull-ups","Lighter week, so a solid pace but not flat out.","time"],
 ["5 rounds for time","DT: 12 deadlifts, 9 hang power cleans, 6 push jerks, 60 kg","Scaled from 70 kg (the Rx) to suit a 95 kg clean & jerk. Unbroken sets if you can.","time"],
 ["For time, 25 min cap","50 cal bike · 40 alternating DB snatches 22.5 kg · 30 toes-to-bar · 20 front squats 60 kg · 10 bar muscle-ups","Long chipper. Pace the bike.","time"],
 ["For time","Elizabeth: 21-15-9 cleans 61 kg and ring dips","Squat or power clean. Fast singles on the cleans.","time"],
 ["For time","Fran retest: 21-15-9 thrusters 43 kg and pull-ups","Beat your week 1 time.","time"]];
const FRI_AER=[
 ["AMRAP 18, steady","12 cal row · 10 box step-ups · 8 kettlebell sumo deadlift high pulls 24 kg · 30 s plank"],
 ["18 min steady row","Rate 20–22, a pace you could talk at the whole way"],
 ["AMRAP 18, steady","15 cal bike · 10 DB push press 2 × 15 kg · 10 walking lunges · 10 hollow rocks"],
 ["20 min easy","10 min row · 10 min bike"],
 ["AMRAP 18, steady","12 cal ski or row · 3 wall walks · 10 goblet squats 24 kg"],
 ["2 × 9 min row, 1 min easy between","Conversation pace, the second block a touch quicker"],
 ["AMRAP 18, steady","10 cal bike · 8 DB box step-ups 15 kg · 5 chest-to-bar pull-ups · 4 burpees over the box"],
 ["3 × 6 min, 1 min easy between","Row, then bike, then run, all at a pace you could talk at"],
 ["AMRAP 15, steady","12 cal row · 2 wall walks · 10 DB thrusters 2 × 12.5 kg"],
 ["15 min steady row","Rate 20–22, a pace you could talk at the whole way"],
 ["AMRAP 18, steady","15 cal bike · 10 alternating DB snatches 15 kg · 10 box step-ups · 5 burpees over the dumbbell"],
 ["8 min easy","Bike or row, nice and light"]];
const TUE=[
 ["Test","2,000 m row for time","Baseline. You'll retest it in week 12. Your 1 km of 3:25.6 points to about 7:20 (1:50 per 500 m): start there and speed up after 1,000 m if you can. Rugby tonight, so 10 min easy bike after.","time"],
 ["9 × 1:40 on, 0:20 off","Row 5 rounds, rest 2 min, then 4 more rounds","Repeat test in weeks 2, 6 and 10: same workout, watch the metres go up. Aim for the same distance every round.","metres"],
 ["4 × 750 m, 2:30 rest","Row at your 2k pace + 3 s per 500 m","Hold the split. The last one is the test.","pace"],
 ["20 min steady row","Conversation pace, rate 20–22","Lighter week.",""],
 ["8 × 300 m, 1:30 rest","Row at your 2k pace − 2 s per 500 m","Fast and sharp: strong legs, quick hands away.","pace"],
 ["9 × 1:40 on, 0:20 off","Row 5 rounds, rest 2 min, then 4 more rounds","Repeat test 2 of 3. Beat your week 2 average.","metres"],
 ["3 × 1,000 m, 3 min rest","Row at your 2k pace + 2 s per 500 m","Long and steady, close to race pace.","pace"],
 ["20 min steady row","Conversation pace, rate 20–22","Lighter week.",""],
 ["4 × 500 m, 2 min rest, then 4 × 250 m, 1 min rest","500s at your 2k pace − 2 s per 500 m (goal pace) · 250s faster","Goal pace is what you'll race in week 12.","pace"],
 ["9 × 1:40 on, 0:20 off","Row 5 rounds, rest 2 min, then 4 more rounds","Repeat test 3 of 3. Your best average yet, two weeks before the 2k.","metres"],
 ["1,000 m, 3 min rest, then 4 × 250 m, 1:30 rest","1,000 m at your 2k pace − 2 s per 500 m · 250s at sprint pace","Sharpen up. Short and fast, then done.","pace"],
 ["Retest","2,000 m row for time","Beat your week 1 time. Then 15 min easy bike.","time"]];const UPPER=[
 ["Strict handstand push-ups 5 × 5 (deficit if easy) · ring dips 3 × 8","Strict handstand push-ups 3 × 5 · ring dips 2 × 8"],
 ["Handstand walk practice 10 min (kick up, hold, take 5–10 steps) · wall-facing handstand holds 3 × 30 s · DB strict press 3 × 10","Handstand walk practice 8 min · wall-facing handstand holds 2 × 20 s · DB strict press 2 × 10"],
 ["Strict handstand push-ups 5 sets, 2 short of failure · bench press 4 × 5 at about 75% of your max (keeps the strength from block 1)","Strict handstand push-ups 2 × 5, easy · ring dips 2 × 8"]];
const ACT=[
 "5 min easy jog or bike · mini-band lateral walks 2 × 10 each way · glute bridges 2 × 12 · dead bugs 2 × 8 · Copenhagen plank 2 × 20 s each side · A-skips 2 × 20 m · 3 × 20 m build-up runs",
 "5 min easy jog or bike · banded monster walks 2 × 10 · single-leg glute bridges 2 × 10 each · side planks 2 × 20 s each · pogo hops 2 × 15 · B-skips 2 × 20 m · 3 × 20 m build-up runs",
 "5 min easy jog or bike · mini-band lateral walks 2 × 10 · hip airplanes 2 × 5 each · Copenhagen plank 2 × 20 s each · pogo hops 2 × 15 · 3 × 10 m acceleration starts · 2 × 20 m build-up runs"];
const AER_NOTE="Aerobic pace: you could speak in short sentences the whole way. Same pace in the last round as the first. Day before the match, so stay fresh.";
const GYM=[
 [["Bar muscle-ups","EMOM 10: 2 bar muscle-ups","Perfect reps: hips to the bar, smooth turnover.",""]],
 [["Bar muscle-ups","EMOM 12: 2 bar muscle-ups","Same quality, two more minutes.",""]],
 [["Bar muscle-ups","EMOM 10: 3 bar muscle-ups","Step off the bar if a rep gets ugly.",""]],
 [["Test","Max unbroken bar muscle-ups","Two attempts, 5 minutes apart. Then 3 × 10 easy toes-to-bar.","reps"]],
 [["Toes-to-bar","EMOM 10: 10 toes-to-bar","Tight kip. Feet together.",""]],
 [["Toes-to-bar","EMOM 12. Odd: 12 toes-to-bar · Even: 3 bar muscle-ups","Keeps the muscle-ups ticking over.",""]],
 [["Toes-to-bar","Every 90 seconds × 8: 15 toes-to-bar","Break once at most.",""]],
 [["Test","Max unbroken toes-to-bar","One attempt. Then EMOM 6: 3 bar muscle-ups.","reps"]],
 [["Ring muscle-up drills","False-grip ring rows 2 × 8 · low-ring transitions 3 × 5, then every 2 minutes × 4: 5 bar muscle-ups","Learn the false grip and the fast turnover.",""]],
 [["Ring muscle-ups","EMOM 8: 1 ring muscle-up (or 2 banded transitions), then 4 × 4 bar muscle-ups","Big kip, pull the rings to your ribs.",""]],
 [["Ring muscle-ups","EMOM 10: 1 ring muscle-up + 2 bar muscle-ups","Stay in control at the top.",""]],
 [["Test","Max unbroken bar muscle-ups","One attempt. Compare with week 4.","reps"],["Test","Max unbroken toes-to-bar","One attempt. Compare with week 8.","reps"],["Ring muscle-ups","Max ring muscle-ups in 5 minutes","See how far you've come.","reps"]]];
const WU={
 mon:"3 min easy row, then 2 rounds: 10 air squats, 10 PVC pass-throughs, 5 inchworms, 10 banded pull-aparts. Plyos for rugby: 3 × 3 broad jumps and 3 × 3 lateral bounds each side, full recovery. Empty-bar complex for today's lift × 3.",
 tue:"3 min easy row, then 2 rounds: 10 scap pull-ups, 10 push-ups, 10 PVC pass-throughs, 20 s handstand hold, 10 banded face pulls.",
 wed:"Before the workout, do one easy round of it at the pace you plan to hold. 3 min easy bike, then 2 rounds: 10 push-ups, 10 scap pull-ups, 10 banded pull-aparts, 10 lunges. Build up on the press.",
 fri:"3 min easy row or bike, then 2 rounds: 10 kip swings, 5 hollow-to-arch rocks, 10 PVC pass-throughs, 5 empty-bar snatch or clean drills."};
const CD="5 min easy walk or bike, then stretch hips, hamstrings and lats.";
const CD_MON="10 min easy bike to flush the legs, then stretch quads, hips and hamstrings.";

const blockOf=w=>Math.ceil(w/4), wib=w=>(w-1)%4;
function strPiece(k,lift,title,sch,note){return {k,t:"str",lift,title,sch,note,test:!sch}}
function txt(k,kind,fmt,title,lines,note,score){return {k,t:"txt",kind,fmt,title,lines,note,score}}
function session(w,d){
 const b=blockOf(w),i=wib(w),P=[];
 if(d==="mon"){
  P.push(txt("wu","Warm-up","","Warm-up",[WU.mon+(w<12?" "+duPractice(w):"")]));
  if(OPEN_BACKUP[w]){
   // Open Monday: the Open workout first while fresh, then the lifts at half the sets
   P.push(txt("met","Metcon","CrossFit Open "+OPEN_NO[w],"",[`Do this week's Open workout (${OPEN_NO[w]}). It comes out on Thursday night UK time and must be submitted by Monday. Not doing the Open, or not this week? Do this instead: ${OPEN_BACKUP[w]}`],"Warm up for the exact movements, plan your sets before you start, and pace the first minutes like you practised in weeks 6 and 7. Dates move a little each year: check games.crossfit.com and swap Mondays if needed. Rest 10 minutes before the lifts.","score"));
   const o=OLY[w-1];P.push(strPiece("oly",o[0],o[1],halfSets(o[2]),"Half the usual sets after the Open workout. Legs or grip shot? Skip it today."));
   const s=SQ_PEAK[i];P.push(strPiece("sq","bs",LIFTS.bs,halfSets(s),"Half the usual sets. Same weights."));
   P.push(txt("cd","Cool-down","","Cool-down",[CD_MON]));
   return P;
  }
  const o=OLY[w-1];P.push(strPiece("oly",o[0],o[1],o[2],o[3]));
  if(i===3&&b<3){const c=strPiece("sq","bs","Back squat check-in: EMOM 6",[[6,6,65]],b===1?"6 reps every minute for 6 minutes. Week 8 repeats it, so note how the last set felt.":"Same as week 4. Go to 67.5% if week 4 felt easy. Reps should look sharper than last time.");c.min=10;P.push(c)}else{
  const sq=b===2?"fs":"bs",sch=b<3?WAVE[i]:SQ_PEAK[i];
  P.push(strPiece("sq",sq,LIFTS[sq]+(sch?"":": test"),sch,b===3?"Heaviest squats of the programme. 3 minutes' rest.":"2–3 minutes' rest between sets."))}

  const m=MON[w-1];P.push(txt("met","Metcon",m[0],"",[m[1]],m[2]+(w<12?" Legs worked, not wrecked: tomorrow is a double day.":""),w===12?"":"score"));
 }
 if(d==="wed"){
  P.push(txt("wu","Warm-up","","Warm-up",[WU.wed+(w<12?" "+duPractice(w):"")]));
  const pr=["bp","sp","pp"][b-1],sch=b<3?WAVE[i]:PP_PEAK[i];
  P.push(strPiece("pr",pr,LIFTS[pr]+(sch?"":": test"),sch,"2 minutes' rest between sets."));
  if(DL_WED[w]){const x=DL_WED[w];P.push(strPiece("dl","dl",x[0],x[1],x[2]))}
  const m=WED[w-1];P.push(txt("met","Metcon",m[0],"",[m[1]],m[2],m[3]));
  if(WED_PLUS[w]!=null){const x=PLUS[WED_PLUS[w]];P.push(txt("plus","Accessory",x[0],"",[x[1]],x[2],""))}
 }
 if(d==="tue"){
  P.push(txt("wu","Warm-up","","Warm-up",[WU.tue]));
  if(PULL[w-1])P.push(txt("pull","Pull strength","","",[PULL[w-1]],"Superset with the upper-body work: pull, then push, 90 seconds' rest.","kg"));
  P.push(txt("upper","Upper strength","","",[UPPER[b-1][i===3?1:0]],"",""));
  const t=TUE[w-1];P.push(txt("met","Rowing",t[0],"",[t[1]],t[2]+(t[3]==="pace"||t[3]==="metres"?" Stop rule: if your split drifts 3+ seconds per 500 m off target, stop the intervals. No junk metres.":t[3]==="time"?" No music: pace off your breathing, like on race day.":""),t[3]));
 }
 if(d==="thu"){
  P.push(txt("act","Activation","Before rugby","",[ACT[b-1]],"About 12–15 minutes in the changing room or on the pitch. Wakes things up without tiring you.",""));
  return P;
 }
 if(d==="fri"){
  P.push(txt("wu","Warm-up","","Warm-up",[WU.fri+(w<12?" "+duPractice(w):"")]));
  const fo=FRI_OLY[w-1];
  if(fo)P.push(strPiece("oly2",fo[0],fo[1],fo[2],"Day before the match: stop if it feels slow. Legs heavy? Move this to Sunday."));
  else P.push(txt("tech","Technique","","",[FRI_TECH[b-1]]));
  GYM[w-1].forEach((g,j)=>P.push(txt("gym"+(j||""),"Gymnastics",g[0],"",[g[1]],g[2],g[3])));
  const a=FRI_AER[w-1];P.push(txt("aer","Aerobic",a[0],"",[a[1]],AER_NOTE,"rounds"));
 }
 P.push(txt("cd","Cool-down","","Cool-down",[d==="mon"?CD_MON:CD]));
 return P;
}
// Wednesday hinge: Monday is squat day, so the deadlift lives here (never heavy squats and deadlifts on the same day).
// Skipped in weeks whose workout is already hinge-heavy or long: 5 (Diane), 6 (Pennywise), 9 (DT), 10 (25 min chipper).
const DL_WED={
 1:["Deadlift",[[4,5,70]],"Smooth reps, bar close. Leave 2 reps in the tank: rugby tomorrow."],
 2:["Deadlift",[[3,5,75]],"Same set-up every rep. Leave 2 in the tank."],
 3:["Deadlift",[[4,3,80]],"Heaviest pulls of block 1. Reset each rep, no bouncing."],
 4:["Deadlift",[[3,5,60]],"Lighter week: fast and crisp."],
 7:["Romanian deadlift",[[3,8,55]],"For your hamstrings, rugby's most common injury. Slow down (3 s), soft knees, stop when your back wants to round."],
 8:["Romanian deadlift",[[3,8,50]],"Lighter week. Feel the hamstrings stretch."],
 11:["Deadlift",[[1,3,85],[2,2,90]],"Heavy, but leave one rep in the tank. The Open is still on."],
 12:["Deadlift: build to a heavy single",[[1,2,80],[1,1,88],[1,1,93]],"Moving fast at 93%? Try a new best, one attempt only. It shows on your PR wall."]};
const PLUS=[
 ["3 rounds, not for time","8 rear-foot-elevated split squats each leg (dumbbells, moderate) · 30 m front-rack kettlebell carry 2 × 24 kg · 20 s L-sit hold","Single-leg strength for rugby: same weight both legs, weaker leg first."],
 ["10 min skill","Handstand walk or kick-up practice, then 3 × 5 strict toes-to-bar","Quality reps only."],
 ["3 rounds, not for time","10 DB rows each arm · 8 reverse lunges each leg (dumbbells) · 30 s side plank each side","Upper back, single leg and trunk, not a workout."],
 ["Superset, 4 rounds","8 Pendlay rows (bar back to the floor every rep) · 10 hanging leg raises","From your gym book. Strict, no swinging."],
 ["Superset, 4 rounds","8 incline DB rows 25 kg, 2 s hold at the top · max bar dips, stop 2 short of failure","From your gym book. Go above 25 kg if all 8 reps are clean."],
 ["For time, then core","40 push presses at 45 kg (half your bodyweight), then 3 rounds: 20 s straight-arm hold or ski · 10 leg raises · 1 min high plank","From your gym book: you did 40 at 40 kg in 2:48. Beat it with more weight."]];
const WED_PLUS={1:0,3:3,5:2,8:1,9:4,11:5,12:1};
const MON_MIN=[12,12,12,10,12,12,12,10,20,20,20,5];
const TUE_MIN=[17,20,21,20,21,20,20,20,22,20,16,22];
const WED_MIN=[7,20,7,20,10,25,16,14,14,25,10,7];
const GYM_MIN=[10,12,10,10,10,12,12,10,16,14,10,15];
const FRI_AER_MIN=[18,18,18,20,18,19,18,20,15,15,18,8];
function pieceMin(w,d,p){const i=wib(w);if(p.min)return p.min;if(p.k==="wu"&&d==="mon")return w===12?8:13;
 if(p.k==="wu")return w<12&&d==="wed"?11:d==="fri"?9:8;if(p.k==="cd")return 5;
 if(p.t==="str"){if(p.test)return 18;return p.sch.reduce((a,r)=>a+r[0],0)*(p.k==="sq"||p.k==="pr"?2.5:2)}
 if(p.k==="tech")return 10;if(p.k==="act")return 15;
 if(p.k==="pull")return i===3?4:6;if(p.k==="upper")return w===12?6:(i===3?4:6);
 if(p.k==="plus")return w===12?8:10;
 if(p.k==="met")return ({mon:MON_MIN,tue:TUE_MIN,wed:WED_MIN})[d][w-1];
 if(p.k==="gym")return GYM_MIN[w-1];if(p.k==="aer")return FRI_AER_MIN[w-1];return 0}
const sessMin=(w,d)=>session(w,d).reduce((a,p)=>a+pieceMin(w,d,p),0);
const TRAIN={0:"mon",1:"tue",2:"wed",3:"thu",4:"fri"};
const RUGBY={5:["Match day","Eat well the night before. Good luck."],6:["Rest day","No training. A walk and a stretch if you're stiff from the match, and eat well."]};
const PURPOSE={mon:"Purpose: stronger legs and a leg-heavy engine",tue:"Purpose: pulling strength and your 2k engine",wed:"Purpose: pressing strength and one big test of fitness",thu:"Purpose: switch on before rugby",fri:"Purpose: skill and aerobic base, fresh for the match"};
const DAYNOTE={tue:"Morning session · rugby training tonight",thu:"Rugby training tonight · no extra session"};
function weekLabel(w){const b=blockOf(w),i=wib(w);if(w===12)return "Test week";if(i===3)return "Lighter week + check-in";return ["Base","Build","Heavy"][i]+" week"}
function squatPct(w){const b=blockOf(w),i=wib(w);if(i===3&&b<3)return 65;const s=b<3?WAVE[i]:SQ_PEAK[i];return s?Math.max(...s.map(x=>x[2])):100}
