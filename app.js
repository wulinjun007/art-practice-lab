'use strict';
const fields=['price','cost','fees','hours'];
function calculate(){
  const nums=fields.map(id=>Number(document.getElementById(id).value));
  const empty=fields.some(id=>document.getElementById(id).value.trim()==='');
  const invalid=empty||nums.some(n=>!Number.isFinite(n)||n<0);
  const [price,cost,fees,hours]=nums;
  const remainder=price-cost-fees;
  const money=n=>'¥'+new Intl.NumberFormat('zh-CN',{maximumFractionDigits:2}).format(n);
  document.getElementById('remaining').textContent=invalid?'—':money(remainder);
  document.getElementById('hourly').textContent=invalid||hours<=0?'—':money(remainder/hours);
  document.getElementById('calcStatus').textContent=invalid?'请填写所有非负数字。':hours<=0?'工时必须大于零，才能计算每小时余额。':remainder<0?'变动成本超过售价；尚未扣除人工、所得税和固定成本。':'尚未扣除所得税、固定成本和未计入工时的获客成本。';
  const total=invalid?0:Math.max(price,cost+fees);
  const shares=total>0?[cost/total,fees/total,Math.max(remainder,0)/total]:[0,0,0];
  ['barCost','barFees','barBalance'].forEach((id,i)=>{document.getElementById(id).style.width=(shares[i]*100)+'%'});
  document.getElementById('barNote').textContent=invalid?'请填写非负数字后查看金额构成。':total===0?'售价及成本均为零，暂无金额构成。':remainder<0?'直接费用高于售价 '+money(-remainder)+'；图带按直接费用合计缩放。':'图带按售价构成显示；余额尚未扣除人工及固定成本。';
}
fields.forEach(id=>document.getElementById(id).addEventListener('input',calculate));
const branches={
 normal:{steps:['脱敏需求','授权检查','AI 整理草稿','人工审阅','客户确认'],detail:'人检查用途、授权、范围与预算；AI 草稿只供参考，客户确认后才进入创作。'},
 timeout:{steps:['脱敏需求','保存输入与版本','模型超时','人工选择重试','从检查点继续'],detail:'设计目标：记录任务编号与已确认产物，限制重试并提示人工处理。能否恢复取决于实际工具与配置，本页面没有执行。'},
 return:{steps:['生成候选','人工审阅','记录退回原因','修改指定版本','重新审阅'],detail:'设计目标：保留先前版本与退回意见，只重做被退回的步骤；本页面仅是示意，尚未连接版本存储。'}
};
function selectBranch(name,animate=false){const branch=branches[name];document.getElementById('flow').replaceChildren(...branch.steps.map(step=>{let e=document.createElement('span');e.textContent=step;if(animate)e.classList.add('step-enter');return e}));document.getElementById('flowDetail').textContent=branch.detail;document.querySelectorAll('[data-branch]').forEach(button=>{let selected=button.dataset.branch===name;button.classList.toggle('selected',selected);button.setAttribute('aria-pressed',String(selected));});}
document.querySelectorAll('[data-branch]').forEach(button=>button.addEventListener('click',()=>selectBranch(button.dataset.branch,true)));selectBranch('normal');calculate();
document.getElementById('copyBrief').addEventListener('click',async()=>{const text=Array.from(document.querySelector('#briefText').querySelectorAll('p,li')).map(e=>e.textContent.trim()).join('\n');try{await navigator.clipboard.writeText(text);document.getElementById('copyStatus').textContent='已复制';}catch{document.getElementById('copyStatus').textContent='复制不可用，请手动选择文字复制。';}});
