// WADT — 2. laboratorijas darbs, 10. variants.
const h = React.createElement;
const KEY = 'wadt-planner-v1';
const examples = [
  {id:'1', title:'Sagatavot projekta pasi', done:true},
  {id:'2', title:'Izstrādāt React lietotni', done:true},
  {id:'3', title:'Pārbaudīt lietotnes funkcijas', done:false},
  {id:'4', title:'Iesniegt projektu GitHub', done:false}
];
function load() {
  try {
    const data = JSON.parse(localStorage.getItem(KEY));
    if (data && Array.isArray(data.tasks) && data.tasks.every(t => t && typeof t.id === 'string' && typeof t.title === 'string' && typeof t.done === 'boolean'))
      return {tasks:data.tasks, dark:data.dark === true};
  } catch (e) { /* Ja krātuve nav pieejama, izmanto piemērus. */ }
  return {tasks:examples, dark:false};
}
class Planner extends React.Component {
  constructor(props) {
    super(props);
    this.state = {...load(), input:'', filter:'all', editing:null, draft:'', notice:'', storageError:false};
    this.counter = 0;
  }
  componentDidMount() { this.save(); }
  componentDidUpdate(p,s) { if (s.tasks !== this.state.tasks || s.dark !== this.state.dark) this.save(); }
  save() {
    try {
      localStorage.setItem(KEY, JSON.stringify({tasks:this.state.tasks,dark:this.state.dark}));
      if (this.state.storageError) this.setState({storageError:false});
    } catch (e) { if (!this.state.storageError) this.setState({storageError:true}); }
  }
  add(e) {
    e.preventDefault();
    const title = this.state.input.trim();
    if (!title) return this.setState({notice:'Ievadiet uzdevuma nosaukumu.'});
    const task = {id:Date.now().toString(36)+'-'+(++this.counter),title,done:false};
    this.setState(s => ({tasks:[...s.tasks,task],input:'',filter:'all',notice:'Uzdevums pievienots.'}));
  }
  toggle(id) { this.setState(s=>({tasks:s.tasks.map(t=>t.id===id?{...t,done:!t.done}:t),notice:'Statuss mainīts.'})); }
  remove(id) { this.setState(s=>({tasks:s.tasks.filter(t=>t.id!==id),editing:s.editing===id?null:s.editing,notice:'Uzdevums dzēsts.'})); }
  saveEdit(e) {
    e.preventDefault();
    const title=this.state.draft.trim();
    if(!title) return this.setState({notice:'Nosaukums nedrīkst būt tukšs.'});
    this.setState(s=>({tasks:s.tasks.map(t=>t.id===s.editing?{...t,title}:t),editing:null,notice:'Izmaiņas saglabātas.'}));
  }
  task(t) {
    const editing=this.state.editing===t.id;
    return h('li',{key:t.id,className:'task'+(t.done?' done':'')},
      h('input',{type:'checkbox',className:'check',checked:t.done,onChange:()=>this.toggle(t.id),'aria-label':'Mainīt statusu: '+t.title}),
      editing?h('form',{className:'edit-form',onSubmit:e=>this.saveEdit(e)},
        h('input',{value:this.state.draft,autoFocus:true,maxLength:160,'aria-label':'Rediģēt nosaukumu',onChange:e=>this.setState({draft:e.target.value}),onKeyDown:e=>{if(e.key==='Escape')this.setState({editing:null});}}),
        h('button',{className:'primary small',type:'submit'},'Saglabāt'),h('button',{className:'small',type:'button',onClick:()=>this.setState({editing:null})},'Atcelt')):
        h('div',{className:'task-text'},h('strong',{className:'task-title'},t.title),h('span',{className:'task-status'},t.done?'Pabeigts':'Jāizpilda')),
      !editing&&h('div',{className:'actions'},h('button',{className:'small',onClick:()=>this.setState({editing:t.id,draft:t.title,notice:''}),'aria-label':'Rediģēt: '+t.title},'Rediģēt'),h('button',{className:'small danger',onClick:()=>this.remove(t.id),'aria-label':'Dzēst: '+t.title},'Dzēst')));
  }
  render() {
    const s=this.state, done=s.tasks.filter(t=>t.done).length, total=s.tasks.length, percent=total?Math.round(done/total*100):0;
    const shown=s.tasks.filter(t=>s.filter==='all'||(s.filter==='done'?t.done:!t.done));
    return h('div',{className:'app'+(s.dark?' dark':'')},h('main',{className:'shell'},
      h('header',{className:'topbar'},h('div',{className:'brand'},h('span',{className:'brand-icon','aria-hidden':'true'},'✓'),'Mans plānotājs'),h('button',{className:'theme-button','aria-label':'Mainīt krāsu tēmu',onClick:()=>this.setState(v=>({dark:!v.dark}))},s.dark?'☀ Gaišā tēma':'☾ Tumšā tēma')),
      h('section',{className:'hero'},h('div',null,h('p',{className:'eyebrow'},'MANA DARBA TELPA'),h('h1',null,'Tavi uzdevumi.'),h('p',{className:'subtitle'},'Plāno, izpildi un seko līdzi savam progresam.')),
        h('div',{className:'progress'},h('div',{className:'progress-top'},h('span',null,'Kopējais progress'),h('strong',null,percent+'%')),h('div',{className:'track',role:'progressbar','aria-label':'Kopējais progress','aria-valuemin':0,'aria-valuemax':100,'aria-valuenow':percent},h('div',{className:'fill',style:{width:percent+'%'}})),h('span',{className:'progress-caption'},done+' no '+total+' uzdevumiem pabeigti'))),
      h('section',{className:'stats','aria-label':'Statistika'},[['Kopā',total,'all'],['Jāizpilda',total-done,'active'],['Pabeigti',done,'done']].map(([label,n,type])=>h('div',{className:'stat '+type,key:type},h('span',{className:'dot','aria-hidden':'true'}),h('div',null,h('span',{className:'stat-label'},label),h('strong',null,n))))),
      h('section',{className:'panel'},h('h2',null,'Uzdevumu saraksts'),h('form',{className:'add-form',onSubmit:e=>this.add(e)},h('input',{value:s.input,maxLength:160,placeholder:'Ieraksti jaunu uzdevumu…','aria-label':'Jauns uzdevums',onChange:e=>this.setState({input:e.target.value})}),h('button',{className:'primary',type:'submit'},'+ Pievienot')),
        h('div',{className:'filters','aria-label':'Uzdevumu filtri'},[['all','Visi'],['active','Aktīvie'],['done','Pabeigtie']].map(([key,label])=>h('button',{key,className:'filter'+(s.filter===key?' selected':''),'aria-pressed':s.filter===key,onClick:()=>this.setState({filter:key,editing:null,notice:''})},label))),
        h('ul',{className:'tasks'},shown.map(t=>this.task(t))),!shown.length&&h('p',{className:'empty'},'Šajā sarakstā nav uzdevumu.'),h('p',{className:'notice',role:'status'},s.notice||'Izvēlies uzdevumu, lai mainītu tā statusu.')),
      h('footer',null,h('span',null,s.storageError?'Brīdinājums: lokālā krātuve nav pieejama.':'● Dati tiek saglabāti šajā pārlūkprogrammā'),h('span',null,'WADT · React · 10. variants'))));
  }
}
ReactDOM.render(h(Planner),document.getElementById('root'));
