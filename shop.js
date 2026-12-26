const ranks = [
  {name:'VIP', color:'blue', price:[49,149], text:'Цветной ранг и шляпа из блока', prefix:'VIP',
    perks:['Голубой префикс VIP', '/hat — надеть блок на голову']},
  {name:'Лунный кот', color:'violet', price:[99,299], text:'Свой час заката и звёздные ночи', prefix:'☾ Лунный кот',
    perks:['Сиреневый префикс Лунный кот', '/hat — надеть блок на голову', '/ptime — выбрать время суток для себя']},
  {name:'Хранитель', color:'gold', price:[149,449], text:'Личное время и верстак под рукой', prefix:'✦ Хранитель',
    perks:['Золотой префикс Хранитель', '/hat — надеть блок на голову', '/ptime — выбрать время суток для себя','/workbench — открыть верстак в пути']}
];
const $ = selector => document.querySelector(selector);
const dialog = $('dialog');
const view = $('#view');
const chatIp = 'mewnest.fun';
let period = 0;
const terms = ['30 дней','Навсегда'];
const art = '<span class="art" aria-hidden="true"><span class="item"></span></span>';
for (const el of document.querySelectorAll('[data-icon]')) el.innerHTML = icons[el.dataset.icon];
for(let i=0;i<18;i++){
  const petal=document.createElement('b');
  petal.style.cssText = 'left:'+(15+Math.random()*94)+'%;animation-delay:-'+Math.random()*12+'s;animation-duration:'+(7+Math.random()*7)+'s;opacity:'+(0.4+Math.random()*.55);
  $('.petals').append(petal);
}
function display(html) {
  view.innerHTML = html;
  if(!dialog.open) dialog.showModal();
  dialog.scrollTop=0;
  $('.close').focus({preventScroll:true});
}
function showMenu(open) {
  $('nav').classList.toggle('open',open);
  $('.burger').setAttribute('aria-expanded',String(open));
}
$('.burger').onclick=()=>showMenu(!$('nav').classList.contains('open'));
document.addEventListener('keydown',e=>{if(e.key==='Escape') showMenu(false)});
const pages = {
  play:`<h2 id="modalHeading">Как зайти на MewNest</h2>
  <ol><li>Запусти Minecraft Java Edition 1.21.11.</li><li>Открой «Сетевая игра» и выбери «Прямое подключение».</li><li>Вставь адрес сервера и нажми «Подключиться».</li></ol>
  <button class="copy" data-copy="${chatIp}">${chatIp} <i>${icons.copy}</i></button>
  <p>Если домен пока недоступен, используй прямой адрес.</p>
  <button class="copy" data-copy="185.9.145.109:34314">185.9.145.109:34314 <i>${icons.copy}</i></button>`,
  rules:`<h2 id="modalHeading">Правила MewNest</h2><ol><li>Уважай игроков. Общайся без оскорблений и спама.</li><li>Береги чужие постройки и бери вещи только с разрешения владельца.</li><li>Играй честно. Читы, дюпы и обход защиты запрещены.</li><li>Храни пароль в секрете. Для регистрации используй отдельный пароль.</li></ol><button class="cta" data-close>Понятно</button>`
};
document.addEventListener('click',async e=>{
  if(!e.target.closest('.burger'))showMenu(false);
  const el=e.target.closest('button');
  if(e.target===dialog){
    const r=dialog.getBoundingClientRect();
    if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom) dialog.close();
  }
  if(!el)return;
  if(el.hasAttribute('data-close'))dialog.close();
  if(el.dataset.page)display(pages[el.dataset.page]);
  if(el.dataset.copy){
    try{
      await navigator.clipboard.writeText(el.dataset.copy);
      el.querySelector('i').innerHTML=icons.check;
      setTimeout(()=>el.querySelector('i').innerHTML=icons.copy,1900);
      if(!dialog.open){
        $('#toast').textContent='Адрес скопирован';
        $('#toast').classList.add('show');
        setTimeout(()=>$('#toast').classList.remove('show'),1900);
      }
    }catch{window.prompt('Скопируй адрес сервера',el.dataset.copy)}
  }
});
function renderCards(){
  for(const [index,rank] of ranks.entries()){
    const btn=document.createElement('button');
    btn.className='card '+rank.color;
    btn.innerHTML=`${art}<h3>${rank.name}</h3><p>${rank.text}</p>
    <div class="price"><b>${rank.price[period]} ₽</b><span><i>${icons['shopping-bag']}</i>Выбрать</span></div>`;
    btn.onclick=()=>order(index);
    $('.cards').append(btn);
  }
}
renderCards();
document.querySelectorAll('.switch button').forEach((button,index,buttons)=>{
  button.onclick=()=>{
    period=index;
    $('.switch').classList.toggle('perm',!!index);
    buttons.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===index)));
    document.querySelectorAll('.price b').forEach((b,i)=>{
      b.textContent=ranks[i].price[index]+' ₽';
      if(!matchMedia('(prefers-reduced-motion: reduce)').matches)b.animate([{opacity:.3,transform:'translateY(4px)'},{opacity:1,transform:'none'}],{duration:280});
    });
  };
});
function order(index,previous={}){
  const rank=ranks[index];
  const total=rank.price[period]+' ₽';
  const heading=`<div class="order ${rank.color}">${art}<div><h2 id="modalHeading">${rank.name}</h2><small>${terms[period]}</small></div></div>`;
  display(`${heading}
  <details class="perks ${rank.color}" open><summary>Возможности ранга</summary>
  <ul>${rank.perks.map(perk=>'<li>'+perk+'</li>').join('')}</ul>
  <p><b style="color:var(--tone)">${rank.prefix}</b> <span id="preview">Игрок</span> » Привет!</p></details>
  <form><label>Игровой ник<input type="text" name="nick" placeholder="Твой ник в Minecraft" autocomplete="off" required maxlength="16" pattern="[a-zA-Z0-9_]{3,16}" title="От 3 до 16 латинских букв, цифр или знаков _"></label>
  <label>Промокод · по желанию<input type="text" name="promo" placeholder="Промокод" maxlength="30" autocomplete="off"></label>
  <fieldset><legend>Способ оплаты</legend><div class="methods"><label><input type="radio" name="method" checked value="СБП"><i>${icons.smartphone}</i>СБП</label><label><input type="radio" name="method" value="Карта"><i>${icons['credit-card']}</i>Карта</label></div></fieldset>
  <div class="summaryRow"><b>Итого</b><b>${total}</b></div>
  <button type="submit" class="cta">Проверить заказ</button>
  <p class="note">Предпросмотр магазина. Оплата отключена.</p></form>`);
  const form=$('#view form');
  const fields=form.elements;
  fields.nick.value=previous.nick||'';
  fields.promo.value=previous.promo||'';
  fields.method.value=previous.method||'СБП';
  fields.nick.oninput=()=>$('#preview').textContent=fields.nick.value||'Игрок';
  fields.nick.oninput();
  form.onsubmit=e=>{
    e.preventDefault();
    const data=Object.fromEntries(new FormData(form));
    display(`${heading}<h3>Проверка заказа</h3>
      <div class="summaryRow">Игрок <b>${data.nick}</b></div>
      <div class="summaryRow">Способ оплаты <b>${data.method}</b></div>
      ${data.promo.trim()?'<p>Промокоды пока отключены. Стоимость указана без скидки.</p>':''}
      <div class="summaryRow">Итого <b>${total}</b></div>
      <p>Магазин в режиме предпросмотра. Списание денег и выдача ранга отключены.</p>
      <button class="cta" data-close>Вернуться в магазин</button>
      <button class="back">Изменить заказ</button>`);
    $('.back').onclick=()=>order(index,data);
  };
}

