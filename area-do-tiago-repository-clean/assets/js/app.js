const icons={
home:'<svg viewBox="0 0 24 24" fill="none"><path d="M3.5 10.5 12 3l8.5 7.5V20a1 1 0 0 1-1 1h-5v-7h-5v7h-5a1 1 0 0 1-1-1v-9.5Z" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/></svg>',
today:'<svg viewBox="0 0 24 24" fill="none"><rect x="4" y="5" width="16" height="15" rx="2" stroke="currentColor" stroke-width="1.7"/><path d="M8 3v4M16 3v4M4 9h16M8 13h3M8 16h6" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/></svg>',
tasks:'<svg viewBox="0 0 24 24" fill="none"><rect x="4" y="4" width="16" height="16" rx="4" stroke="currentColor" stroke-width="1.7"/><path d="m8 12 2.5 2.5L16 9" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/></svg>',
goals:'<svg viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="8" stroke="currentColor" stroke-width="1.7"/><circle cx="12" cy="12" r="4" stroke="currentColor" stroke-width="1.7"/></svg>',
calendar:'<svg viewBox="0 0 24 24" fill="none"><rect x="3.5" y="5" width="17" height="16" rx="2" stroke="currentColor" stroke-width="1.7"/><path d="M8 3v4M16 3v4M3.5 9.5h17" stroke="currentColor" stroke-width="1.7"/></svg>',
folders:'<svg viewBox="0 0 24 24" fill="none"><path d="M3 7.5A1.5 1.5 0 0 1 4.5 6H9l2 2h8.5A1.5 1.5 0 0 1 21 9.5v8A1.5 1.5 0 0 1 19.5 19h-15A1.5 1.5 0 0 1 3 17.5v-10Z" stroke="currentColor" stroke-width="1.7"/></svg>',
finance:'<svg viewBox="0 0 24 24" fill="none"><rect x="3" y="5" width="18" height="14" rx="2" stroke="currentColor" stroke-width="1.7"/><circle cx="12" cy="12" r="3" stroke="currentColor" stroke-width="1.7"/></svg>',
notes:'<svg viewBox="0 0 24 24" fill="none"><path d="M5 3.5h10l4 4V20a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V4.5a1 1 0 0 1 1-1Z" stroke="currentColor" stroke-width="1.7"/><path d="M15 3.5V8h4M8 12h8M8 16h6" stroke="currentColor" stroke-width="1.7"/></svg>',
reminders:'<svg viewBox="0 0 24 24" fill="none"><path d="M6 10a6 6 0 0 1 12 0v5l2 2H4l2-2v-5Z" stroke="currentColor" stroke-width="1.7"/><path d="M10 20h4" stroke="currentColor" stroke-width="1.7"/></svg>',
settings:'<svg viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="3" stroke="currentColor" stroke-width="1.7"/><path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.6 7 7M17 17l1.4 1.4M18.4 5.6 17 7M7 17l-1.4 1.4" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/></svg>',
plus:'<svg viewBox="0 0 24 24" fill="none"><path d="M12 5v14M5 12h14" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',
moon:'<svg viewBox="0 0 24 24" fill="none"><path d="M20 15.5A8 8 0 0 1 8.5 4 8.5 8.5 0 1 0 20 15.5Z" stroke="currentColor" stroke-width="1.7"/></svg>',
menu:'<svg viewBox="0 0 24 24" fill="none"><path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>',
search:'<svg viewBox="0 0 24 24" fill="none"><circle cx="11" cy="11" r="6.5" stroke="currentColor" stroke-width="1.8"/><path d="m16 16 4 4" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>',
trash:'<svg viewBox="0 0 24 24" fill="none"><path d="M4 7h16M9 7V5h6v2M8 11v6M12 11v6M16 11v6M6 7l1 14h10l1-14" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/></svg>',
kanban:'<svg viewBox="0 0 24 24" fill="none"><rect x="3" y="4" width="5" height="16" rx="1.5" stroke="currentColor" stroke-width="1.7"/><rect x="10" y="4" width="5" height="10" rx="1.5" stroke="currentColor" stroke-width="1.7"/><rect x="17" y="4" width="4" height="13" rx="1.5" stroke="currentColor" stroke-width="1.7"/></svg>',
focus:'<svg viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="8" stroke="currentColor" stroke-width="1.7"/><path d="M12 8v4l3 2" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/></svg>',
stats:'<svg viewBox="0 0 24 24" fill="none"><path d="M5 20V10M12 20V4M19 20v-7" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/></svg>',
sun:'<svg viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="4" stroke="currentColor" stroke-width="1.7"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.4 1.4M17.6 17.6 19 19M19 5l-1.4 1.4M6.4 17.6 5 19" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/></svg>',
play:'<svg viewBox="0 0 24 24" fill="none"><path d="m8 5 11 7-11 7V5Z" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/></svg>',
more:'<svg viewBox="0 0 24 24" fill="none"><circle cx="5" cy="12" r="1.5" fill="currentColor"/><circle cx="12" cy="12" r="1.5" fill="currentColor"/><circle cx="19" cy="12" r="1.5" fill="currentColor"/></svg>',
pause:'<svg viewBox="0 0 24 24" fill="none"><path d="M8 5v14M16 5v14" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>'
};

const navItems=[
  ["home","Início"],["today","Hoje"],["tasks","Tarefas"],["kanban","Kanban"],
  ["focus","Foco"],["stats","Estatísticas"],["goals","Objetivos"],
  ["calendar","Calendário"],["folders","Pastas"],["finance","Finanças"],
  ["notes","Notas"],["reminders","Lembretes"]
];

const DEFAULT_DATA={
  settings:{notificationsEnabled:false,quietMode:false,dndStart:"22:30",dndEnd:"08:00",theme:"system"},
  focus:{duration:25*60,remaining:25*60,running:false,sessions:[],lastTick:null},
  tasks:[],
  reminders:[],
  notes:[],
  folders:["Pessoal","Carreira","Dinheiro","Documentos","Casa","Legal","Negócio","Tecnologia"].map(name=>({id:crypto.randomUUID(),name,isOpen:false})),
  finance:{entries:[],monthlyTarget:10000},
  goals:[
    {id:"g1",title:"Primeiros €1.000 com e-commerce",current:0,target:1000,type:"money",fixed:true,nextStep:"Lançar uma oferta validada."},
    {id:"g2",title:"€10.000 por mês",current:0,target:10000,type:"money",fixed:true,nextStep:"Criar uma operação repetível."},
    {id:"g3",title:"€50.000 acumulados",current:0,target:50000,type:"money",fixed:true,nextStep:"Controlar margem e reinvestimento."},
    {id:"g4",title:"€100.000 acumulados",current:0,target:100000,type:"money",fixed:true,nextStep:"Escalar sem perder controlo."},
    {id:"g5",title:"Empresa autónoma",current:5,target:100,type:"percent",fixed:true,nextStep:"Documentar processos."},
    {id:"g6",title:"Real estate",current:0,target:100,type:"percent",fixed:true,nextStep:"Definir capital necessário."},
    {id:"g7",title:"Primeiro milhão",current:0,target:1000000,type:"money",fixed:true,nextStep:"Aumentar rendimento e ativos."}
  ],
  seeded:true
};

let data=loadData();
let currentPage="home";
let deferredInstallPrompt=null;

