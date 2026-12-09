// Makers Week 14 factual rollover; forecasts remain provisional until Phase 3.
(function(){'use strict';
const Y=window.MAKERS_2026;
if(!Y||+Y.week!==14||+Y.collectorStatus?.targetWeek!==14)return;
const I=[...(window.MAKERS_WEEKLY_IMPORTS||[])].reverse().find(x=>+x.targetWeek===14&&+x.completedWeek===13);
if(!I)return;
Y.weekly=Y.weekly||{};
if(Y.weekly['13']){Y.weekly['13'].status='FINAL';Y.weekly['13'].collectorFinalizedAt=I.capturedAt;}
if(Y.weekly['14']){Y.weekly['14'].status=Y.predictionSnapshots?.['14']?.locked?'WEDNESDAY PREVIEW · PICKS LOCKED':'WEDNESDAY PREVIEW · PROVISIONAL';Y.weekly['14'].collectorUpdatedAt=I.capturedAt;}
Y.previousModelSnapshot=Y.week13ModelSnapshot;
Y.modelPendingWeek=Y.predictionSnapshots?.['14']?.locked?null:14;
Y.lastUpdated='December 9, 2026 · Week 14 post-waiver collector';
Y.topAvailable=(I.data.availablePlayers||[]).map(p=>({...p,
 position:p.position||p.pos||'',recent:p.recent??p.points??'—',faabSuggestion:p.faabSuggestion||''
}));
const standings=new Map((I.data.standings||[]).map(row=>[row.team,row]));
Y.standings=(Y.standings||[]).map(row=>({...row,clinchedPlayoff:standings.get(row.team)?.clinchedPlayoff===true}));
})();
