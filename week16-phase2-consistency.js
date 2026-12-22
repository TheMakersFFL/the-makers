// Makers Week 16 factual rollover; forecasts remain provisional until Phase 3.
(function(){'use strict';
const Y=window.MAKERS_2026;
if(!Y||+Y.week!==16||+Y.collectorStatus?.targetWeek!==16)return;
const I=[...(window.MAKERS_WEEKLY_IMPORTS||[])].reverse().find(x=>+x.targetWeek===16&&+x.completedWeek===15);
if(!I)return;
Y.weekly=Y.weekly||{};
Y.collectorStatus.timing='Tuesday, December 22 · pre-waiver';
Y.waiverPriorityAsOf='December 16';
if(!Y.predictionSnapshots[16]?.locked){Object.assign(Y.predictionSnapshots[16],{phase:'TUESDAY FORECAST',source:'December 22 pre-waiver Yahoo collector + Makers Power Blend v1'})}

if(Y.weekly['15']){Y.weekly['15'].status='FINAL';Y.weekly['15'].collectorFinalizedAt=I.capturedAt;}
if(Y.weekly['16']){Y.weekly['16'].status=Y.predictionSnapshots?.['16']?.locked?'TUESDAY PREVIEW · PICKS LOCKED':'TUESDAY PREVIEW · PROVISIONAL';Y.weekly['16'].collectorUpdatedAt=I.capturedAt;}
Y.previousModelSnapshot=Y.week15ModelSnapshot;
Y.modelPendingWeek=Y.predictionSnapshots?.['16']?.locked?null:16;
Y.lastUpdated='December 22, 2026 · Week 16 Tuesday pre-waiver snapshot';
Y.topAvailable=(I.data.availablePlayers||[]).map(p=>({...p,
 position:p.position||p.pos||'',recent:p.recent??p.points??'—',faabSuggestion:p.faabSuggestion||''
}));
const standings=new Map((I.data.standings||[]).map(row=>[row.team,row]));
Y.standings=(Y.standings||[]).map(row=>({...row,clinchedPlayoff:row.rank<=6,clinchedBye:row.rank<=2,waiverPriority:standings.get(row.team).waiverPriority,faab:standings.get(row.team).faab}));
})();
