const topics=[
 ['Funksiyalar','Aniqlanish sohasi'],['Funksiyalar','Qiymatlar sohasi'],['Funksiyalar','Juft va toq funksiyalar'],['Funksiyalar','Kompozitsiya'],['Funksiyalar','Teskari funksiya'],['Funksiyalar','Grafik tahlili'],['Intervallar','Interval usuli'],['Intervallar','Modulli tengsizlik'],['Funksiyalar','Parametrli funksiya'],['Funksiyalar','O‘sish va kamayish'],
];
const bank=[];
const add=(topic,subTopic,type,difficulty,title,correctAnswer,explanation,options=[])=>bank.push({id:`q${bank.length+1}`,title,topic,subTopic,type,difficulty,correctAnswer:String(correctAnswer),explanation,options,points:1});
const levels=['Advanced','Expert','Master','Olympiad'];
for(let i=0;i<150;i++){
 const [topic,sub]=topics[i%topics.length], level=levels[Math.floor(i/10)%4], n=(i%17)+2, m=(i%9)+1;
 const type=i%5===0?'closed':'open';
 let title,ans,exp,opts=[];
 const variant=i%10;
 if(variant===0){title=`f(x)=√(${n}−x)+1 funksiyasining aniqlanish sohasini toping.`;ans=`(-∞;${n}]`;exp=`Ildiz osti ifoda manfiy bo‘lmasligi kerak: ${n}−x≥0, demak x≤${n}.`}
 else if(variant===1){title=`f(x)=|x−${m}|+${n} funksiyaning eng kichik qiymatini aniqlang.`;ans=String(n);exp=`Modulning eng kichik qiymati 0; x=${m} da f(x)=${n}.`}
 else if(variant===2){title=`f(x)=x²−${n} funksiyaning qiymatlar sohasini yozing.`;ans=`[-${n};+∞)`;exp=`x²≥0 bo‘lgani uchun x²−${n}≥−${n}; tenglik x=0 da.`}
 else if(variant===3){title=`f(x)=(${n}x+${m})−${m}x funksiyasi chiziqli. f(1) ni hisoblang.`;ans=String(n+m-m);exp=`Ifodani ixchamlaymiz: f(x)=(${n}-${m})x+${m}; x=1 qo‘yiladi.`;ans=String(n)}
 else if(variant===4){title=`f(x)=x³−${n}x funksiyaning juft, toq yoki juft ham toq emasligini aniqlang.`;ans='toq';exp=`f(−x)=−x³+${n}x=−f(x), demak funksiya toq.`}
 else if(variant===5){title=`g(x)=2x−${m}, h(x)=x²+${n}. (h∘g)(0) ni toping.`;ans=String(m*m+n);exp=`g(0)=−${m}; h(−${m})=${m*m}+${n}=${m*m+n}.`}
 else if(variant===6){title=`(x−${m})(x+${n})>0 tengsizlik yechimini intervalda yozing.`;ans=`(-∞;-${n})∪(${m};+∞)`;exp=`Nollar −${n} va ${m}. Ko‘paytma musbat bo‘ladigan tashqi intervallar olinadi.`}
 else if(variant===7){title=`f(x)=1/(x−${n}) funksiyaning aniqlanish sohasini yozing.`;ans=`(-∞;${n})∪(${n};+∞)`;exp=`Maxraj nol bo‘lmasligi kerak: x≠${n}.`}
 else if(variant===8){title=`f(x)=|x|−${m} funksiyaning nollari yig‘indisini toping.`;ans=String(0);exp=`|x|=${m}; ildizlar −${m} va ${m}, yig‘indisi 0.`}
 else {title=`f(x)=x²−${n}x+${m} funksiya grafigining simmetriya o‘qini toping.`;ans=`x=${n/2}`;exp=`Kvadrat funksiya uchun simmetriya o‘qi x=−b/(2a)=${n}/2.`}
 if(type==='closed'){opts=[ans, String(Number(ans)+1),String(Number(ans)-1),'Aniqlab bo‘lmaydi']; if(variant===4)opts=['juft','toq','na juft, na toq','davriy'];if(variant===6)opts=[ans,`(-${n};${m})`,`(-∞;${m})`,`(${m};+∞)`]; if(variant===0)opts=[ans,`[${n};+∞)`,`(-∞;${n})`,`R`];}
 add(topic,sub,type,level,title,ans,exp,opts);
}
export default bank;