function loadData(){
  try{
    const saved=localStorage.getItem("area-do-tiago-data");
    return saved?{...structuredClone(DEFAULT_DATA),...JSON.parse(saved)}:structuredClone(DEFAULT_DATA);
  }catch{
    return structuredClone(DEFAULT_DATA);
  }
}
function saveData(){localStorage.setItem("area-do-tiago-data",JSON.stringify(data))}
function uid(){return crypto.randomUUID()}
function todayISO(){return new Date().toISOString().slice(0,10)}
function eur(n){return new Intl.NumberFormat("pt-PT",{style:"currency",currency:"EUR",maximumFractionDigits:0}).format(Number(n||0))}
function fmtDate(d){return new Intl.DateTimeFormat("pt-PT",{day:"2-digit",month:"short",year:"numeric"}).format(new Date(d))}
function escapeHtml(s=""){return String(s).replace(/[&<>"']/g,m=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#039;"}[m]))}
function daysUntilYearEnd(){const n=new Date(),e=new Date(n.getFullYear(),11,31,23,59,59);return Math.max(0,Math.ceil((e-n)/86400000))}
function greeting(){const h=new Date().getHours();return h<12?"Bom dia, Tiago":h<19?"Boa tarde, Tiago":"Boa noite, Tiago"}
function progress(g){return Math.min(100,Math.round(Number(g.current||0)/Math.max(1,Number(g.target||1))*100))}
const PRIORITIES={
  critical:{label:"Crítica",rank:4},
  high:{label:"Alta",rank:3},
  normal:{label:"Normal",rank:2},
  low:{label:"Baixa",rank:1}
};
function priorityInfo(value){return PRIORITIES[value]||PRIORITIES.normal}
function sortTasks(list){
  return [...list].sort((a,b)=>{
    if(Boolean(a.completed)!==Boolean(b.completed))return Number(a.completed)-Number(b.completed);
    const byPriority=priorityInfo(b.priority).rank-priorityInfo(a.priority).rank;
    if(byPriority!==0)return byPriority;
    return (a.date||"9999").localeCompare(b.date||"9999");
  });
}
function setHeader(t,s){document.querySelector("#pageTitle").textContent=t;document.querySelector("#pageSubtitle").textContent=s}
function toast(t){const r=document.querySelector("#toastRoot");r.innerHTML=`<div class="toast">${t}</div>`;setTimeout(()=>r.innerHTML="",2300)}
function empty(t){return `<div style="padding:25px;text-align:center;color:var(--muted);font-size:12px">${t}</div>`}

function seed(){
  data.folders=(data.folders||[]).map(folder=>({
    ...folder,
    isOpen:Boolean(folder.isOpen)
  }));
  data.tasks=(data.tasks||[]).map(task=>({
    ...task,
    priority:task.priority||"normal",
    status:task.status||(task.completed?"done":"backlog"),
    subtasks:Array.isArray(task.subtasks)?task.subtasks:[]
  }));
  data.focus={...structuredClone(DEFAULT_DATA.focus),...(data.focus||{})};
  data.settings={...structuredClone(DEFAULT_DATA.settings),...(data.settings||{})};
  data.seeded=true;
  saveData();
}

function assistantSuggestion(){
  const overdue=data.tasks.filter(t=>!t.completed&&t.date&&t.date<todayISO()).length;
  const now=data.tasks.filter(t=>!t.completed&&t.date===todayISO()).length;
  if(overdue)return `Tens ${overdue} tarefa${overdue>1?"s":""} atrasada${overdue>1?"s":""}. Resolve primeiro a mais curta.`;
  if(now)return `Tens ${now} tarefa${now>1?"s":""} para hoje. Começa pela que gera mais progresso real.`;
  return "Define uma tarefa concreta que te aproxime dos €10.000 por mês.";
}

function renderNav(){
  document.querySelector("#mainNav").innerHTML=navItems.map(([id,label])=>`
    <button class="nav-item ${currentPage===id?"active":""}" data-page="${id}">
      <span class="nav-icon">${icons[id]}</span><span>${label}</span>
    </button>`).join("");
  document.querySelectorAll(".nav-item[data-page]").forEach(b=>b.onclick=()=>navigate(b.dataset.page));
  document.querySelectorAll("[data-icon]").forEach(el=>el.innerHTML=icons[el.dataset.icon]||"");
  renderMobileNav();
}

function goalRow(g){
  const p=progress(g);
  return `<div class="row">
    <div class="row-icon">${icons.goals}</div>
    <div class="row-main">
      <strong>${escapeHtml(g.title)}</strong>
      <span>${escapeHtml(g.nextStep||"Sem próximo passo")}</span>
      <div class="progress"><div style="width:${p}%"></div></div>
    </div>
    <span class="badge">${p}%</span>
  </div>`;
}

function taskRow(t){
  const p=priorityInfo(t.priority);
  const total=(t.subtasks||[]).length;
  const done=(t.subtasks||[]).filter(s=>s.completed).length;
  return `<div class="row task-row priority-${t.priority||"normal"} ${t.completed?"completed":""}">
    <button class="check-button" onclick="toggleTask('${t.id}')"></button>
    <div class="priority-rail" title="${p.label}"></div>
    <div class="row-main">
      <button class="task-title-button" onclick="editTaskModal('${t.id}')"><strong>${escapeHtml(t.title)}</strong></button>
      <span>${t.date?fmtDate(t.date):"Sem data"}${t.folder?" · "+escapeHtml(t.folder):""}</span>
      ${total?`<div class="subtask-progress"><div class="progress"><div style="width:${Math.round(done/total*100)}%"></div></div><small>${done}/${total}</small></div>`:""}
    </div>
    <button class="priority-pill priority-pill-${t.priority||"normal"}" onclick="cyclePriority('${t.id}')" title="Alterar prioridade">${p.label}</button>
    <button class="icon-button" onclick="deleteTask('${t.id}')">${icons.trash}</button>
  </div>`;
}

function reminderRow(r){
  return `<div class="row">
    <div class="row-icon">${icons.reminders}</div>
    <div class="row-main"><strong>${escapeHtml(r.title)}</strong><span>${new Date(r.timestamp).toLocaleString("pt-PT")}</span></div>
    <span class="badge">${r.completed?"Feito":"Ativo"}</span>
  </div>`;
}

function installBanner(){
  if(!deferredInstallPrompt)return "";
  return `<div class="install-banner">
    <div><strong>Instalar no Mac</strong><span>Abre como uma aplicação independente no Dock.</span></div>
    <button class="secondary-button" onclick="installApp()">Instalar</button>
  </div>`;
}

