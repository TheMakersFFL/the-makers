// Makers Week 13 factual rollover; forecasts remain provisional until Phase 3.
(function(){'use strict';
const Y=window.MAKERS_2026;
if(!Y||+Y.week!==13||+Y.collectorStatus?.targetWeek!==13)return;
const I=[...(window.MAKERS_WEEKLY_IMPORTS||[])].reverse().find(x=>+x.targetWeek===13&&+x.completedWeek===12);
if(!I)return;
Y.weekly=Y.weekly||{};
if(Y.weekly['12']){Y.weekly['12'].status='FINAL';Y.weekly['12'].collectorFinalizedAt=I.capturedAt;}
if(Y.weekly['13']){Y.weekly['13'].status=Y.predictionSnapshots?.['13']?.locked?'WEDNESDAY PREVIEW · PICKS LOCKED':'WEDNESDAY PREVIEW · PROVISIONAL';Y.weekly['13'].collectorUpdatedAt=I.capturedAt;}
Y.previousModelSnapshot=Y.week12ModelSnapshot;
Y.modelPendingWeek=Y.predictionSnapshots?.['13']?.locked?null:13;
Y.lastUpdated='December 2, 2026 · Week 13 post-waiver collector';
Y.topAvailable=(I.data.availablePlayers||[]).map(p=>({...p,
 position:p.position||p.pos||'',recent:p.recent??p.points??'—',faabSuggestion:p.faabSuggestion||''
}));
const standings=new Map((I.data.standings||[]).map(row=>[row.team,row]));
Y.standings=(Y.standings||[]).map(row=>({...row,clinchedPlayoff:standings.get(row.team)?.clinchedPlayoff===true}));
})();
