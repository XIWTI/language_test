const items=[
  {text:'Я понимаю, зачем мне может пригодиться этот язык.',factor:'Мотивация'},
  {text:'Мне интересно узнавать что-то о культуре и людях, говорящих на этом языке.',factor:'Мотивация'},
  {text:'Даже если учёба будет непростой, я хочу продолжать.',factor:'Мотивация'},
  {text:'Я могу представить конкретную цель, ради которой буду учить язык.',factor:'Мотивация'},
  {text:'Если я регулярно занимаюсь, то смогу постепенно освоить новые темы.',factor:'Уверенность'},
  {text:'Я обычно могу понять, что делать, если не понимаю новое правило или слово.',factor:'Уверенность'},
  {text:'Ошибки при учёбе не заставляют меня сразу бросить занятие.',factor:'Уверенность'},
  {text:'Я верю, что смогу улучшить свои навыки, даже если сейчас знаю язык слабо.',factor:'Уверенность'},
  {text:'Я могу выделить для занятий определённое время в течение недели.',factor:'Самостоятельность'},
  {text:'Я умею разбивать большую цель на небольшие шаги.',factor:'Самостоятельность'},
  {text:'Если пропущу занятие, я могу вернуться к плану без долгого откладывания.',factor:'Самостоятельность'},
  {text:'Я стараюсь замечать, что уже получается, а что стоит повторить.',factor:'Самостоятельность'}
];
const choices=['Совсем не согласен','Скорее не согласен','Скорее согласен','Полностью согласен'];
const root=document.querySelector('#questions');
items.forEach((item,i)=>{const box=document.createElement('fieldset');box.className='question';box.style.borderStyle='solid';box.innerHTML=`<p><b>${String(i+1).padStart(2,'0')}</b> &nbsp; ${item.text}</p><div class="options">${choices.map((label,j)=>`<label class="option"><input type="radio" name="q${i}" value="${j+1}" required><span>${label}</span></label>`).join('')}</div>`;root.append(box)});
document.querySelector('#quiz').addEventListener('submit',e=>{e.preventDefault();const values=items.map((_,i)=>Number(new FormData(e.currentTarget).get(`q${i}`)));const total=values.reduce((a,b)=>a+b,0);const percent=Math.round((total-items.length)/(items.length*3)*100);const groups=['Мотивация','Уверенность','Самостоятельность'].map(name=>({name,score:items.reduce((sum,item,i)=>sum+(item.factor===name?values[i]:0),0),max:items.filter(x=>x.factor===name).length*4}));let title,advice;if(percent<35){title='Начни с удобного ритма';advice='Выбери личную причину учить язык и очень небольшой шаг: например, 10 минут два раза в неделю. Регулярность можно наращивать постепенно.'}else if(percent<68){title='Есть опоры для старта';advice='У тебя уже есть часть полезных установок. Выбери одну привычку на ближайшие две недели: конкретное расписание, короткие занятия или отметки о прогрессе.'}else{title='Хорошая база для старта';advice='Твои ответы показывают выраженную готовность к регулярным занятиям. Составь реалистичный план и оставь место для отдыха и изменений.'}const result=document.querySelector('#result');result.innerHTML=`<p class="eyebrow">ТВОЙ ИНДЕКС ГОТОВНОСТИ</p><h3>${title}</h3><div class="score-line"><span class="score">${percent}</span><span>из 100 условных баллов</span></div><p>${advice}</p><div class="factor-grid">${groups.map(g=>`<div class="factor"><b>${g.name}</b><span>${Math.round(g.score/g.max*100)}%</span></div>`).join('')}</div><p class="small-note">Это результат авторской самооценки, а не вероятность успеха и не психологический диагноз. Баллы показывают только то, как ты оценил(а) свои ответы сегодня.</p>`;result.hidden=false;result.scrollIntoView({behavior:'smooth',block:'center'})});