function renderHome(){
  setHeader(greeting(),new Intl.DateTimeFormat("pt-PT",{weekday:"long",day:"numeric",month:"long"}).format(new Date()));
  const pending=data.tasks.filter(t=>!t.completed).length;
  const todayAll=sortTasks(data.tasks.filter(t=>!t.completed&&t.date===todayISO()));
  const topThree=sortTasks(data.tasks.filter(t=>!t.completed)).slice(0,3);
  const topIds=new Set(topThree.map(t=>t.id));
  const upcoming=sortTasks(data.tasks.filter(t=>!t.completed&&!topIds.has(t.id)&&(t.date||"")>=todayISO())).slice(0,5);
  const reminders=data.reminders.filter(r=>!r.completed).sort((a,b)=>a.timestamp-b.timestamp).slice(0,4);
  const balance=(data.finance.entries||[]).reduce((s,e)=>s+(e.type==="income"?+e.amount:-e.amount),0);
  const focusMinutes=focusTodayMinutes();
  document.querySelector("#pageContent").innerHTML=`
    ${installBanner()}
    <div class="hero">
      <div class="hero-main">
        <h2>Executa o que realmente cria progresso.</h2>
        <p>Prioridades, foco, objetivos e dinheiro num único lugar, sem informação repetida.</p>
        <div class="hero-number">${daysUntilYearEnd()}</div>
        <div class="hero-label">dias até ao final do ano</div>
      </div>
      <div class="card assistant-card">
        <div><div class="ai-orb">✦</div><h3>Próxima ação</h3><p>${assistantSuggestion()}</p></div>
        <button class="secondary-button" onclick="navigate('today')">Abrir plano de hoje</button>
      </div>
    </div>
    <div class="grid cols-4" style="margin-bottom:16px">
      <div class="card metric-card"><span class="metric-label">Pendentes</span><strong>${pending}</strong><small>tarefas em aberto</small></div>
      <div class="card metric-card"><span class="metric-label">Hoje</span><strong>${todayAll.length}</strong><small>tarefas planeadas</small></div>
      <div class="card metric-card"><span class="metric-label">Foco hoje</span><strong>${focusMinutes} min</strong><small>tempo concentrado</small></div>
      <div class="card metric-card"><span class="metric-label">Saldo</span><strong>${eur(balance)}</strong><small>movimentos registados</small></div>
    </div>
    <div class="grid cols-2">
      <div class="card section-card top-priority-card">
        <div class="section-header"><h2>Top 3 prioridades</h2><span class="badge">Foco imediato</span></div>
        <div class="list">${topThree.length?topThree.map(taskRow).join(""):empty("Cria a primeira tarefa importante.")}</div>
      </div>
      <div class="card section-card">
        <div class="section-header"><h2>Próximas tarefas</h2><button class="secondary-button" onclick="taskModal()">Adicionar</button></div>
        <div class="list">${upcoming.length?upcoming.map(taskRow).join(""):empty("Sem outras tarefas planeadas.")}</div>
      </div>
    </div>
    <div class="grid cols-2" style="margin-top:16px">
      <div class="card section-card">
        <div class="section-header"><h2>Objetivos principais</h2><button class="secondary-button" onclick="navigate('goals')">Ver todos</button></div>
        <div class="list">${data.goals.filter(g=>g.fixed).slice(0,4).map(goalRow).join("")}</div>
      </div>
      <div class="card section-card">
        <div class="section-header"><h2>Próximos lembretes</h2><button class="secondary-button" onclick="reminderModal()">Adicionar</button></div>
        <div class="list">${reminders.length?reminders.map(reminderRow).join(""):empty("Sem lembretes pendentes.")}</div>
      </div>
    </div>`;
}

function renderToday(){
  setHeader("Hoje","O essencial para executar sem dispersão");
  const ts=sortTasks(data.tasks.filter(t=>t.date===todayISO()));
  document.querySelector("#pageContent").innerHTML=`
  <div class="grid cols-3" style="margin-bottom:16px">
    <div class="card metric-card"><span class="metric-label">Total</span><strong>${ts.length}</strong><small>tarefas</small></div>
    <div class="card metric-card"><span class="metric-label">Concluídas</span><strong>${ts.filter(t=>t.completed).length}</strong><small>já executadas</small></div>
    <div class="card metric-card"><span class="metric-label">Em foco</span><strong>${ts.filter(t=>!t.completed).length}</strong><small>faltam terminar</small></div>
  </div>
  <div class="card section-card"><div class="section-header"><h2>Plano do dia</h2><button class="secondary-button" onclick="taskModal('${todayISO()}')">Adicionar tarefa</button></div><div class="list">${ts.length?ts.map(taskRow).join(""):empty("Ainda não tens tarefas para hoje.")}</div></div>`;
}

function renderTasks(){
  setHeader("Tarefas","Tudo o que tens para executar");
  const selected=window.taskPriorityFilter||"all";
  let ts=sortTasks(data.tasks);
  if(selected!=="all")ts=ts.filter(t=>(t.priority||"normal")===selected);

  document.querySelector("#pageContent").innerHTML=`
    <div class="priority-filter-bar">
      ${[
        ["all","Todas"],
        ["critical","Críticas"],
        ["high","Altas"],
        ["normal","Normais"],
        ["low","Baixas"]
      ].map(([value,label])=>`
        <button class="filter-chip ${selected===value?"active":""}" onclick="setPriorityFilter('${value}')">${label}</button>
      `).join("")}
    </div>

    <div class="card section-card">
      <div class="section-header">
        <h2>Todas as tarefas</h2>
        <button class="secondary-button" onclick="taskModal()">Nova tarefa</button>
      </div>
      <div class="list">${ts.length?ts.map(taskRow).join(""):empty("Não existem tarefas neste filtro.")}</div>
    </div>`;
}

function renderGoals(){
  setHeader("Objetivos","Metas compactas, claras e permanentes");
  document.querySelector("#pageContent").innerHTML=`<div class="card section-card"><div class="section-header"><h2>Objetivos principais</h2><button class="secondary-button" onclick="goalModal()">Novo objetivo</button></div><div class="list">${data.goals.map(g=>`<div class="row"><div class="row-icon">${icons.goals}</div><div class="row-main"><strong>${escapeHtml(g.title)}</strong><span>${escapeHtml(g.nextStep)}</span><div class="progress"><div style="width:${progress(g)}%"></div></div></div><button class="secondary-button" onclick="goalModal('${g.id}')">Editar</button></div>`).join("")}</div></div>`;
}

function renderCalendar(){
  const n=new Date(),y=n.getFullYear(),m=n.getMonth(),first=new Date(y,m,1),off=(first.getDay()+6)%7,days=new Date(y,m+1,0).getDate(),prev=new Date(y,m,0).getDate(),cells=[];
  setHeader("Calendário",new Intl.DateTimeFormat("pt-PT",{month:"long",year:"numeric"}).format(n));
  for(let i=0;i<42;i++){
    let d,mut=false,o;
    if(i<off){d=prev-off+i+1;mut=true;o=new Date(y,m-1,d)}
    else if(i>=off+days){d=i-off-days+1;mut=true;o=new Date(y,m+1,d)}
    else{d=i-off+1;o=new Date(y,m,d)}
    const iso=o.toISOString().slice(0,10);
    const has=data.tasks.some(t=>t.date===iso)||data.reminders.some(r=>new Date(r.timestamp).toISOString().slice(0,10)===iso);
    cells.push(`<button class="calendar-day ${mut?"muted":""} ${iso===todayISO()?"today":""}" onclick="taskModal('${iso}')"><b>${d}</b>${has?'<div class="calendar-dot"></div>':""}</button>`);
  }
  document.querySelector("#pageContent").innerHTML=`<div class="card section-card"><div class="calendar">${["Seg","Ter","Qua","Qui","Sex","Sáb","Dom"].map(x=>`<div class="calendar-head">${x}</div>`).join("")}${cells.join("")}</div></div>`;
}

function renderFolders(){
  setHeader("Pastas","Abre, fecha e organiza cada área da tua vida");

  const folderCards=data.folders.map(folder=>{
    const tasks=sortTasks(data.tasks.filter(task=>task.folder===folder.name));

    return `<article class="card folder-card ${folder.isOpen?"folder-open":""}">
      <button class="folder-summary" onclick="toggleFolder('${folder.id}')" aria-expanded="${folder.isOpen}">
        <div class="folder-summary-left">
          <div class="row-icon folder-icon">${icons.folders}</div>
          <div>
            <h3>${escapeHtml(folder.name)}</h3>
            <p>${tasks.length} tarefa${tasks.length===1?"":"s"} · ${tasks.filter(t=>!t.completed).length} pendente${tasks.filter(t=>!t.completed).length===1?"":"s"}</p>
          </div>
        </div>
        <span class="folder-chevron">${folder.isOpen?"−":"+"}</span>
      </button>

      <div class="folder-content">
        <div class="folder-actions">
          <button class="secondary-button" onclick="taskModalForFolder('${folder.id}')">
            ${icons.plus} Adicionar tarefa
          </button>
          <button class="danger-button" onclick="deleteFolder('${folder.id}')">
            ${icons.trash} Eliminar pasta
          </button>
        </div>

        <div class="list folder-task-list">
          ${tasks.length?tasks.map(taskRow).join(""):empty("Esta pasta ainda está vazia.")}
        </div>
      </div>
    </article>`;
  }).join("");

  document.querySelector("#pageContent").innerHTML=`
    <div class="folder-toolbar">
      <div>
        <strong>${data.folders.length} pastas</strong>
        <span>Clica numa pasta para abrir ou fechar.</span>
      </div>
      <button class="primary-button" onclick="folderModal()">${icons.plus} Nova pasta</button>
    </div>

    <div class="folder-grid">
      ${folderCards}
      ${data.folders.length?"":empty("Ainda não tens pastas.")}
    </div>`;
}

