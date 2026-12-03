export const vehicles = ["Hatch / Sedan", "SUV / Picape"] as const;
export const services = [
  {id:"express", name:"Lavagem Express", description:"Lavagem externa, rodas e secagem", prices:[40,55], duration:"40 min", features:["Lavagem externa","Limpeza das rodas","Secagem com microfibra"]},
  {id:"completa",name:"Lavagem Completa",description:"Exterior, aspiração e acabamento interno",prices:[75,95],duration:"1h",features:["Tudo da Express","Aspiração interna","Painel e acabamento","Pretinho nos pneus"]},
  {id:"premium",name:"Pacote Premium",description:"Limpeza completa e proteção da pintura",prices:[140,170],duration:"1h 40min",features:["Tudo da Completa","Cera protetora","Limpeza dos vidros","Acabamento detalhado"]},
  {id:"cera",name:"Lavagem + enceramento",description:"Brilho extra e proteção da pintura",prices:[100,125],duration:"1h 20min"},
  {id:"interna",name:"Limpeza interna",description:"Aspiração, painel e limpeza dos vidros",prices:[60,80],duration:"50 min"}
];
export const slots = ["08:00","10:00","12:00","14:00","16:00"];
export function brazilDate() {return new Intl.DateTimeFormat("en-CA",{timeZone:"America/Sao_Paulo",year:"numeric",month:"2-digit",day:"2-digit"}).format(new Date())}
export function brazilTime() {return new Intl.DateTimeFormat("en-GB",{timeZone:"America/Sao_Paulo",hour:"2-digit",minute:"2-digit",hourCycle:"h23"}).format(new Date())}
export function lastDate(){const d=new Date(brazilDate()+"T12:00:00Z"); d.setUTCDate(d.getUTCDate()+30);return d.toISOString().slice(0,10)}
export function getSlots(day:string) {
  if(!/^\d{4}-\d{2}-\d{2}$/.test(day)||day<brazilDate()||day>lastDate())return [];
  const d=new Date(day+"T12:00:00Z"); if(!Number.isFinite(d.getTime())||d.toISOString().slice(0,10)!==day||d.getUTCDay()===0)return [];
  return slots.filter(s=>(d.getUTCDay()!==6||s<"14:00")&&(day!==brazilDate()||s>brazilTime()));
}
