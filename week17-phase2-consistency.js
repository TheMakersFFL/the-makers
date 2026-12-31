// Makers Week 17 factual rollover; forecasts remain provisional until Phase 3.
(function(){'use strict';
const Y=window.MAKERS_2026;
if(!Y||+Y.week!==17||+Y.collectorStatus?.targetWeek!==17)return;
const I=[...(window.MAKERS_WEEKLY_IMPORTS||[])].reverse().find(x=>+x.targetWeek===17&&+x.completedWeek===16);
if(!I)return;
Y.weekly=Y.weekly||{};
Y.collectorStatus.timing='Wednesday, December 30 · post-waiver';
Y.waiverPriorityAsOf='December 16';
if(!Y.predictionSnapshots[17]?.locked){Object.assign(Y.predictionSnapshots[17],{phase:'WEDNESDAY FORECAST',source:'December 30 post-waiver Yahoo collector + Makers Power Blend v1'})}

if(Y.weekly['16']){Y.weekly['16'].status='FINAL';Y.weekly['16'].collectorFinalizedAt=I.capturedAt;}
if(Y.weekly['17']){Y.weekly['17'].status=Y.predictionSnapshots?.['17']?.locked?'WEDNESDAY PREVIEW · PICKS LOCKED':'WEDNESDAY PREVIEW · PROVISIONAL';Y.weekly['17'].collectorUpdatedAt=I.capturedAt;}
Y.weekly['17'].finished=Y.standings.filter(t=>!Y.liveMatchupProjections.some(m=>m.teamA===t.team||m.teamB===t.team)).map(t=>t.team);
Y.previousModelSnapshot=Y.week16ModelSnapshot;
Y.modelPendingWeek=Y.predictionSnapshots?.['17']?.locked?null:17;
Y.lastUpdated='December 30, 2026 · Week 17 Wednesday post-waiver snapshot';
Y.topAvailable=(I.data.availablePlayers||[]).map(p=>({...p,
 position:p.position||p.pos||'',recent:p.recent??p.points??'—',faabSuggestion:p.faabSuggestion||''
}));
const standings=new Map((I.data.standings||[]).map(row=>[row.team,row]));
Y.standings=(Y.standings||[]).map(row=>({...row,clinchedPlayoff:row.rank<=6,clinchedBye:row.rank<=2,waiverPriority:standings.get(row.team).waiverPriority,faab:standings.get(row.team).faab}));
})();