function renderFinance(){
  setHeader("Finanças","Acompanha dinheiro sem complicações");
  const es=data.finance.entries||[],bal=es.reduce((s,e)=>s+(e.type==="income"?+e.amount:-e.amount),0);
  document.querySelector("#pageContent").innerHTML=`
  <div class="grid cols-3" style="margin-bottom:16px">
    <div class="card metric-card"><span class="metric-label">Saldo</span><strong>${eur(bal)}</strong><small>entradas menos saídas</small></div>
    <div class="card metric-card"><span class="metric-label">Meta mensal</span><strong>${eur(data.finance.monthlyTarget)}</strong><small>objetivo definido</small></div>
    <div class="card metric-card"><span class="metric-label">Movimentos</span><strong>${es.length}</strong><small>registos</small></div>
  </div>
  <div class="card section-card"><div class="section-header"><h2>Movimentos</h2><button class="secondary-button" onclick="financeModal()">Adicionar</button></div><div class="list">${es.length?[...es].reverse().map(e=>`<div class="row"><div class="row-icon">${icons.finance}</div><div class="row-main"><strong>${escapeHtml(e.title)}</strong><span>${fmtDate(e.date)}</span></div><strong class="${e.type==="income"?"money-positive":"money-negative"}">${e.type==="income"?"+":"-"}${eur(e.amount)}</strong></div>`).join(""):empty("Ainda não tens movimentos.")}</div></div>`;
}

function renderNotes(){
  setHeader("Notas","Ideias rápidas e informação importante");
  document.querySelector("#pageContent").innerHTML=`<div class="grid cols-3">${data.notes.map(n=>`<div class="card section-card"><h3>${escapeHtml(n.title)}</h3><p style="color:var(--muted);font-size:12px;line-height:1.55">${escapeHtml(n.content)}</p></div>`).join("")}<button class="card section-card" onclick="noteModal()" style="border-style:dashed;background:transparent;text-align:left"><div class="row-icon">${icons.plus}</div><h3>Nova nota</h3></button></div>`;
}

function renderReminders(){
  setHeader("Lembretes","Notificações enquanto o site estiver aberto");
  const rs=[...data.reminders].sort((a,b)=>a.timestamp-b.timestamp);
  document.querySelector("#pageContent").innerHTML=`<div class="card section-card"><div class="section-header"><h2>Todos os lembretes</h2><button class="secondary-button" onclick="reminderModal()">Novo lembrete</button></div><div class="list">${rs.length?rs.map(reminderRow).join(""):empty("Ainda não tens lembretes.")}</div></div>`;
}

function setting(t,d,k,v){return `<div class="setting-row"><div><strong>${t}</strong><span>${d}</span></div><button class="switch ${v?"on":""}" onclick="toggleSetting('${k}')"></button></div>`}

function renderKanban(){
  setHeader("Kanban","Arrasta tarefas entre estados");
  const columns=[
    ["backlog","Backlog"],["today","Hoje"],["doing","Em progresso"],["done","Concluído"]
  ];
  document.querySelector("#pageContent").innerHTML=`
    <div class="page-actions-row">
      <p>Move as tarefas entre estados para acompanhar a execução.</p>
      <button class="primary-button" onclick="taskModal()">${icons.plus} Nova tarefa</button>
    </div>
    <div class="kanban-board">
      ${columns.map(([status,label])=>{
        const tasks=sortTasks(data.tasks.filter(t=>(t.status||"backlog")===status));
        return `<section class="kanban-column" data-status="${status}">
          <div class="kanban-column-head"><h3>${label}</h3><span class="kanban-count">${tasks.length}</span></div>
          <div class="kanban-list" data-drop-status="${status}">
            ${tasks.map(t=>`<article class="kanban-card priority-${t.priority}" draggable="true" data-task-id="${t.id}">
              <strong>${escapeHtml(t.title)}</strong>
              <small>${t.folder?escapeHtml(t.folder)+" · ":""}${t.date?fmtDate(t.date):"Sem data"}</small>
              <div class="kanban-meta"><span class="priority-pill priority-pill-${t.priority}">${priorityInfo(t.priority).label}</span><button class="icon-button" style="width:31px;height:31px" onclick="editTaskModal('${t.id}')">•••</button></div>
            </article>`).join("")}
          </div>
        </section>`;
      }).join("")}
    </div>`;
  wireKanban();
}

function wireKanban(){
  let dragged=null;
  document.querySelectorAll(".kanban-card").forEach(card=>{
    card.addEventListener("dragstart",()=>{dragged=card.dataset.taskId;card.classList.add("dragging")});
    card.addEventListener("dragend",()=>card.classList.remove("dragging"));
  });
  document.querySelectorAll("[data-drop-status]").forEach(zone=>{
    zone.addEventListener("dragover",e=>{e.preventDefault();zone.closest(".kanban-column").classList.add("kanban-drop-active")});
    zone.addEventListener("dragleave",()=>zone.closest(".kanban-column").classList.remove("kanban-drop-active"));
    zone.addEventListener("drop",e=>{
      e.preventDefault();
      zone.closest(".kanban-column").classList.remove("kanban-drop-active");
      const task=data.tasks.find(t=>t.id===dragged);
      if(!task)return;
      task.status=zone.dataset.dropStatus;
      task.completed=task.status==="done";
      if(task.status==="today"&&!task.date)task.date=todayISO();
      saveData();renderKanban();toast("Estado atualizado.");
    });
  });
}

let focusInterval=null;
function formatTimer(sec){
  sec=Math.max(0,Math.round(sec));
  return `${String(Math.floor(sec/60)).padStart(2,"0")}:${String(sec%60).padStart(2,"0")}`;
}
function focusTodayMinutes(){
  return Math.round((data.focus.sessions||[]).filter(s=>s.date===todayISO()).reduce((sum,s)=>sum+s.minutes,0));
}
function renderFocus(){
  setHeader("Modo de foco","Trabalha sem distrações e mede o tempo real");
  const duration=data.focus.duration||1500;
  const remaining=data.focus.remaining??duration;
  const progress=Math.max(0,Math.min(100,(duration-remaining)/duration*100));
  const today=focusTodayMinutes();
  const week=(data.focus.sessions||[]).filter(s=>(Date.now()-new Date(s.date).getTime())<7*86400000).reduce((sum,s)=>sum+s.minutes,0);
  document.querySelector("#pageContent").innerHTML=`
    <div class="focus-layout">
      <div class="card focus-card">
        <div class="focus-ring" style="--focus-progress:${progress}%">
          <div><div class="focus-time" id="focusTime">${formatTimer(remaining)}</div><div class="focus-label">${data.focus.running?"Sessão em curso":"Pronto para começar"}</div></div>
        </div>
        <div class="focus-actions">
          <button class="primary-button" onclick="toggleFocus()">${data.focus.running?icons.pause:icons.play}${data.focus.running?"Pausar":"Começar"}</button>
          <button class="secondary-button" onclick="resetFocus()">Reiniciar</button>
        </div>
        <div class="focus-presets">
          ${[15,25,45,60].map(m=>`<button class="filter-chip ${duration===m*60?"active":""}" onclick="setFocusDuration(${m})">${m} min</button>`).join("")}
        </div>
      </div>
      <div class="focus-stats">
        <div class="card focus-stat"><span class="metric-label">Hoje</span><strong>${today} min</strong><small>tempo de foco acumulado</small></div>
        <div class="card focus-stat"><span class="metric-label">Últimos 7 dias</span><strong>${week} min</strong><small>trabalho profundo registado</small></div>
        <div class="card focus-stat"><span class="metric-label">Sessões</span><strong>${(data.focus.sessions||[]).length}</strong><small>sessões concluídas</small></div>
      </div>
    </div>`;
}

