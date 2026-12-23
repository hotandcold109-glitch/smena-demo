const C=require('./calc.js'),a=require('assert');const m='2026-12';
let R=[{id:1,date:m+'-01',revenue:10000,checks:5},{id:1,date:m+'-02',revenue:20000,checks:5},{id:2,date:m+'-02',revenue:999,checks:1},{id:1,date:'2026-11-30',revenue:5e5,checks:1}];
let p=C.person(R,1,m,30000);a.deepEqual([p.shifts,p.revenue,p.base,p.share,p.bonus,p.pay,p.avg],[2,30000,4000,1200,10000,15200,3000]);
a.equal(C.person(R,1,m,30001).bonus,0);a.equal(C.person([],1,m,100).pay,0);
R=C.upsert(R,{id:1,date:m+'-02',revenue:1,checks:1});a.equal(C.person(R,1,m,0).revenue,10001);a.equal(R.length,4);
a.equal(C.num('12 500,50'),12500.5);const ok={date:m+'-01',revenue:'100',checks:'2'};
a.deepEqual(C.check(ok,m+'-24'),[]);for(const b of[{date:m+'-25'},{revenue:'-1'},{revenue:'abc'},{checks:'1.5'},{checks:'0'},{date:''}])a.equal(C.check({...ok,...b},m+'-24').length,1,JSON.stringify(b));
console.log('расчёт: все проверки прошли');
