import { initial, step } from './visual-models.js';

// Native controls, no network requests, no autoplay, no persistence.
for (const root of document.querySelectorAll('[data-demo]')) {
  const kind = root.dataset.demo;
  if (kind === 'hit-area') continue;
  const en = root.lang === 'en';
  const t = (ko, english) => en ? english : ko;
  const el = (tag, text, cls) => {const n=document.createElement(tag); if(text!==undefined)n.textContent=text; if(cls)n.className=cls; return n;};
  let state = initial(kind);
  const controls=el('div',undefined,'demo-controls');
  const view=el('div',undefined,'demo-view');
  const status=el('p',undefined,'demo-status'); status.setAttribute('role','status'); status.setAttribute('aria-live','polite'); status.setAttribute('aria-atomic','true');
  const update=(action,value) => {
    const input=controls.querySelector('input[type=text]');
    if(kind==='restore' && action==='save')state=step(kind,state,'selection',[input.selectionStart,input.selectionEnd]);
    state=step(kind,state,action,value); render();
    if(kind==='restore' && (action==='restore' || (action==='selection' && value===undefined))){input.focus();input.setSelectionRange(...state.selection);}
  };
  const button=(ko,enText,action) => {const b=el('button',t(ko,enText));b.type='button';b.dataset.action=action;b.addEventListener('click',()=>update(action));controls.append(b);};
  const select=(ko,enText,action,options) => {
    const label=el('label',t(ko,enText)); const input=el('select');
    for(const [value,koText,enText] of options){const o=el('option',t(koText,enText));o.value=value;input.append(o);}
    input.value=state[action] ?? state.mode ?? state.tree ?? state.property ?? state.keys;
    input.addEventListener('change',()=>update(action,input.value));label.append(input);controls.append(label);
  };
  const slider=(ko,enText,action,min,max,stepSize=1) => {
    const label=el('label',t(ko,enText));const input=el('input');input.type='range';input.min=min;input.max=max;input.step=stepSize;input.value=state[action] ?? 0;input.dataset.field=action;
    input.addEventListener('input',()=>update(action,input.value));label.append(input);controls.append(label);
  };
  switch(kind){
    case 'read-cost':
      slider('읽기 횟수', 'Reads', 'reads', 1, 100);
      slider('변경 횟수', 'Changes', 'changes', 0, 30);
      slider('계산당 비용 (µs)', 'Cost per evaluation (µs)', 'cost', 1, 500);
      break;
    case 'nan':
      select('표시할 조건', 'Show', 'mode', [
        ['compare', '비교', 'Compare'],
        ['before', '수정 전', 'Before fix'],
        ['after', '수정 후', 'After fix']
      ]);
      button('부모 상태 변경', 'Update parent state', 'tick');
      break;
    case 'insets': slider('키보드 높이 (px)', 'IME height (px)', 'ime', 0, 240, 8); break;
    case 'consumer': slider('앱 compileSdk', 'App compileSdk', 'sdk', 34, 37); break;
    case 'merge':
      slider('로컬 증감', 'Local delta', 'local', -5, 5);
      slider('원격 증감', 'Remote delta', 'remote', -5, 5);
      break;
    case 'effect': button('같은 key로 성공','Commit same keys','same');button('key 변경','Change key','key');button('sink 교체','Replace sink','sink');button('적용 취소','Abandon composition','abort');button('제거 후 재진입','Leave and re-enter','reenter');break;
    case 'identity': button('같은 객체의 일반 필드 변경 + 부모 재구성','Mutate plain field + recompose parent','mutate');button('새 객체로 교체','Replace instance','replace');button('관찰 중인 State 변경','Change observed State','observe');break;
    case 'lazy':select('항목 식별','Item identity','keys',[['stable','고유 key','Stable key'],['position','위치 기반','Position']]);button('B 체크 전환','Toggle B','toggle');button('앞에 삽입','Prepend row','insert');button('B contentType 변경','Change B contentType','type');break;
    case 'lazy-review':select('항목 식별','Item identity','keys',[['position','위치 기반','Position'],['stable','고유 key','Stable key']]);button('앞에 삽입','Prepend row','insert');button('순서 뒤집기','Reverse order','reverse');break;
    case 'cache':slider('Alpha (%)','Alpha (%)','alpha',0,100);button('크기 변경','Resize','resize');break;
    case 'timer':select('콜백 전략','Callback strategy','mode',[['updated','rememberUpdatedState','rememberUpdatedState'],['stale','처음 콜백 캡처','Captured callback'],['keyed','콜백을 key로 사용','Callback as key']]);button('논리 시간 +1초','Logical time +1s','tick');button('콜백 A/B 교체','Swap callback A/B','swap');break;
    case 'computed':slider('입력 index','Input index','input',0,10);button('값 읽기','Read value','read');break;
    case 'snapshot':button('격리된 draft 준비','Stage isolated draft','stage');button('draft 적용','Apply draft','apply');button('분리 쓰기: start만','Separate write: start','separate');button('분리 쓰기: end도','Separate write: end','finish');break;
    case 'restore':{const label=el('label',t('편집할 텍스트','Editable text'));const input=el('input');input.type='text';input.maxLength=120;input.dataset.field='text';input.addEventListener('input',()=>{const selection=[input.selectionStart,input.selectionEnd];update('text',input.value);update('selection',selection);});input.addEventListener('select',()=>update('selection',[input.selectionStart,input.selectionEnd]));label.append(input);controls.append(label);button('전체 선택','Select all (model)','selection');button('저장','Save','save');button('저장한 상태 복원','Restore saved state','restore');break;}
    case 'clock':slider('논리 시간 (ms)','Logical time (ms)','time',0,1000);button('+16 ms','+16 ms','advance');break;
    case 'phases':select('State 읽기 위치','State read location','mode',[['composition','Composition','Composition'],['placement','Placement','Placement'],['layer','graphicsLayer','graphicsLayer']]);slider('시각적 이동 (%)','Visual offset (%)','offset',0,75);break;
    case 'semantics':select('트리','Tree','tree',[['merged','병합 트리','Merged tree'],['unmerged','비병합 트리','Unmerged tree']]);break;
    case 'node':select('변경 속성','Changed property','property',[['color','색상','Color'],['size','크기/여백','Size/padding'],['semantics','시맨틱','Semantics'],['callback','콜백','Callback']]);break;
    case 'intrinsic':slider('가상 폭 (CSS px)','Illustrative width (CSS px)','width',240,600,10);slider('글꼴 배율 (%)','Font scale (%)','font',100,200,10);break;
    case 'config':select('해당 변경을 앱이 처리','App handles this change','handled',[['no','아니요','No'],['yes','예','Yes']]);button('공개 Configuration 변경','Public configuration change','change');break;
    case 'flow':slider('첫 보이는 index','First visible index','index',0,10);break;
    case 'border':slider('테두리 폭 (px)','Border width (px)','width',1,12);slider('반경 (px)','Radius (px)','radius',0,40);break;
    case 'resize':slider('가상 Window 폭','Illustrative window width','width',320,1000,10);break;
  }
  const graph=(points,label) => {
    const ns='http://www.w3.org/2000/svg'; const svg=document.createElementNS(ns,'svg');svg.setAttribute('viewBox','0 0 320 110');svg.setAttribute('role','img');svg.setAttribute('aria-label',label);
    const path=document.createElementNS(ns,'polyline');path.setAttribute('points',points);path.setAttribute('fill','none');path.setAttribute('stroke','currentColor');path.setAttribute('stroke-width','3');svg.append(path);return svg;
  };
  function render(){
    const s=state;view.replaceChildren();let lines=[];
    const box=(text,width=100) => {const b=el('div',text,'demo-box');b.style.width=`${width}%`;view.append(b);return b;};
    switch(kind){
      case 'read-cost': {
        const inputs = t(`읽기 ${s.reads}회 · 변경 ${s.changes}회`, `${s.reads} reads · ${s.changes} changes`);
        const totals = [];
        for (const [name, count] of [['derivedStateOf', s.cached], ['computedStateOf', s.reads]]) {
          const label = `${name} × ${count} = ${(count * s.cost / 1000).toFixed(3)} ms`;
          const bar = el('progress');
          bar.max = s.reads;
          bar.value = count;
          bar.setAttribute('aria-label', label);
          view.append(el('div', label), bar);
          totals.push(label);
        }
        lines = [[inputs, s.cost + ' µs', ...totals].join(' · ')];
        break;
      }
      case 'nan': {
        const runs = s.updates + 1;
        const counts = [t('부모 갱신 ', 'Parent updates ') + s.updates];
        const bar = (label, value) => {
          const meter = el('progress');
          meter.max = runs;
          meter.value = value;
          meter.setAttribute('aria-label', label);
          view.append(el('div', label + ' · ' + value), meter);
        };
        if (s.mode !== 'after') {
          bar(t('수정 전', 'Before fix'), runs);
          counts.push(t('수정 전 자식 실행 ', 'Child runs before fix ') + runs);
        }
        if (s.mode !== 'before') {
          bar(t('수정 후', 'After fix'), 1);
          counts.push(t('수정 후 자식 실행 1', 'Child runs after fix 1'));
        }
        lines = [counts.join(' · ')];
        break;
      }
      case 'insets':
        lines = [`IME ${s.ime} + Spacer ${s.remaining} = ${s.bottom}px`];
        box(lines[0], 100);
        break;
      case 'consumer':
        lines = [`compileSdk ${s.sdk} · minCompileSdk 36 · ` +
          (s.compatible ? t('SDK 조건 충족', 'SDK condition met') : t('SDK 부족', 'SDK too low'))];
        break;
      case 'merge':
        lines = [`10 + (${s.local}) + (${s.remote}) = ${s.total}`,
          t('독립적인 증감만 가정합니다.', 'Assumes independent deltas only.')];
        break;
      case 'effect':lines=[`key=${s.key}, sink #${s.sink}`,t(`키가 있는 실행 ${s.keyed} · 키 없는 실행 ${s.unkeyed}`,`Keyed publications ${s.keyed} · unkeyed ${s.unkeyed}`),t('마지막 사건: ','Last event: ')+({enter:t('최초 진입','entry'),same:t('같은 key 적용','same-key commit'),key:t('key 변경 적용','key change'),sink:t('sink 교체 적용','sink replacement'),abort:t('취소: 실행 없음','abandoned: no publication'),reenter:t('새 진입: 다시 실행','new entry: publish again')})[s.event]];{const timeline=el('ol');for(const event of s.timeline)timeline.append(el('li',event.event+' → '+event.keyed+' / '+event.unkeyed));view.append(timeline);};break;
      case 'identity':lines=[t(`객체 #${s.identity} · 모델 ${s.model} · 마지막 표시 ${s.shown}`,`Instance #${s.identity} · model ${s.model} · last rendered ${s.shown}`),s.event==='mutate'?t('일반 필드는 관찰되지 않음. 이 모델에서는 unstable 파라미터의 동일 인스턴스 비교로 건너뜁니다.','Plain field is unobservable. This model skips the unchanged unstable instance.'):t('교체 또는 관찰 중인 State 무효화로 표시 갱신. 다른 파라미터는 동일하다고 가정합니다.','Replacement or observed State invalidation updates display; other parameters assumed unchanged.')];box(String(s.shown));break;
      case 'lazy':for(const [i,r] of s.rows.entries())view.append(el('div',`${i}: ${r.id} · ${r.type} · ${r.checked?'☑':'☐'}`,'demo-row'));lines=[t('B를 체크한 후 앞에 삽입해 보세요.','Check B, then prepend a row.'),t('contentType은 재사용 호환성의 분류이며 항목 식별 key를 대신하지 않습니다. 재사용 횟수는 추정하지 않습니다.','contentType classifies reuse compatibility; it does not replace item keys. No reuse counts are inferred.')];break;
      case 'lazy-review': {
        for (const [i,r] of s.rows.entries()) {
          const label = el('label',undefined,'demo-row');
          const input = el('input'); input.type='checkbox'; input.checked=r.checked; input.dataset.rowId=r.id;
          input.addEventListener('change',()=>{update('toggle',r.id);view.querySelector(`[data-row-id="${r.id}"]`)?.focus();});
          label.append(input, document.createTextNode(` ${r.id} · index ${i} · key ${s.keys==='position'?i:r.id} · type ${r.type}`));
          view.append(label);
        }
        controls.querySelector('[data-action=insert]').disabled=s.rows.length>=8;
        lines=[t('위치 또는 ID에 연결된 체크 상태를 삽입과 역순 정렬 후 비교하세요.','Compare checked states after prepending and reversing with positional or ID keys.'),t('개념 모델이며 실제 Slot Table, 상태 보존 또는 Composition 재사용을 계측하지 않습니다.','Conceptual model; no actual Slot Table, saved state, or composition reuse is measured.')];
        break;
      }
      case 'cache':{const b=box(`α=${s.alpha/100}`,s.size/3);b.style.opacity=s.alpha/100;lines=[t(`모델 캐시 생성: cache에서 alpha 읽기 ${s.early} / draw에서 읽기 ${s.late}`,`Modeled cache builds: alpha read in cache ${s.early} / in draw ${s.late}`),t(`모델 draw 요청 ${s.draws} · 폭 ${s.size}`,`Modeled draw requests ${s.draws} · width ${s.size}`)];break;}
      case 'timer':lines=[`${s.elapsed} / 3000 ms`,t(`현재 콜백 ${s.callback} · 최초/재시작 캡처 ${s.captured} · 실행 ${s.fired||'대기'}`,`Current callback ${s.callback} · captured ${s.captured} · fired ${s.fired||'pending'}`)];box(`${s.elapsed/1000}s`,Math.max(15,s.elapsed/30));break;
      case 'computed':lines=[`index=${s.input}, index > 0 = ${s.input>0}`,t(`명시적 읽기 ${s.reads} · computed 계산 ${s.computed} · derived 계산 ${s.derived}`,`Explicit reads ${s.reads} · computed evaluations ${s.computed} · derived evaluations ${s.derived}`),t('단순 모델의 읽기 횟수입니다. 실제 Runtime의 유효성 검사 및 추가 계산 비용은 포함하지 않습니다.','Counts belong to this simplified explicit-read model; runtime validity checks and extra evaluations are excluded.')];view.append(graph('10,95 100,95 100,20 310,20',t('index 0에서 false, 1 이상에서 true인 임계값 그래프','Threshold graph: false at index 0; true for index 1 and above')));break;
      case 'snapshot':lines=[t(`공개된 쌍 (${s.visible}) · draft (${s.draft})`,`Published pair (${s.visible}) · draft (${s.draft})`),t('격리와 성공 적용만 모델링합니다. 충돌/스레드/관찰자 스케줄링은 재현하지 않습니다.','Models isolation and successful apply only; excludes conflicts, threads and observer scheduling.')];for(const [name,v] of [['start',s.visible[0]],['end',s.visible[1]]])box(`${name}=${v}`,v?100:35);break;
      case 'restore':lines=[t(`현재 “${s.text}” · 선택 [${s.selection}]`,`Current “${s.text}” · selection [${s.selection}]`),t(`저장 “${s.saved?.text??''}” · 선택 [${s.saved?.selection??[0,0]}]`,`Saved “${s.saved?.text??''}” · selection [${s.saved?.selection??[0,0]}]`),t('이 모델은 text와 selection만 저장합니다. 실제 SavedStateRegistry, IME, 프로세스 종료는 실행하지 않습니다.','This model saves text and selection only; it does not run SavedStateRegistry, IME or process death.')];break;
      case 'clock':{const size=80+160*s.time/1000;box(`${size.toFixed(1)} px`,size/3.2);view.append(graph('10,95 310,10',t('0ms의 80에서 1000ms의 240까지 선형 보간','Linear interpolation from 80 at 0ms to 240 at 1000ms')));lines=[`${s.time} ms → ${size.toFixed(1)} px`,t('선형 tween 개념도. MainTestClock의 프레임 반올림, 첫 프레임, 플랫폼 Draw 타이밍은 재현하지 않습니다.','Linear tween illustration; excludes MainTestClock frame rounding, initial-frame scheduling and platform draw timing.'),t('프레임 진행 → waitForIdle → 읽기 전용 assertion 묶기. 동기화 시간 측정이 아닙니다.','Advance frame → waitForIdle → batch read-only assertions. No synchronization timing measurement.')];break;}
      case 'phases':{const b=box('UI',25);b.style.marginInlineStart=`${s.offset}%`;lines=[s.mode==='composition'?'Composition → Layout → Draw':s.mode==='placement'?'Placement → Draw':'Layer properties → compositing',t('추가 무효화가 없다는 가정의 경로입니다. layer 변환은 형제의 측정/배치를 바꾸지 않습니다. RTL·클리핑·좌표계도 별도 검증하세요.','Assumes no other invalidation. Layer transforms do not remeasure or reposition siblings. Check RTL, clipping and coordinates separately.')];break;}
      case 'semantics':{const tree=el('ul');const parent=el('li',s.tree==='merged'?'Button [OnClick, Text = Save]':'Button [OnClick]');tree.append(parent);if(s.tree==='unmerged'){const kids=el('ul');kids.append(el('li','Text [Save]'));parent.append(kids);}view.append(tree);lines=[t('구체적인 단순 Button 예시입니다. 중첩된 clickable 자식과 병합 정책에 따라 실제 트리는 달라집니다.','A simple illustrative Button. Nested clickable children and property merge policies can change actual trees.'),s.tree==='merged'?'onNodeWithText("Save") → Button':'useUnmergedTree = true → Text'];break;}
      case 'node':{const paths={color:'invalidateDraw()',size:'invalidateMeasurement()',semantics:'invalidateSemantics()',callback:t('변경을 사용하는 곳이 없다면 무효화 불필요할 수 있음','May need no invalidation if no rendering/semantics depends on it')};lines=['Element.update → Node',`shouldAutoInvalidate = false → ${paths[s.property]}`,t('자동 무효화를 끄면 필요한 모든 무효화를 직접 책임져야 합니다. State 관찰 등 다른 경로는 별도입니다.','Disabling auto invalidation makes the author responsible for every required invalidation. State observation is a separate path.')];box(paths[s.property]);break;}
      case 'intrinsic':{for(const intrinsic of [false,true]){const panel=el('div');panel.append(el('strong',intrinsic?'IntrinsicSize.Min':t('부모 최대 높이','Parent max height')));const row=el('div',undefined,'intrinsic-row');row.style.width=`min(100%, ${s.width}px)`;row.style.fontSize=`${s.font}%`;if(!intrinsic)row.style.minHeight='240px';row.append(el('span',t('설정','Settings')),el('span','', 'demo-divider'),el('span',t('화면과 글꼴 크기를 조절합니다. 긴 텍스트는 줄바꿈됩니다.','Adjust display and font size. Long labels wrap onto several lines.')));panel.append(row);view.append(panel);}lines=[t(`가상 폭 ${s.width}px · 글꼴 ${s.font}%`,`Illustrative width ${s.width}px · font ${s.font}%`),t('CSS 레이아웃 비유입니다. Compose의 intrinsic 측정 알고리즘이나 dp/fontScale 측정값이 아닙니다. 작은 화면에서는 사용 가능한 폭으로 제한됩니다.','A CSS layout analogy, not the Compose intrinsic algorithm or measured dp/fontScale. Narrow screens clamp to available width.')];break;}
      case 'config':lines=[s.event==='initial'?t('변경을 눌러 경로 확인','Trigger a change to inspect the path'):s.handled==='yes'?'Configuration → onConfigurationChanged → Compose configuration readers':'Configuration → Activity recreate → restore saveable state',t('Manifest에서 해당 변경을 처리하며 다른 재생성 원인이 없다고 가정합니다. OEM 테마, overlay 및 비공개 Framework 동작은 포함하지 않습니다.','Assumes the manifest handles that exact change and no other relaunch cause. Excludes OEM themes, overlays and private framework behavior.')];break;
      case 'flow':lines=[`index=${s.index} → ${s.index>0}`,t(`Boolean 전환 ${s.emissions}회 (초기 false 방출 제외)`,`Boolean transitions ${s.emissions} (excluding initial false emission)`),t('snapshotFlow { index > 0 }의 관찰 결과 비유입니다. 실제 Flow는 변경을 합칠 수 있으며 모든 스크롤 이벤트 로그가 아닙니다.','Analogy for snapshotFlow { index > 0 }. Actual Flow may coalesce changes; it is not a log of every scroll event.')];view.append(graph('10,95 100,95 100,20 310,20',t('0과 양수의 Boolean 전환','Boolean transition from zero to positive')));break;
      case 'border':{const b=box(t('CSS 비교용 도형','CSS comparison shape'));b.style.border=`${s.width}px solid currentColor`;b.style.borderRadius=`${s.radius}px`;lines=[`${s.width}px / radius ${s.radius}px`,t('브라우저 도형이며 Android Modifier.border 결과나 전후 스크린샷이 아닙니다. 동일 단말·density·크기에서 실제 회귀 이미지를 비교하세요.','Browser shape, not Android Modifier.border output or before/after screenshots. Compare actual regressions at equal device, density and size.')];break;}
      case 'resize':{const panes=el('div',undefined,'demo-panes');panes.style.inlineSize=`min(100%, ${s.width}px)`;panes.style.gridTemplateColumns=`repeat(${s.pane}, minmax(0,1fr))`;panes.append(el('div',t('목록','List'),'demo-box'));if(s.pane===2)panes.append(el('div',t('상세','Detail'),'demo-box'));view.append(panes);lines=[`${s.width} → ${s.pane} pane`,s.structural?t('구조 경계 통과: Composition + 측정','Structure boundary crossed: composition + measurement'):t('같은 구조: 변경된 constraints로 측정 필요','Same structure: changed constraints require measurement'),t('600은 이 예제에서 고른 경계이며 공식 WindowSizeClass 기준이 아닙니다. 표시 폭은 브라우저 가용 공간으로 제한합니다.','600 is an example threshold, not an official WindowSizeClass rule. Displayed width is clamped to browser space.')];break;}
    }
    const list=el('ul');for(const line of lines)list.append(el('li',line));view.append(list);status.textContent=['lazy','lazy-review'].includes(kind)?s.rows.map(r=>r.id+': '+r.type+' '+(r.checked?'☑':'☐')).join(' · '):kind==='node'?lines[1]:lines.slice(0,['effect','timer','computed','flow'].includes(kind)?3:1).join(' · ');if(kind==='snapshot')controls.querySelector('[data-action=apply]').disabled=!s.pending;
    for(const input of controls.querySelectorAll('input[data-field]')) {const v=s[input.dataset.field];if(String(input.value)!==String(v))input.value=v;}
  }
  button('초기화','Reset','reset');
  controls.lastChild.addEventListener('click',()=>{for(const select of controls.querySelectorAll('select'))select.selectedIndex=0;});
  root.querySelector('[data-demo-mount]').append(controls,view,status);
  render();
}