window.setFocusDuration=minutes=>{
  stopFocusInterval();
  data.focus.duration=minutes*60;
  data.focus.remaining=minutes*60;
  data.focus.running=false;
  saveData();renderFocus();
};
window.toggleFocus=()=>{
  data.focus.running=!data.focus.running;
  data.focus.lastTick=Date.now();
  saveData();
  if(data.focus.running)startFocusInterval(); else stopFocusInterval();
  renderFocus();
};
window.resetFocus=()=>{
  stopFocusInterval();
  data.focus.running=false;
  data.focus.remaining=data.focus.duration||1500;
  saveData();renderFocus();
};
function startFocusInterval(){
  stopFocusInterval();
  focusInterval=setInterval(()=>{
    if(!data.focus.running)return;
    data.focus.remaining=Math.max(0,(data.focus.remaining??data.focus.duration)-1);
    if(data.focus.remaining<=0){
      data.focus.running=false;
      data.focus.sessions.push({id:uid(),date:todayISO(),minutes:Math.round((data.focus.duration||1500)/60)});
      stopFocusInterval();
      toast("Sessão de foco concluída.");
      if("Notification" in window&&Notification.permission==="granted")new Notification("Sessão concluída",{body:"Boa execução. Faz uma pausa curta."});
      saveData();renderFocus();return;
    }
    saveData();
    const el=document.querySelector("#focusTime");
    if(el)el.textContent=formatTimer(data.focus.remaining);
    const ring=document.querySelector(".focus-ring");
    if(ring)ring.style.setProperty("--focus-progress",`${(data.focus.duration-data.focus.remaining)/data.focus.duration*100}%`);
  },1000);
}
function stopFocusInterval(){if(focusInterval){clearInterval(focusInterval);focusInterval=null}}

function renderStats(){
  setHeader("Estatísticas","Vê progresso real, não apenas intenção");
  const last7=[...Array(7)].map((_,i)=>{
    const d=new Date();d.setDate(d.getDate()-(6-i));return d.toISOString().slice(0,10)
  });
  const completedByDay=last7.map(date=>data.tasks.filter(t=>t.completed&&(t.completedAt||t.date)===date).length);
  const max=Math.max(1,...completedByDay);
  const completed=data.tasks.filter(t=>t.completed).length;
  const total=data.tasks.length;
  const score=total?Math.round(completed/total*100):0;
  const focus=focusTodayMinutes();
  const critical=data.tasks.filter(t=>!t.completed&&t.priority==="critical").length;
  document.querySelector("#pageContent").innerHTML=`
    <div class="stats-grid">
      <div class="card metric-card"><span class="metric-label">Conclusão global</span><strong>${score}%</strong><small>${completed} concluídas em ${total}</small></div>
      <div class="card metric-card"><span class="metric-label">Trabalho profundo</span><strong>${focus} min</strong><small>registado hoje</small></div>
      <div class="card metric-card"><span class="metric-label">Atenção necessária</span><strong>${critical}</strong><small>tarefas críticas abertas</small></div>
    </div>
    <div class="grid cols-2">
      <div class="card chart-card">
        <div class="section-header"><h2>Tarefas concluídas</h2><span class="badge">7 dias</span></div>
        <div class="bar-chart">${completedByDay.map((v,i)=>`<div class="bar-group"><div class="bar" style="height:${Math.max(4,v/max*100)}%"></div><span>${new Intl.DateTimeFormat("pt-PT",{weekday:"short"}).format(new Date(last7[i]))}</span></div>`).join("")}</div>
      </div>
      <div class="card chart-card">
        <div class="section-header"><h2>Índice de execução</h2><span class="badge">Global</span></div>
        <div class="productivity-score" style="--score:${score}%"><strong>${score}%</strong></div>
        <p style="text-align:center;color:var(--muted);font-size:11px">Quanto mais tarefas importantes concluis, mais útil se torna este indicador.</p>
      </div>
    </div>`;
}

function renderSettings(){
  setHeader("Definições","Controlo dos dados e notificações");
  const s=data.settings;
  document.querySelector("#pageContent").innerHTML=`<div class="card section-card"><div class="list">
    ${setting("Notificações","Permite alertas do browser enquanto o site estiver aberto.","notificationsEnabled",s.notificationsEnabled)}
    ${setting("Modo silencioso","Bloqueia temporariamente todos os lembretes.","quietMode",s.quietMode)}
    <div class="setting-row"><div><strong>Não incomodar</strong><span>Horário sem notificações.</span></div><div><input type="time" value="${s.dndStart}" onchange="setTime('dndStart',this.value)"> <input type="time" value="${s.dndEnd}" onchange="setTime('dndEnd',this.value)"></div></div>
    <div class="setting-row"><div><strong>Testar notificação</strong><span>Confirma que os alertas estão ativos.</span></div><button class="secondary-button" onclick="testNotification()">Testar</button></div>
    <div class="setting-row"><div><strong>Exportar dados</strong><span>Cria um backup JSON.</span></div><button class="secondary-button" onclick="exportData()">Exportar</button></div>
    <div class="setting-row"><div><strong>Importar dados</strong><span>Restaura um backup anterior.</span></div><button class="secondary-button" onclick="document.querySelector('#importFile').click()">Importar</button><input id="importFile" type="file" accept=".json" hidden onchange="importData(this.files[0])"></div>
  </div></div>`;
}

function render(){
  const map={home:renderHome,today:renderToday,tasks:renderTasks,goals:renderGoals,calendar:renderCalendar,folders:renderFolders,finance:renderFinance,notes:renderNotes,reminders:renderReminders,settings:renderSettings};
  (map[currentPage]||renderHome)();
  renderNav();
}

window.setPriorityFilter=value=>{
  window.taskPriorityFilter=value;
  renderTasks();
};

window.navigate=p=>{
  currentPage=p;
  document.querySelector("#sidebar").classList.remove("open");
  render();
};

window.toggleTask=id=>{const t=data.tasks.find(x=>x.id===id);if(t){t.completed=!t.completed;saveData();render()}}
window.deleteTask=id=>{data.tasks=data.tasks.filter(x=>x.id!==id);saveData();render()}
window.cyclePriority=id=>{
  const order=["low","normal","high","critical"];
  const task=data.tasks.find(t=>t.id===id);
  if(!task)return;
  const current=order.indexOf(task.priority||"normal");
  task.priority=order[(current+1)%order.length];
  saveData();
  render();
  toast(`Prioridade: ${priorityInfo(task.priority).label}`);
};
window.setTaskPriority=(id,priority)=>{
  const task=data.tasks.find(t=>t.id===id);
  if(!task||!PRIORITIES[priority])return;
  task.priority=priority;
  saveData();
  render();
};
window.toggleSetting=async k=>{
  if(k==="notificationsEnabled"&&!data.settings.notificationsEnabled){
    const permission=await Notification.requestPermission();
    data.settings.notificationsEnabled=permission==="granted";
  }else data.settings[k]=!data.settings[k];
  saveData();render();
};
window.setTime=(k,v)=>{data.settings[k]=v;saveData()}
window.testNotification=async()=>{
  if(Notification.permission!=="granted"){const p=await Notification.requestPermission();if(p!=="granted"){toast("Permissão recusada pelo browser.");return}}
  new Notification("Área do Tiago",{body:"As notificações estão a funcionar."});
  toast("Notificação enviada.");
};


