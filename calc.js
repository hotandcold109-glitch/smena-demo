// Расчёт заработка: ставка за смену + процент с выручки + премия за выполненный план месяца.
(function(g){
  const RULES={shift:2000,percent:4,planBonus:10000};
  // «14.500» и «14,500» - это тысячи, а не 14 рублей: копеек из трёх цифр не бывает
  const num=v=>{const n=Number(String(v).replace(/\s/g,'').replace(/(?<=\d)(руб\.?|р\.?|₽)$/i,'').replace(/^([1-9]\d{0,2})((?:[.,]\d{3})+)$/,(m,a,b)=>a+b.replace(/[.,]/g,'')).replace(',','.'));return Number.isFinite(n)?n:NaN};
  function check(r,today){
    const e=[];const rev=num(r.revenue),ch=num(r.checks);
    if(!r.date)e.push('Укажите дату');else if(r.date>today)e.push('Дата ещё не наступила');
    if(!(rev>=0))e.push('Выручка: введите число от 0');
    if(!(Number.isInteger(ch)&&ch>=0))e.push('Чеки: введите целое число от 0');
    if(rev>0&&ch===0)e.push('Есть выручка, но нет чеков');
    return e;
  }
  function person(reports,id,month,plan,rules=RULES){
    const L=reports.filter(r=>r.id===id&&r.date.slice(0,7)===month);
    const revenue=L.reduce((s,r)=>s+r.revenue,0),checks=L.reduce((s,r)=>s+r.checks,0);
    const base=L.length*rules.shift,share=Math.round(revenue*rules.percent)/100,bonus=plan>0&&revenue>=plan?rules.planBonus:0;
    return{shifts:L.length,revenue,checks,avg:checks?revenue/checks:0,base,share,bonus,pay:base+share+bonus,done:plan>0?revenue/plan*100:0};
  }
  const upsert=(reports,r)=>[...reports.filter(x=>!(x.id===r.id&&x.date===r.date)),r];
  g.Calc={RULES,num,check,person,upsert};
  if(typeof module!=='undefined')module.exports=g.Calc;
})(globalThis);
