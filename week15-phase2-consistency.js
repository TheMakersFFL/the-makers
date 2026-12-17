// Makers Week 15 factual rollover; forecasts remain provisional until Phase 3.
(function(){'use strict';
const Y=window.MAKERS_2026;
if(!Y||+Y.week!==15||+Y.collectorStatus?.targetWeek!==15)return;
const I=[...(window.MAKERS_WEEKLY_IMPORTS||[])].reverse().find(x=>+x.targetWeek===15&&+x.completedWeek===14);
if(!I)return;
Y.weekly=Y.weekly||{};
if(Y.weekly['14']){Y.weekly['14'].status='FINAL';Y.weekly['14'].collectorFinalizedAt=I.capturedAt;}
if(Y.weekly['15']){Y.weekly['15'].status=Y.predictionSnapshots?.['15']?.locked?'WEDNESDAY PREVIEW · PICKS LOCKED':'WEDNESDAY PREVIEW · PROVISIONAL';Y.weekly['15'].collectorUpdatedAt=I.capturedAt;}
Y.previousModelSnapshot=Y.week14ModelSnapshot;
Y.modelPendingWeek=Y.predictionSnapshots?.['15']?.locked?null:15;
Y.lastUpdated='December 16, 2026 · Week 15 post-waiver collector';
Y.topAvailable=(I.data.availablePlayers||[]).map(p=>({...p,
 position:p.position||p.pos||'',recent:p.recent??p.points??'—',faabSuggestion:p.faabSuggestion||''
}));
const standings=new Map((I.data.standings||[]).map(row=>[row.team,row]));
Y.standings=(Y.standings||[]).map(row=>({...row,clinchedPlayoff:row.rank<=6,clinchedBye:row.rank<=2,waiverPriority:standings.get(row.team).waiverPriority,faab:standings.get(row.team).faab}));
})();