window.toggleFolder=id=>{
  const folder=data.folders.find(f=>f.id===id);
  if(!folder)return;
  folder.isOpen=!folder.isOpen;
  saveData();
  renderFolders();
};

window.taskModalForFolder=id=>{
  const folder=data.folders.find(f=>f.id===id);
  if(!folder)return;
  taskModal("",folder.name);
};

window.deleteFolder=id=>{
  const folder=data.folders.find(f=>f.id===id);
  if(!folder)return;

  const linkedTasks=data.tasks.filter(t=>t.folder===folder.name).length;
  const message=linkedTasks
    ? `A pasta "${folder.name}" tem ${linkedTasks} tarefa${linkedTasks===1?"":"s"}. As tarefas não serão eliminadas; ficarão sem pasta.`
    : `Eliminar a pasta "${folder.name}"?`;

  confirmModal("Eliminar pasta",message,()=>{
    data.tasks.forEach(task=>{
      if(task.folder===folder.name)task.folder="";
    });
    data.folders=data.folders.filter(f=>f.id!==id);
    saveData();
    closeModal();
    renderFolders();
    toast("Pasta eliminada.");
  });
};

function confirmModal(title,message,onConfirm){
  document.querySelector("#modalRoot").innerHTML=`
    <div class="modal-backdrop">
      <div class="modal confirm-modal">
        <div class="confirm-icon">${icons.trash}</div>
        <h2>${escapeHtml(title)}</h2>
        <p>${escapeHtml(message)}</p>
        <div class="modal-actions">
          <button class="secondary-button" id="cancelModal">Cancelar</button>
          <button class="danger-button" id="confirmModal">Eliminar</button>
        </div>
      </div>
    </div>`;
  document.querySelector("#cancelModal").onclick=closeModal;
  document.querySelector("#confirmModal").onclick=onConfirm;
}

function modal(title,body,fn){
  document.querySelector("#modalRoot").innerHTML=`<div class="modal-backdrop"><div class="modal"><h2>${title}</h2>${body}<div class="modal-actions"><button class="secondary-button" id="cancelModal">Cancelar</button><button class="primary-button" id="saveModal">Guardar</button></div></div></div>`;
  document.querySelector("#cancelModal").onclick=()=>document.querySelector("#modalRoot").innerHTML="";
  document.querySelector("#saveModal").onclick=fn;
}
function val(id){return document.querySelector("#"+id)?.value.trim()||""}
function closeModal(){document.querySelector("#modalRoot").innerHTML=""}

window.taskModal=(date="",presetFolder="")=>modal("Nova tarefa",`
  <div class="form-grid">
    <div class="field"><label>Título</label><input id="mTitle" autofocus></div>
    <div class="form-grid two">
      <div class="field"><label>Data</label><input id="mDate" type="date" value="${date}"></div>
      <div class="field"><label>Prioridade</label><select id="mPriority"><option value="critical">Crítica</option><option value="high">Alta</option><option value="normal" selected>Normal</option><option value="low">Baixa</option></select></div>
    </div>
    <div class="form-grid two">
      <div class="field"><label>Estado</label><select id="mStatus"><option value="backlog">Backlog</option><option value="today">Hoje</option><option value="doing">Em progresso</option><option value="done">Concluído</option></select></div>
      <div class="field"><label>Pasta</label><select id="mFolder"><option value="">Sem pasta</option>${data.folders.map(f=>`<option value="${escapeHtml(f.name)}" ${f.name===presetFolder?"selected":""}>${escapeHtml(f.name)}</option>`).join("")}</select></div>
    </div>
    <div class="field"><label>Subtarefas <small style="color:var(--muted)">(uma por linha)</small></label><textarea id="mSubtasks" rows="4" placeholder="Pesquisar produto&#10;Criar página&#10;Lançar campanha"></textarea></div>
  </div>`,()=>{
    if(!val("mTitle"))return;
    const status=val("mStatus")||"backlog";
    data.tasks.push({id:uid(),title:val("mTitle"),date:val("mDate"),folder:val("mFolder"),priority:val("mPriority")||"normal",status,completed:status==="done",completedAt:status==="done"?todayISO():"",subtasks:val("mSubtasks").split("\n").map(x=>x.trim()).filter(Boolean).map(title=>({id:uid(),title,completed:false}))});
    saveData();closeModal();render();toast("Tarefa adicionada.");
  });

window.reminderModal=()=>modal("Novo lembrete",`<div class="form-grid"><div class="field"><label>Título</label><input id="mTitle"></div><div class="field"><label>Data e hora</label><input id="mDateTime" type="datetime-local"></div><div class="field"><label>Nota</label><textarea id="mNote"></textarea></div></div>`,()=>{if(!val("mTitle")||!val("mDateTime"))return;data.reminders.push({id:uid(),title:val("mTitle"),note:val("mNote"),timestamp:new Date(val("mDateTime")).getTime(),completed:false,notified:false});saveData();closeModal();render();toast("Lembrete criado.")});

window.goalModal=id=>{const g=data.goals.find(x=>x.id===id);modal(g?"Editar objetivo":"Novo objetivo",`<div class="form-grid"><div class="field"><label>Título</label><input id="mTitle" value="${escapeHtml(g?.title||"")}"></div><div class="form-grid two"><div class="field"><label>Atual</label><input id="mCurrent" type="number" value="${g?.current||0}"></div><div class="field"><label>Meta</label><input id="mTarget" type="number" value="${g?.target||100}"></div></div><div class="field"><label>Próximo passo</label><input id="mNext" value="${escapeHtml(g?.nextStep||"")}"></div></div>`,()=>{const o=g||{id:uid(),type:"money",fixed:false};o.title=val("mTitle");o.current=+val("mCurrent");o.target=+val("mTarget");o.nextStep=val("mNext");if(!g)data.goals.push(o);saveData();closeModal();render()})};


window.editTaskModal=id=>{
  const task=data.tasks.find(t=>t.id===id);if(!task)return;
  modal("Editar tarefa",`
    <div class="form-grid">
      <div class="field"><label>Título</label><input id="mTitle" value="${escapeHtml(task.title)}"></div>
      <div class="form-grid two">
        <div class="field"><label>Data</label><input id="mDate" type="date" value="${task.date||""}"></div>
        <div class="field"><label>Prioridade</label><select id="mPriority">${Object.entries(PRIORITIES).map(([k,p])=>`<option value="${k}" ${task.priority===k?"selected":""}>${p.label}</option>`).join("")}</select></div>
      </div>
      <div class="form-grid two">
        <div class="field"><label>Estado</label><select id="mStatus">${[["backlog","Backlog"],["today","Hoje"],["doing","Em progresso"],["done","Concluído"]].map(([k,l])=>`<option value="${k}" ${(task.status||"backlog")===k?"selected":""}>${l}</option>`).join("")}</select></div>
        <div class="field"><label>Pasta</label><select id="mFolder"><option value="">Sem pasta</option>${data.folders.map(f=>`<option value="${escapeHtml(f.name)}" ${task.folder===f.name?"selected":""}>${escapeHtml(f.name)}</option>`).join("")}</select></div>
      </div>
      <div class="field"><label>Subtarefas</label><div class="subtask-list">${(task.subtasks||[]).map(s=>`<label class="subtask-item"><input type="checkbox" data-subtask="${s.id}" ${s.completed?"checked":""}><span>${escapeHtml(s.title)}</span></label>`).join("")}</div><textarea id="mSubtasks" rows="3" placeholder="Adicionar novas subtarefas, uma por linha"></textarea></div>
    </div>`,()=>{
      const status=val("mStatus");
      task.title=val("mTitle")||task.title;task.date=val("mDate");task.priority=val("mPriority");task.folder=val("mFolder");task.status=status;task.completed=status==="done";
      document.querySelectorAll("[data-subtask]").forEach(cb=>{const s=task.subtasks.find(x=>x.id===cb.dataset.subtask);if(s)s.completed=cb.checked});
      const additions=val("mSubtasks").split("\n").map(x=>x.trim()).filter(Boolean).map(title=>({id:uid(),title,completed:false}));
      task.subtasks=[...(task.subtasks||[]),...additions];
      if(task.completed&&!task.completedAt)task.completedAt=todayISO();if(!task.completed)task.completedAt="";
      saveData();closeModal();render();toast("Tarefa atualizada.");
    });
};

