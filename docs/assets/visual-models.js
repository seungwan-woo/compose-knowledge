// Teaching models, not a Compose runtime or performance instrumentation.
export function initial(kind) {
  const states = {
    'read-cost': { reads: 10, changes: 2, cost: 50, cached: 3 },
    nan: { updates: 0, mode: 'compare' },
    insets: { ime: 0, remaining: 48, bottom: 48 },
    consumer: { sdk: 35, compatible: false },
    merge: { local: 1, remote: 2, total: 13 },
    effect: { key: 1, sink: 1, keyed: 1, unkeyed: 1, event: 'enter', timeline: [{event:'enter',keyed:1,unkeyed:1}] },
    identity: { model: 0, shown: 0, identity: 1, event: 'enter' },
    lazy: { keys: 'stable', rows: [{id:'A',checked:false,type:'row'},{id:'B',checked:false,type:'row'}], serial: 0 },
    'lazy-review': { keys: 'position', rows: [{id:'A',checked:false,type:'header'},{id:'B',checked:true,type:'row'},{id:'C',checked:false,type:'row'}], serial: 0 },
    cache: { alpha: 80, early: 1, late: 1, draws: 1, size: 160 },
    timer: { mode: 'updated', elapsed: 0, callback: 'A', captured: 'A', fired: '' },
    computed: { input: 0, computed: 1, derived: 1, cachedInput: 0, reads: 1 },
    snapshot: { visible: [0,0], draft: [0,0], pending: false, event: 'initial' },
    restore: { text: '', selection: [0,0], saved: null, event: 'initial' },
    clock: { time: 0 }, phases: { mode: 'composition', offset: 0 },
    semantics: { tree: 'merged' }, node: { property: 'color' },
    intrinsic: { width: 360, font: 100 }, config: { handled: 'no', event: 'initial' },
    flow: { index: 0, last: false, emissions: 0 }, border: { width: 2, radius: 16 },
    resize: { width: 400, pane: 1, structural: false }
  };
  if (!states[kind]) throw new Error(`Unknown visual model: ${kind}`);
  return states[kind];
}
export function step(kind, previous, action, value) {
  if (action === 'reset') return initial(kind);
  const s = structuredClone(previous);
  switch (kind) {
    case 'read-cost':
      s[action] = Number(value);
      s.cached = Math.min(s.reads, s.changes + 1);
      break;
    case 'nan':
      if (action === 'mode') s.mode = value;
      if (action === 'tick') s.updates++;
      break;
    case 'insets':
      s.ime = Number(value);
      s.remaining = Math.max(0, 48 - s.ime);
      s.bottom = s.ime + s.remaining;
      break;
    case 'consumer':
      s.sdk = Number(value);
      s.compatible = s.sdk >= 36;
      break;
    case 'merge':
      s[action] = Number(value);
      s.total = 10 + s.local + s.remote;
      break;
    case 'effect':
      s.event = action;
      if (action !== 'abort') { s.unkeyed++; if (action !== 'same') s.keyed++; }
      if (action === 'key') s.key++;
      if (action === 'sink') s.sink++;
      s.timeline.push({event:action,keyed:s.keyed,unkeyed:s.unkeyed});
      break;
    case 'identity':
      s.model++; s.event = action;
      if (action === 'replace') s.identity++;
      if (action !== 'mutate') s.shown = s.model;
      break;
    case 'lazy':
      if (action === 'keys') return { ...initial(kind), keys: value };
      if (action === 'toggle') s.rows.find(r => r.id === 'B').checked = !s.rows.find(r => r.id === 'B').checked;
      if (action === 'type') s.rows.find(r => r.id === 'B').type = s.rows.find(r => r.id === 'B').type === 'row' ? 'header' : 'row';
      if (action === 'insert') {
        const old = s.rows.map(r => r.checked);
        s.rows.unshift({id:`N${++s.serial}`,checked:false,type:'row'});
        if (s.keys === 'position') s.rows.forEach((r,i) => { r.checked = old[i] ?? false; });
      }
      break;
    case 'lazy-review': {
      if (action === 'keys') return { ...initial(kind), keys: value };
      if (action === 'toggle') {
        const row = s.rows.find(r => r.id === value);
        if (row) row.checked = !row.checked;
      }
      if (action === 'insert' || action === 'reverse') {
        const old = s.rows.map(r => r.checked);
        if (action === 'insert' && s.rows.length < 8) s.rows.unshift({id:`X${++s.serial}`,checked:false,type:'row'});
        if (action === 'reverse') s.rows.reverse();
        if (s.keys === 'position') s.rows.forEach((r,i) => { r.checked = old[i] ?? false; });
      }
      break;
    }
    case 'cache':
      if (action === 'alpha' && s.alpha !== Number(value)) { s.alpha = Number(value); s.early++; s.draws++; }
      if (action === 'resize') { s.size = s.size === 160 ? 240 : 160; s.early++; s.late++; s.draws++; }
      break;
    case 'timer':
      if (action === 'mode') return {...initial(kind), mode:value};
      if (action === 'swap') { s.callback = s.callback === 'A' ? 'B' : 'A'; if (s.mode === 'keyed') { s.elapsed = 0; s.fired = ''; s.captured = s.callback; } }
      if (action === 'tick' && s.elapsed < 3000) { s.elapsed += 1000; if (s.elapsed === 3000) s.fired = s.mode === 'updated' ? s.callback : s.captured; }
      break;
    case 'computed':
      if (action === 'input') s.input = Number(value);
      if (action === 'read') { s.reads++; s.computed++; if (s.cachedInput !== s.input) {s.derived++; s.cachedInput = s.input;} }
      break;
    case 'snapshot':
      if (action === 'stage') {s.draft = [1,1]; s.pending = true; s.event = 'staged';}
      if (action === 'apply' && s.pending) {s.visible = [...s.draft]; s.pending = false; s.event = 'applied';}
      if (action === 'separate') {s.visible[0] = 1; s.event = 'intermediate';}
      if (action === 'finish') {s.visible[1] = 1; s.event = 'finished';}
      break;
    case 'restore':
      if (action === 'text') { s.text = String(value); s.selection = [s.text.length,s.text.length]; }
      if (action === 'selection') s.selection = Array.isArray(value) ? value.map(v=>Math.max(0,Math.min(s.text.length,v))) : [0,s.text.length];
      if (action === 'save') { s.saved = {text:s.text,selection:[...s.selection]}; s.event='saved'; }
      if (action === 'restore') { const saved=s.saved; s.text=saved?.text ?? ''; s.selection=saved?.selection ?? [0,0]; s.event='restored'; }
      break;
    case 'clock': s.time = Math.max(0,Math.min(1000,action === 'advance' ? s.time+16 : Number(value))); break;
    case 'phases': if(action === 'mode') s.mode=value; else s.offset=Number(value); break;
    case 'semantics': s.tree=value; break;
    case 'node': s.property=value; break;
    case 'intrinsic': s[action]=Number(value); break;
    case 'config': if(action === 'handled') s.handled=value; else s.event='changed'; break;
    case 'flow': {s.index=Number(value); const result=s.index>0; if(result!==s.last){s.emissions++;s.last=result;} break;}
    case 'border': s[action]=Number(value); break;
    case 'resize': {s.width=Number(value);const pane=s.width>=600?2:1;s.structural=pane!==s.pane;s.pane=pane;break;}
  }
  return s;
}
