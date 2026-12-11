export const TYPE_NAMES = {builtin:'Встроенный',straight:'Прямой',corner:'Угловой',help:'Нужен совет дизайнера'};
export const LAYOUT_NAMES = {daily:'На каждый день',family:'Для двоих',season:'Всё по сезонам',help:'Обсудить с дизайнером'};
export function dimensionError(values,unknown){
  if(unknown)return null;
  for(const [key,name,min,max] of [['width','Ширина',500,6000],['height','Высота',1000,3500],['depth','Глубина',300,1000]]){
    const n=Number(values[key]);if(!String(values[key]).trim()||!Number.isFinite(n)||n<min||n>max)return {key,message:`${name}: укажите от ${min} до ${max} мм или отметьте «Размеры пока не знаю».`};
  }
  return null;
}
export function isValidContact(value){const s=value.trim();if(s.includes('@'))return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(s);return /^[+\d\s()\-]+$/.test(s)&&s.replace(/\D/g,'').length>=10&&s.replace(/\D/g,'').length<=15;}
export function makeBrief(v,model){
 const sizes=v.unknown?'Размеры пока неизвестны':`${v.width} × ${v.height} × ${v.depth} мм (Ш × В × Г)`;
 const rows=[['Комната',v.room],['Тип',TYPE_NAMES[v.type]],['Размеры',sizes],['Наполнение',LAYOUT_NAMES[v.layout]],['Бюджет',v.budget],['Связь',v.contact.trim()]];
 if(model)rows.unshift(['Модель',model.name]);
 const text=['Здравствуйте! Хочу обсудить шкаф на заказ.',model?`За основу: ${model.name} — ${model.title}.`:'Готовую модель пока не выбрал.',model?`Пример: ${model.sourceImage}`:'',...rows.filter(([k])=>k!=='Модель').map(([k,val])=>`${k}: ${val}`),v.name.trim()?`Имя: ${v.name.trim()}`:'',v.wishes.trim()?`Пожелания: ${v.wishes.trim()}`:'','Подскажите, пожалуйста, стоимость под мои параметры, варианты материалов и порядок замера.','Запрос подготовлен на демонстрационной версии сайта. Цены каталога требуют подтверждения.'].filter(Boolean).join('\n');
 return {rows,text,sizes};
}