for (const lab of document.querySelectorAll('[data-demo="hit-area"] [data-demo-mount]')) {
  const en = lab.lang === 'en';
  const order = lab.querySelector('select');
  const padding = lab.querySelector('input');
  const grid = lab.querySelector('div');
  const output = lab.querySelector('output');
  let count = 0;
  function redraw() {
    grid.style.setProperty('--pad', padding.value + 'px');
    grid.style.width = (200 + 2 * Number(padding.value)) + 'px';
    lab.querySelector('span').textContent = padding.value + ' dp';
    [...grid.children].forEach((b,i) => {
      b.style.background = i === 2 || !order.selectedIndex ? '#16a34a33' : 'transparent';
    });
  }
  function reset() {
    count = 0;
    output.textContent = en ? '0 · Try the edge' : '0 · 여백을 눌러보세요';
    redraw();
  }
  [...grid.children].forEach((b,i) => b.addEventListener('click', () => {
    const hit = i === 2 || !order.selectedIndex;
    if (hit) count++;
    output.textContent = count + ' · ' + b.getAttribute('aria-label') + (hit ? (en ? ' ✓ handled' : ' ✓ 처리됨') : (en ? ' × ignored' : ' × 제외됨'));
  }));
  padding.addEventListener('input', redraw);
  order.addEventListener('change', reset);
  lab.lastElementChild.addEventListener('click', reset);
  reset();
  lab.hidden = false;
}
for (const review of document.querySelectorAll('[data-hit-review]')) {
  review.addEventListener('change', () => {
    review.querySelector('output').textContent = review.querySelectorAll(':checked').length + '/6';
  });
}