window.folderModal=()=>modal("Nova pasta",`<div class="field"><label>Nome</label><input id="mTitle"></div>`,()=>{if(!val("mTitle"))return;data.folders.push({id:uid(),name:val("mTitle"),isOpen:true});saveData();closeModal();render()});
window.noteModal=()=>modal("Nova nota",`<div class="form-grid"><div class="field"><label>Título</label><input id="mTitle"></div><div class="field"><label>Conteúdo</label><textarea id="mNote"></textarea></div></div>`,()=>{if(!val("mTitle"))return;data.notes.push({id:uid(),title:val("mTitle"),content:val("mNote")});saveData();closeModal();render()});
window.financeModal=()=>modal("Novo movimento",`<div class="form-grid"><div class="field"><label>Descrição</label><input id="mTitle"></div><div class="form-grid two"><div class="field"><label>Tipo</label><select id="mType"><option value="income">Entrada</option><option value="expense">Saída</option></select></div><div class="field"><label>Valor (€)</label><input id="mAmount" type="number"></div></div><div class="field"><label>Data</label><input id="mDate" type="date" value="${todayISO()}"></div></div>`,()=>{if(!val("mTitle")||!+val("mAmount"))return;data.finance.entries.push({id:uid(),title:val("mTitle"),type:val("mType"),amount:+val("mAmount"),date:val("mDate")});saveData();closeModal();render();toast("Movimento guardado.")});

function notificationsAllowed(){
  const s=data.settings;
  if(!s.notificationsEnabled||s.quietMode)return false;
  const n=new Date(),m=n.getHours()*60+n.getMinutes(),p=x=>x.split(":").map(Number),[sh,sm]=p(s.dndStart),[eh,em]=p(s.dndEnd),a=sh*60+sm,b=eh*60+em;
  return a>b?!(m>=a||m<b):!(m>=a&&m<b);
}

function checkReminders(){
  if(!notificationsAllowed()||Notification.permission!=="granted")return;
  let changed=false;
  data.reminders.forEach(r=>{
    if(!r.completed&&!r.notified&&r.timestamp<=Date.now()){
      new Notification(r.title,{body:r.note||"Tens um lembrete pendente."});
      r.notified=true;changed=true;
    }
  });
  if(changed)saveData();
}


function searchableItems(){
  const items=[];

  data.tasks.forEach(task=>items.push({
    type:"Tarefa",
    icon:icons.tasks,
    title:task.title,
    subtitle:`${priorityInfo(task.priority).label}${task.folder?" · "+task.folder:""}${task.date?" · "+fmtDate(task.date):""}`,
    keywords:`${task.title} ${task.folder||""} ${priorityInfo(task.priority).label}`,
    action:()=>{closeSearch();navigate("tasks")}
  }));

  data.notes.forEach(note=>items.push({
    type:"Nota",
    icon:icons.notes,
    title:note.title,
    subtitle:(note.content||"").slice(0,90),
    keywords:`${note.title} ${note.content||""}`,
    action:()=>{closeSearch();navigate("notes")}
  }));

  data.folders.forEach(folder=>items.push({
    type:"Pasta",
    icon:icons.folders,
    title:folder.name,
    subtitle:`${data.tasks.filter(t=>t.folder===folder.name).length} tarefas`,
    keywords:folder.name,
    action:()=>{
      folder.isOpen=true;
      saveData();
      closeSearch();
      navigate("folders");
    }
  }));

  data.goals.forEach(goal=>items.push({
    type:"Objetivo",
    icon:icons.goals,
    title:goal.title,
    subtitle:`${progress(goal)}% concluído`,
    keywords:`${goal.title} ${goal.nextStep||""}`,
    action:()=>{closeSearch();navigate("goals")}
  }));

  (data.finance.entries||[]).forEach(entry=>items.push({
    type:"Movimento",
    icon:icons.finance,
    title:entry.title,
    subtitle:`${entry.type==="income"?"+":"-"}${eur(entry.amount)} · ${fmtDate(entry.date)}`,
    keywords:`${entry.title} ${entry.amount}`,
    action:()=>{closeSearch();navigate("finance")}
  }));

  data.reminders.forEach(reminder=>items.push({
    type:"Lembrete",
    icon:icons.reminders,
    title:reminder.title,
    subtitle:new Date(reminder.timestamp).toLocaleString("pt-PT"),
    keywords:`${reminder.title} ${reminder.note||""}`,
    action:()=>{closeSearch();navigate("reminders")}
  }));

  return items;
}

function commandItems(query){
  const q=query.trim().toLowerCase();
  const commands=[
    {command:"/task",label:"Criar tarefa",icon:icons.tasks,run:()=>{closeSearch();taskModal()}},
    {command:"/note",label:"Criar nota",icon:icons.notes,run:()=>{closeSearch();noteModal()}},
    {command:"/money",label:"Registar movimento",icon:icons.finance,run:()=>{closeSearch();financeModal()}},
    {command:"/folder",label:"Criar pasta",icon:icons.folders,run:()=>{closeSearch();folderModal()}},
    {command:"/goal",label:"Criar objetivo",icon:icons.goals,run:()=>{closeSearch();goalModal()}},
    {command:"/reminder",label:"Criar lembrete",icon:icons.reminders,run:()=>{closeSearch();reminderModal()}}
  ];
  return commands.filter(c=>!q||c.command.includes(q)||c.label.toLowerCase().includes(q));
}

let activeSearchIndex=0;
let currentSearchActions=[];

function openSearch(){
  document.querySelector("#modalRoot").innerHTML=`
    <div class="search-backdrop" id="searchBackdrop">
      <div class="command-palette">
        <div class="command-input-wrap">
          <span class="command-search-icon">${icons.search}</span>
          <input id="globalSearchInput" placeholder="Pesquisar tarefas, notas, pastas... ou escrever /task" autocomplete="off">
          <kbd>ESC</kbd>
        </div>
        <div class="command-results" id="globalSearchResults"></div>
        <div class="command-footer">
          <span>↑↓ navegar</span>
          <span>↵ abrir</span>
          <span>Comandos: /task /note /money /folder /goal</span>
        </div>
      </div>
    </div>`;

  const input=document.querySelector("#globalSearchInput");
  input.addEventListener("input",()=>renderSearchResults(input.value));
  input.addEventListener("keydown",handleSearchKeys);
  document.querySelector("#searchBackdrop").addEventListener("mousedown",e=>{
    if(e.target.id==="searchBackdrop")closeSearch();
  });
  renderSearchResults("");
  requestAnimationFrame(()=>input.focus());
}

