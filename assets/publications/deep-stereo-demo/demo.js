/* Displays precomputed Python outputs. No stereo/CRF solver runs here. */
(()=>{
  'use strict';
  const root=document.getElementById('deep-stereo-demo');
  if(!root)return;
  const element=selector=>root.querySelector(selector);
  const live=element('[data-stereo-live]');
  const fallback=element('[data-stereo-fallback]');
  const mode=element('[data-stereo-mode]');
  const slider=element('[data-stereo-stage]');
  const palettes=[[26,22,75],[47,86,153],[25,155,153],[124,203,117],[251,232,99]];
  function color(value,maximum){
    const n=Math.max(0,Math.min(1,value/maximum))*(palettes.length-1);
    const a=Math.min(palettes.length-2,Math.floor(n)),f=n-a;
    return palettes[a].map((v,c)=>Math.round(v+(palettes[a+1][c]-v)*f));
  }
  function verify(data){
    if(data.preset!=='calibrated')throw Error('Unexpected CRF preset');
    const {width,height,maximum_disparity:maximum,visible_pixels:visible}=data;
    if(!Number.isInteger(width)||!Number.isInteger(height)||width<1||height<1||width*height>1e6||!Number.isFinite(maximum)||maximum<=0)throw Error('Invalid dimensions');
    const n=width*height;
    for(const name of ['left_rgb','right_rgb'])if(!Array.isArray(data[name])||data[name].length!==n*3||!data[name].every(v=>Number.isInteger(v)&&v>=0&&v<=255))throw Error('Invalid RGB');
    if(!Array.isArray(data.truth)||data.truth.length!==n||!data.truth.every(v=>Number.isInteger(v)&&v>=-1&&v<=maximum))throw Error('Invalid truth');
    if(!Number.isInteger(visible)||visible!==data.truth.filter(v=>v>=0).length||visible<1)throw Error('Invalid visible count');
    for(const name of ['spatial','bilateral']){
      const stages=data.stages?.[name];
      if(!Array.isArray(stages)||!stages.length||stages[0].iteration!==0)throw Error('Missing stages');
      let previous=-1;
      for(const stage of stages){
        if(!Number.isInteger(stage.iteration)||stage.iteration<=previous)throw Error('Invalid iteration');
        previous=stage.iteration;
        if(!Array.isArray(stage.disparity)||stage.disparity.length!==n||!stage.disparity.every(v=>Number.isInteger(v)&&v>=0&&v<=maximum))throw Error('Invalid disparity');
        const m=stage.metrics;
        if(!m||!Number.isFinite(m.mean_absolute_error_pixels)||m.mean_absolute_error_pixels<0)throw Error('Invalid MAE');
        let error=0,bad1=0,bad3=0;
        for(let i=0;i<n;i++)if(data.truth[i]>=0){
          const difference=Math.abs(stage.disparity[i]-data.truth[i]);
          error+=difference;
          if(difference>1)bad1++;
          if(difference>3)bad3++;
        }
        const validRate=(count,percent,expected)=>count===expected&&Number.isFinite(percent)&&Math.abs(100*count/visible-percent)<=1e-9;
        if(Math.abs(error/visible-m.mean_absolute_error_pixels)>1e-9||
           !validRate(m.bad_1_pixels,m.bad_1_percent,bad1)||
           !validRate(m.bad_3_pixels,m.bad_3_percent,bad3))throw Error('Metrics do not match disparity arrays');
      }
    }
    return data;
  }
  function paint(canvas,data,values,rgb=false){
    canvas.width=data.width;canvas.height=data.height;
    const context=canvas.getContext('2d');
    if(!context)throw Error('Canvas unavailable');
    const bitmap=context.createImageData(data.width,data.height);
    for(let i=0;i<data.width*data.height;i++){
      const sample=rgb?values.slice(i*3,i*3+3):(data.truth[i]<0?[52,56,65]:color(values[i],data.maximum_disparity));
      bitmap.data.set([...sample,255],i*4);
    }
    context.putImageData(bitmap,0,0);
  }
  fetch(root.dataset.comparison,{credentials:'same-origin'})
    .then(response=>{if(!response.ok)throw Error('Comparison unavailable');return response.json();})
    .then(verify)
    .then(data=>{
      const canvas=name=>element(`[data-stereo-canvas="${name}"]`);
      paint(canvas('left'),data,data.left_rgb,true);paint(canvas('right'),data,data.right_rgb,true);
      paint(canvas('truth'),data,data.truth);
      element('[data-stereo-maximum]').textContent=`${data.maximum_disparity} px`;
      const px=value=>`${value.toFixed(3)} px`;
      function draw(){
        const stages=data.stages[mode.value];
        slider.max=String(stages.length-1);
        const index=Math.min(stages.length-1,Math.max(0,Number(slider.value)||0));
        slider.value=String(index);
        const stage=stages[index],local=stages[0],m=stage.metrics;
        const name=mode.value==='bilateral'?'Edge-aware':'Spatial';
        paint(canvas('local'),data,local.disparity);paint(canvas('filtered'),data,stage.disparity);
        element('[data-stereo-iteration]').textContent=String(stage.iteration);
        slider.setAttribute('aria-valuetext',`Saved iteration ${stage.iteration}`);
        element('[data-stereo-result-caption]').textContent=`${name} · iteration ${stage.iteration}`;
        canvas('filtered').setAttribute('aria-label',`${name} filtered disparity at saved iteration ${stage.iteration}`);
        element('[data-stereo-local-mae]').textContent=px(local.metrics.mean_absolute_error_pixels);
        element('[data-stereo-result-mae]').textContent=px(m.mean_absolute_error_pixels);
        element('[data-stereo-bad]').textContent=`${m.bad_1_percent.toFixed(2)}%`;
        element('[data-stereo-bad3]').textContent=`${m.bad_3_percent.toFixed(2)}%`;
        element('[data-stereo-status]').textContent=`${name} filtering, saved iteration ${stage.iteration}. ${m.bad_1_pixels.toLocaleString()} of ${data.visible_pixels.toLocaleString()} visible pixels have error over 1 px. MAE is the mean absolute disparity error.`;
      }
      slider.max=String(data.stages[mode.value].length-1);
      slider.value=slider.max;
      draw();
      mode.addEventListener('change',draw);slider.addEventListener('input',draw);
      live.hidden=false;fallback.hidden=true;
    })
    .catch(()=>{live.hidden=true;fallback.hidden=false;});
})();
