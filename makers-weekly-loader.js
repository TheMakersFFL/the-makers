(function(){
  'use strict';
  const bust='makers-20261230-w17p5';
  const asset=file=>file+(file.includes('?')?'&':'?')+'v='+bust;
  const preload=file=>{
    const link=document.createElement('link');
    link.rel='preload';
    link.as='script';
    link.href=asset(file);
    document.head.appendChild(link);
  };
  const load=file=>new Promise((resolve,reject)=>{
    const s=document.createElement('script');
    s.src=asset(file);
    s.onload=resolve;
    s.onerror=()=>reject(new Error('Failed to load '+file));
    document.head.appendChild(s);
  });
  // Visit one route-specific list twice. Resource hints fetch in parallel.
  // Only the script pass runs code, in order, with the original failure handling.
  async function visit(load,execute){
      await load('season-2026.js');
      if(execute){
        const season=window.MAKERS_2026||{};
        window.MAKERS_DRAFT_RANKINGS=JSON.parse(JSON.stringify(season.draftRankings||season.powerRankings||[]));
      }
      await load('weekly-import.js');
      await load('week4-import.js');
      await load('week4-rosters-a.js');
      await load('week4-rosters-b.js');
      await load('week4-completed-a.js');
      await load('week4-completed-b.js');
      await load('week4-transactions.js');
      await load('week4-faab.js');
      await load('week4-available-a.js');
      await load('week4-available-b.js');
      await load('week5-import.js');
      await load('week5-rosters.js');
      await load('week5-completed.js');
      await load('week5-transactions.js');
      await load('week5-available.js');
      await load('week6-import.js');
      await load('week6-rosters.js');
      await load('week6-completed.js');
      await load('week6-transactions.js');
      await load('week6-available.js');
      await load('week7-import.js');
      await load('week7-rosters.js');
      await load('week7-completed.js');
      await load('week7-transactions.js');
      await load('week7-available.js');
      await load('week8-import.js');
      await load('week8-rosters.js');
      await load('week8-completed.js');
      await load('week8-transactions.js');
      await load('week8-available.js');
      await load('week9-import.js');
      await load('week9-rosters.js');
      await load('week9-completed.js');
      await load('week9-transactions.js');
      await load('week9-available.js');
      await load('week10-import.js');
      await load('week10-rosters.js');
      await load('week10-completed.js');
      await load('week10-transactions.js');
      await load('week10-available.js');
      await load('week11-import.js');
      await load('week11-rosters.js');
      await load('week11-completed.js');
      await load('week11-transactions.js');
      await load('week11-available.js');
      await load('week12-import.js');
      await load('week12-rosters.js');
      await load('week12-completed.js');
      await load('week12-transactions.js');
      await load('week12-available.js');
      await load('week13-import.js');
      await load('week13-rosters.js');
      await load('week13-completed.js');
      await load('week13-transactions.js');
      await load('week13-available.js');
      await load('week14-import.js');
      await load('week14-rosters.js');
      await load('week14-completed.js');
      await load('week14-transactions.js');
      await load('week14-available.js');
      await load('week15-import.js');
      await load('week15-rosters.js');
      await load('week15-completed.js');
      await load('week15-transactions.js');
      await load('week15-available.js');
      await load('week16-import.js');
      await load('week16-rosters.js');
      await load('week16-completed.js');
      await load('week16-transactions.js');
      await load('week16-available.js');
      await load('week17-import.js');
      await load('week17-rosters.js');
      await load('week17-completed.js');
      await load('week17-transactions.js');
      await load('week17-available.js');
      await load('makers-weekly-sync.js');
      await load('week3-prediction-lock.js');
      await load('makers-engine.js');
      await load('week4-models.js');
      await load('week5-models.js');
      await load('week6-models.js');
      await load('week4-editorial.js');
      await load('week5-editorial.js');
      await load('week5-phase5-consistency.js');
      await load('week7-models.js');
      await load('week6-editorial.js');
      await load('week7-phase2-consistency.js');
      await load('week7-editorial.js');
      await load('week8-phase2-consistency.js');
      await load('week8-models.js');
      await load('week8-editorial.js');
      await load('week9-phase2-consistency.js');
      await load('week9-models.js');
      await load('week9-editorial.js');
      await load('week10-history-preservation.js');
      await load('week10-phase2-consistency.js');
      await load('week10-models.js');
      await load('week10-editorial.js');
      await load('week11-history-preservation.js');
      await load('week11-phase2-consistency.js');
      await load('week11-models.js');
      await load('week11-editorial.js');
      await load('week12-history-preservation.js');
      await load('week12-phase2-consistency.js');
      await load('week12-models.js');
      await load('week12-editorial.js');
      await load('week13-history-preservation.js');
      await load('week13-phase2-consistency.js');
      await load('week13-models.js');
      await load('week13-editorial.js');
      await load('week14-history-preservation.js');
      await load('week14-phase2-consistency.js');
      await load('week14-models.js');
      await load('week14-editorial.js');
      await load('week15-history-preservation.js');
      await load('week15-phase2-consistency.js');
      await load('week15-models.js');
      await load('week15-editorial.js');
      await load('week16-history-preservation.js');
      await load('week16-phase2-consistency.js');
      await load('week16-models.js');
      await load('week16-editorial.js');
      await load('week17-history-preservation.js');
      await load('week17-phase2-consistency.js');
      await load('week17-models.js');
      await load('week17-editorial.js');
      await load('league-analytics.js');
      if((document.body.dataset.page||'')==='waivers'){
        await load('api-config.js');
        await load('waiver-model.js');
      }
      await load('live.js');
      await load('site.js');
  }
  (async()=>{
    const status=document.createElement('div');
    status.className='makers-loading';
    status.setAttribute('role','status');
    status.innerHTML='<b>The Makers</b><span>Loading the league archive…</span>';
    document.body.appendChild(status);
    try{
      if(document.createElement('link').relList?.supports?.('preload')){
        await visit(preload,false).catch(()=>{});
      }
      await visit(load,true);
    }catch(err){
      status.remove();
      console.error('Makers weekly loader failed',err);
      document.body.insertAdjacentHTML('beforeend','<div class="notice"><b>Site update failed to load.</b> Refresh the page to retry.</div>');
    }
  })();
})();