function closeSearch(){
  document.querySelector("#modalRoot").innerHTML="";
  activeSearchIndex=0;
  currentSearchActions=[];
}

function renderSearchResults(query){
  const resultRoot=document.querySelector("#globalSearchResults");
  if(!resultRoot)return;

  const q=query.trim().toLowerCase();
  let resultItems=[];

  if(q.startsWith("/")){
    resultItems=commandItems(q).map(c=>({
      type:"Comando",
      icon:c.icon,
      title:c.command,
      subtitle:c.label,
      action:c.run
    }));
  }else{
    const all=searchableItems();
    resultItems=(q
      ? all.filter(item=>`${item.title} ${item.subtitle} ${item.keywords}`.toLowerCase().includes(q))
      : all.slice(0,10)
    ).slice(0,20);
  }

  activeSearchIndex=Math.min(activeSearchIndex,Math.max(0,resultItems.length-1));
  currentSearchActions=resultItems.map(item=>item.action);

  resultRoot.innerHTML=resultItems.length
    ? resultItems.map((item,index)=>`
      <button class="command-result ${index===activeSearchIndex?"active":""}" data-search-index="${index}">
        <span class="command-result-icon">${item.icon}</span>
        <span class="command-result-text">
          <strong>${escapeHtml(item.title)}</strong>
          <small>${escapeHtml(item.subtitle)}</small>
        </span>
        <span class="command-result-type">${escapeHtml(item.type)}</span>
      </button>
    `).join("")
    : `<div class="command-empty">Nenhum resultado encontrado.</div>`;

  resultRoot.querySelectorAll("[data-search-index]").forEach(button=>{
    button.addEventListener("mouseenter",()=>{
      activeSearchIndex=Number(button.dataset.searchIndex);
      updateSearchSelection();
    });
    button.addEventListener("click",()=>{
      const action=currentSearchActions[Number(button.dataset.searchIndex)];
      if(action)action();
    });
  });
}

function updateSearchSelection(){
  document.querySelectorAll("[data-search-index]").forEach(button=>{
    button.classList.toggle("active",Number(button.dataset.searchIndex)===activeSearchIndex);
  });
  document.querySelector(`[data-search-index="${activeSearchIndex}"]`)?.scrollIntoView({block:"nearest"});
}

function handleSearchKeys(event){
  if(event.key==="ArrowDown"){
    event.preventDefault();
    activeSearchIndex=Math.min(currentSearchActions.length-1,activeSearchIndex+1);
    updateSearchSelection();
  }else if(event.key==="ArrowUp"){
    event.preventDefault();
    activeSearchIndex=Math.max(0,activeSearchIndex-1);
    updateSearchSelection();
  }else if(event.key==="Enter"){
    event.preventDefault();
    currentSearchActions[activeSearchIndex]?.();
  }else if(event.key==="Escape"){
    closeSearch();
  }
}

document.addEventListener("keydown",event=>{
  const target=event.target;
  const writing=target instanceof HTMLInputElement||target instanceof HTMLTextAreaElement||target instanceof HTMLSelectElement;

  if((event.metaKey||event.ctrlKey)&&event.key.toLowerCase()==="k"){
    event.preventDefault();
    openSearch();
    return;
  }

  if(event.key==="/"&&!writing&&!document.querySelector(".modal-backdrop")&&!document.querySelector(".search-backdrop")){
    event.preventDefault();
    openSearch();
    requestAnimationFrame(()=>{
      const input=document.querySelector("#globalSearchInput");
      if(input){
        input.value="/";
        renderSearchResults("/");
        input.focus();
      }
    });
  }
});


function applyTheme(){
  const mode=data.settings.theme||"system";
  const dark=mode==="dark"||(mode==="system"&&window.matchMedia("(prefers-color-scheme: dark)").matches);
  document.documentElement.dataset.theme=dark?"dark":"light";
}
window.setTheme=mode=>{data.settings.theme=mode;saveData();applyTheme();renderSettings()};

function openQuickSheet(){
  document.querySelector("#modalRoot").innerHTML=`
    <div class="mobile-sheet-backdrop" onclick="if(event.target===this)closeModal()">
      <div class="mobile-sheet">
        <div class="sheet-handle"></div><h2 class="sheet-title">Adicionar rapidamente</h2>
        <div class="quick-actions-grid">
          <button class="quick-action" onclick="closeModal();taskModal()"><span class="nav-icon">${icons.tasks}</span><strong>Tarefa</strong></button>
          <button class="quick-action" onclick="closeModal();noteModal()"><span class="nav-icon">${icons.notes}</span><strong>Nota</strong></button>
          <button class="quick-action" onclick="closeModal();folderModal()"><span class="nav-icon">${icons.folders}</span><strong>Pasta</strong></button>
          <button class="quick-action" onclick="closeModal();financeModal()"><span class="nav-icon">${icons.finance}</span><strong>Movimento</strong></button>
          <button class="quick-action" onclick="closeModal();goalModal()"><span class="nav-icon">${icons.goals}</span><strong>Objetivo</strong></button>
          <button class="quick-action" onclick="closeModal();reminderModal()"><span class="nav-icon">${icons.reminders}</span><strong>Lembrete</strong></button>
        </div>
      </div>
    </div>`;
}
function renderMobileNav(){
  const items=[["home","Início"],["today","Hoje"],["tasks","Tarefas"],["focus","Foco"],["more","Mais"]];
  document.querySelector("#mobileBottomNav").innerHTML=items.map(([id,label])=>`<button class="mobile-nav-item ${currentPage===id?"active":""}" data-mobile-page="${id}"><span class="nav-icon">${icons[id]}</span><span>${label}</span></button>`).join("");
  document.querySelectorAll("[data-mobile-page]").forEach(b=>b.onclick=()=>{
    if(b.dataset.mobilePage==="more"){
      document.querySelector("#sidebar").classList.add("open");
      document.querySelector("#sidebarOverlay").classList.add("show");
      return;
    }
    navigate(b.dataset.mobilePage);
  });
}

window.exportData=()=>{
  const blob=new Blob([JSON.stringify(data,null,2)],{type:"application/json"});
  const a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download="area-do-tiago-backup.json";a.click();URL.revokeObjectURL(a.href);
};
window.importData=file=>{
  if(!file)return;
  const reader=new FileReader();
  reader.onload=()=>{try{data=JSON.parse(reader.result);saveData();render();toast("Dados importados.")}catch{toast("Ficheiro inválido.")}};
  reader.readAsText(file);
};

window.installApp=async()=>{
  if(!deferredInstallPrompt)return;
  deferredInstallPrompt.prompt();
  await deferredInstallPrompt.userChoice;
  deferredInstallPrompt=null;
  render();
};

window.addEventListener("beforeinstallprompt",e=>{e.preventDefault();deferredInstallPrompt=e;render()});
document.querySelector("#quickAdd").onclick=()=>taskModal();
document.querySelector("#globalSearchButton").onclick=openSearch;
document.querySelector("#mobileFab").onclick=openQuickSheet;
document.querySelector("#sidebarOverlay").onclick=()=>{document.querySelector("#sidebar").classList.remove("open");document.querySelector("#sidebarOverlay").classList.remove("show")};
document.querySelector("#quietButton").onclick=()=>{data.settings.quietMode=!data.settings.quietMode;saveData();toast(data.settings.quietMode?"Notificações silenciadas.":"Notificações reativadas.");if(currentPage==="settings")render()};
document.querySelector("#mobileMenu").onclick=()=>{document.querySelector("#sidebar").classList.toggle("open");document.querySelector("#sidebarOverlay").classList.toggle("show")};

if("serviceWorker" in navigator)navigator.serviceWorker.register("service-worker.js");
seed();
renderNav();
render();
setInterval(checkReminders,30000);
