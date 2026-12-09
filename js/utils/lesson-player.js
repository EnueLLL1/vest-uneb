/**
 * @fileoverview Player de Palco Guiado reutilizável para os Eixos do Portal Vestibular UNEB.
 * Implementa: viewport limpo sem scroll infinito, 1 ideia por tela, micro-missões ao vivo
 * acopladas aos simuladores existentes, Gaveta de Apoio sob demanda, navegação por teclado
 * e Trava de Ritmo Docente integrada ao classroom.js.
 */

import {
  getState,
  setState,
  subscribe,
  completeModuleChallenge,
  recordModuleAttempt,
  markModuleComplete,
  isTeacherModeActive
} from '../state.js';
import { publishClassPace } from './classroom.js';
import { showToast } from './toast.js';
import { createIcon } from './icons.js';

function clearEl(el) {
  while (el && el.firstChild) {
    el.removeChild(el.firstChild);
  }
}

function setBtnContent(btn, label, { iconLeft = null, iconRight = null, iconSize = 16 } = {}) {
  clearEl(btn);
  if (iconLeft) btn.appendChild(createIcon(iconLeft, iconSize));
  const span = document.createElement('span');
  span.textContent = label;
  btn.appendChild(span);
  if (iconRight) btn.appendChild(createIcon(iconRight, iconSize));
}

const AXIS_SWITCHER_ITEMS = [
  { id: 'all', label: 'Todos os Eixos do Dia', day: null },
  { id: 'mod-logica', label: 'Eixo 1 • Lógica', day: 'Dia 1' },
  { id: 'mod-numeros', label: 'Eixo 2 • Contagem', day: 'Dia 1' },
  { id: 'mod-algebra', label: 'Eixo 3 • Parábola', day: 'Dia 1' },
  { id: 'mod-trig', label: 'Eixo 4 • Trigonometria', day: 'Dia 2' },
  { id: 'mod-financas', label: 'Eixo 5 • Finanças', day: 'Dia 2' },
  { id: 'mod-estatistica', label: 'Eixo 6 • Estatística', day: 'Dia 2' }
];

function createAxisSwitcher(currentModId, shortTitle) {
  const details = document.createElement('details');
  details.className = 'lesson-axis-switcher';
  details.setAttribute('data-lesson-axis-switcher', 'true');

  const summary = document.createElement('summary');
  summary.className = 'lesson-axis-trigger';
  summary.setAttribute('aria-label', `Trocar de eixo (atual: ${shortTitle})`);
  summary.appendChild(createIcon('grid', 15));
  const titleSpan = document.createElement('span');
  titleSpan.textContent = shortTitle;
  summary.appendChild(titleSpan);
  summary.appendChild(createIcon('chevron-down', 14));

  const menu = document.createElement('div');
  menu.className = 'lesson-axis-menu';
  menu.setAttribute('role', 'menu');

  AXIS_SWITCHER_ITEMS.forEach((item) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.setAttribute('role', 'menuitem');
    btn.setAttribute('data-switch-axis', item.id);
    const isCurrent = item.id === currentModId;
    btn.className = isCurrent ? 'lesson-axis-menu-item is-current' : 'lesson-axis-menu-item';

    const lbl = document.createElement('span');
    lbl.textContent = item.label;
    btn.appendChild(lbl);

    if (item.day) {
      const tag = document.createElement('span');
      tag.className = 'lesson-axis-day-tag';
      tag.textContent = item.day;
      btn.appendChild(tag);
    }

    btn.addEventListener('click', () => {
      details.open = false;
      window.dispatchEvent(new CustomEvent('uneb:navigate-axis', { detail: { modId: item.id } }));
    });
    menu.appendChild(btn);
  });

  details.append(summary, menu);
  return details;
}

function createSvgParabolaHook() {
  const ns = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(ns, 'svg');
  svg.setAttribute('viewBox', '0 0 460 300');
  svg.setAttribute('role', 'img');
  svg.setAttribute('aria-label', 'Gráfico de f(x) = x² - 2x - 3 destacando raízes em -1 e 3, corte Y em (0, -3) e vértice V(1, -4)');
  svg.setAttribute('class', 'lesson-hook-svg');

  // Background panel
  const bg = document.createElementNS(ns, 'rect');
  bg.setAttribute('x', '0');
  bg.setAttribute('y', '0');
  bg.setAttribute('width', '460');
  bg.setAttribute('height', '300');
  bg.setAttribute('rx', '16');
  bg.setAttribute('fill', '#0f172a');
  svg.appendChild(bg);

  // Subtle grid lines
  const gridGroup = document.createElementNS(ns, 'g');
  gridGroup.setAttribute('stroke', '#1e293b');
  gridGroup.setAttribute('stroke-width', '1');
  for (let x = 60; x <= 420; x += 45) {
    const l = document.createElementNS(ns, 'line');
    l.setAttribute('x1', String(x));
    l.setAttribute('y1', '20');
    l.setAttribute('x2', String(x));
    l.setAttribute('y2', '280');
    gridGroup.appendChild(l);
  }
  for (let y = 40; y <= 265; y += 37.5) {
    const l = document.createElementNS(ns, 'line');
    l.setAttribute('x1', '24');
    l.setAttribute('y1', String(y));
    l.setAttribute('x2', '436');
    l.setAttribute('y2', String(y));
    gridGroup.appendChild(l);
  }
  svg.appendChild(gridGroup);

  // Coordinate mapping: x in [-3, 5] -> [60, 420] (45px/unit), y in [-5, 3] -> [265, 35] (~28.75px/unit)
  const mapX = (x) => 195 + x * 45;
  const mapY = (y) => 122 - y * 32;

  // Axes
  const axes = document.createElementNS(ns, 'g');
  axes.setAttribute('stroke', '#475569');
  axes.setAttribute('stroke-width', '1.8');
  const xAxis = document.createElementNS(ns, 'line');
  xAxis.setAttribute('x1', '24');
  xAxis.setAttribute('y1', String(mapY(0)));
  xAxis.setAttribute('x2', '436');
  xAxis.setAttribute('y2', String(mapY(0)));
  const yAxis = document.createElementNS(ns, 'line');
  yAxis.setAttribute('x1', String(mapX(0)));
  yAxis.setAttribute('y1', '20');
  yAxis.setAttribute('x2', String(mapX(0)));
  yAxis.setAttribute('y2', '280');
  axes.append(xAxis, yAxis);
  svg.appendChild(axes);

  // Axis labels
  const addText = (x, y, txt, fill = '#94a3b8', size = '13', weight = '600', anchor = 'start') => {
    const t = document.createElementNS(ns, 'text');
    t.setAttribute('x', String(x));
    t.setAttribute('y', String(y));
    t.setAttribute('fill', fill);
    t.setAttribute('font-size', size);
    t.setAttribute('font-weight', weight);
    t.setAttribute('font-family', 'Inter, system-ui, sans-serif');
    t.setAttribute('text-anchor', anchor);
    t.textContent = txt;
    svg.appendChild(t);
  };
  addText(426, mapY(0) - 8, 'x', '#94a3b8', '13', '700', 'end');
  addText(mapX(0) + 8, 34, 'y', '#94a3b8', '13', '700', 'start');

  // Axis of symmetry x = 1
  const sym = document.createElementNS(ns, 'line');
  sym.setAttribute('x1', String(mapX(1)));
  sym.setAttribute('y1', '26');
  sym.setAttribute('x2', String(mapX(1)));
  sym.setAttribute('y2', '274');
  sym.setAttribute('stroke', 'rgba(245, 158, 11, 0.5)');
  sym.setAttribute('stroke-width', '1.5');
  sym.setAttribute('stroke-dasharray', '5 5');
  svg.appendChild(sym);

  // Parabola path for f(x) = x^2 - 2x - 3, x from -1.8 to 3.8
  let d = '';
  for (let i = 0; i <= 60; i++) {
    const x = -1.75 + (i / 60) * 5.5;
    const y = x * x - 2 * x - 3;
    const px = mapX(x).toFixed(1);
    const py = mapY(y).toFixed(1);
    d += i === 0 ? `M ${px} ${py}` : ` L ${px} ${py}`;
  }
  const curve = document.createElementNS(ns, 'path');
  curve.setAttribute('d', d);
  curve.setAttribute('fill', 'none');
  curve.setAttribute('stroke', '#38bdf8');
  curve.setAttribute('stroke-width', '3.5');
  curve.setAttribute('stroke-linecap', 'round');
  svg.appendChild(curve);

  // Key points
  const addDot = (cx, cy, fill, r = 6) => {
    const c = document.createElementNS(ns, 'circle');
    c.setAttribute('cx', String(cx));
    c.setAttribute('cy', String(cy));
    c.setAttribute('r', String(r));
    c.setAttribute('fill', fill);
    c.setAttribute('stroke', '#0f172a');
    c.setAttribute('stroke-width', '2');
    svg.appendChild(c);
  };

  // Roots (-1, 0) and (3, 0)
  addDot(mapX(-1), mapY(0), '#10b981', 6);
  addDot(mapX(3), mapY(0), '#10b981', 6);
  addText(mapX(-1) - 10, mapY(0) - 12, 'raiz -1', '#6ee7b7', '13', '700', 'end');
  addText(mapX(3) + 10, mapY(0) - 12, 'raiz 3', '#6ee7b7', '13', '700', 'start');

  // Y-intercept (0, -3)
  addDot(mapX(0), mapY(-3), '#a855f7', 6);
  addText(mapX(0) - 10, mapY(-3) + 4, 'c = -3', '#e9d5ff', '13', '700', 'end');

  // Vertex V(1, -4)
  addDot(mapX(1), mapY(-4), '#f59e0b', 7);
  addText(mapX(1) + 12, mapY(-4) + 5, 'V(1, -4)', '#fde68a', '14', '700', 'start');

  return svg;
}

/**
 * Monta o player de telas guiadas dentro de uma `<section id="mod-...">`.
 */
export function setupLessonPlayer({
  lesson,
  challenges = [],
  evaluateChallenge,
  getLabContext,
  getCalcSnapshot,
  applyPreset,
  onFocusControls,
  onShowWorkbench,
  sectionId = lesson.id
}) {
  const section = document.getElementById(sectionId);
  if (!section) return null;

  const modId = lesson.id;
  const scenes = lesson.scenes || [];
  const workbench = section.querySelector('[data-workbench]');
  const legacyHeader = section.querySelector('[data-legacy-header]');
  const legacyStageBar = section.querySelector('[data-stage-bar]');
  const legacyConcept = section.querySelector('[data-stage="conceito"]');
  const legacyPractice = section.querySelector('[data-stage="pratica"]');
  const videoFigure = lesson.scenes
    .map((s) => (s.videoContainerId ? document.getElementById(s.videoContainerId) : null))
    .find(Boolean) || null;

  // Hide legacy scroll/apostila wrappers while preserving their DOM nodes/IDs
  if (legacyHeader) legacyHeader.classList.add('hidden');
  if (legacyStageBar) legacyStageBar.classList.add('hidden');
  if (legacyConcept) legacyConcept.classList.add('hidden');
  if (legacyPractice) legacyPractice.classList.add('hidden');

  // Hide redundant inline transcript/footer inside moved video & workbench (transcript lives in Support Drawer)
  if (videoFigure) {
    const inlineTranscript = videoFigure.querySelector('details');
    if (inlineTranscript) inlineTranscript.classList.add('hidden');
  }
  if (workbench) {
    workbench.querySelectorAll('[data-lab-footer], .teacher-note').forEach((el) => {
      el.classList.add('hidden');
    });
  }

  // Create player shell
  section.classList.add('lesson-stage-section');

  const shell = document.createElement('div');
  shell.className = 'lesson-player-shell';
  shell.setAttribute('data-lesson-player', modId);

  const topBar = document.createElement('div');
  topBar.className = 'lesson-topbar';

  const stageBody = document.createElement('div');
  stageBody.className = 'lesson-stage-body';

  const footerBar = document.createElement('div');
  footerBar.className = 'lesson-footerbar';

  // Accessible Support Drawer (<dialog>)
  const drawer = document.createElement('dialog');
  drawer.className = 'lesson-drawer';
  drawer.setAttribute('aria-labelledby', `drawer-title-${modId}`);
  drawer.setAttribute('data-lesson-drawer', modId);

  // Parking bay (hidden) for workbench & video when not displayed in the current scene
  const parkingBay = document.createElement('div');
  parkingBay.className = 'hidden';
  parkingBay.setAttribute('aria-hidden', 'true');

  shell.append(topBar, stageBody, footerBar, drawer, parkingBay);
  section.appendChild(shell);

  // Runtime state
  let currentIndex = 0;
  let freeLabMode = false;
  let drawerTab = 'formulas';
  let lastCtaUnlockKey = '';
  const missionState = scenes.map(() => ({
    solved: false,
    everSolved: false,
    outOfCondition: false,
    skipped: false,
    showHint: false,
    feedback: null
  }));
  const practiceState = scenes.map(() => ({
    selectedOption: null,
    checked: false,
    isCorrect: false,
    attempts: 0,
    feedback: null,
    localReveal: false
  }));

  function getPaceLockInfo(state = getState()) {
    const isTeacher = isTeacherModeActive(state);
    const pace = state.classPace || { mode: 'free', modId: null, maxStepIndex: 0 };
    const isLockedForThisMod =
      !isTeacher &&
      pace.mode === 'guided' &&
      pace.modId === modId;
    const maxAllowed = isLockedForThisMod
      ? Math.max(0, Math.min(scenes.length - 1, pace.maxStepIndex))
      : scenes.length - 1;
    return { isTeacher, pace, isLockedForThisMod, maxAllowed };
  }

  function parkInteractiveAssets() {
    if (workbench && workbench.parentElement !== parkingBay) {
      workbench.classList.add('hidden');
      parkingBay.appendChild(workbench);
    }
    if (videoFigure && videoFigure.parentElement !== parkingBay) {
      const vid = videoFigure.querySelector('video');
      if (vid && !vid.paused) vid.pause();
      parkingBay.appendChild(videoFigure);
    }
  }

  function applySceneEntryEffects(idx) {
    const scene = scenes[idx];
    if (!scene) return;
    if (scene.kind === 'sim-mission') {
      if (scene.preset && typeof applyPreset === 'function' && !missionState[idx].solved) {
        applyPreset(scene.preset);
      }
      if (typeof onFocusControls === 'function') {
        onFocusControls(scene.focusControls || null);
      }
    } else if (typeof onFocusControls === 'function') {
      onFocusControls(null);
    }
  }

  function goToScene(nextIdx, { fromTeacher = false } = {}) {
    const clamped = Math.max(0, Math.min(scenes.length - 1, nextIdx));
    const { isLockedForThisMod, maxAllowed } = getPaceLockInfo();
    if (!fromTeacher && isLockedForThisMod && clamped > maxAllowed) {
      showToast(`Aguardando o professor liberar a tela ${clamped + 1}.`);
      return false;
    }
    freeLabMode = false;
    currentIndex = clamped;
    applySceneEntryEffects(currentIndex);
    render();
    return true;
  }

  function toggleFreeLab(nextState) {
    freeLabMode = typeof nextState === 'boolean' ? nextState : !freeLabMode;
    if (typeof onFocusControls === 'function') {
      onFocusControls(null);
    }
    render();
  }

  async function publishPaceAction(nextPace, toastMsg) {
    const state = getState();
    const classCode = state.classCode || 'UNEB-A';
    const res = await publishClassPace(classCode, nextPace);
    setState({
      classPace: {
        ...res.pace,
        offlineFallback: !res.ok
      }
    }, 'class-pace');
    if (toastMsg) {
      showToast(res.ok ? toastMsg : `${toastMsg} (salvo localmente — sem conexão na nuvem)`);
    }
  }

  function evaluateCurrentMissionLive() {
    if (freeLabMode) return;
    const scene = scenes[currentIndex];
    if (!scene || scene.kind !== 'sim-mission') return;
    const mState = missionState[currentIndex];
    const ctx = typeof getLabContext === 'function' ? getLabContext() : {};
    const calc = typeof getCalcSnapshot === 'function' ? getCalcSnapshot(ctx) : null;
    const passed = Boolean(scene.check?.(ctx, calc));

    if (passed) {
      const wasSolved = mState.solved;
      const wasEverSolved = mState.everSolved;
      mState.solved = true;
      mState.everSolved = true;
      mState.outOfCondition = false;
      mState.skipped = false;
      mState.feedback = typeof scene.getSuccessMessage === 'function'
        ? scene.getSuccessMessage(ctx, calc)
        : 'Condição atingida! Pode continuar.';

      if (!wasEverSolved && Number.isInteger(scene.challengeIndex)) {
        const total = challenges.length || 3;
        const justFinished = completeModuleChallenge(modId, scene.challengeIndex, total);
        if (justFinished) {
          showToast('Todos os desafios concluídos! Eixo marcado (+50 XP).');
        }
      }
      renderMissionFeedbackBanner();
      if (!wasSolved) {
        renderFooter();
        renderTopBar();
      }
    } else if (mState.solved || mState.outOfCondition) {
      const wasSolved = mState.solved;
      mState.solved = false;
      mState.outOfCondition = true;
      mState.feedback = typeof scene.getOutOfConditionMessage === 'function'
        ? scene.getOutOfConditionMessage(ctx, calc)
        : 'Você saiu da condição da missão. Ajuste o controle novamente.';
      renderMissionFeedbackBanner();
      if (wasSolved) {
        renderFooter();
        renderTopBar();
      }
    }
  }

  function renderTopBar() {
    clearEl(topBar);
    const state = getState();
    const { isTeacher, pace, isLockedForThisMod, maxAllowed } = getPaceLockInfo(state);

    // Left: clickable axis switcher (Eixo 3 • Parábola ▾) + segmented progress bar
    const leftWrap = document.createElement('div');
    leftWrap.className = 'lesson-topbar-left';

    const axisSwitcher = createAxisSwitcher(modId, lesson.shortTitle);

    const progressTrack = document.createElement('div');
    progressTrack.className = 'lesson-progress-segments';
    progressTrack.setAttribute('role', 'tablist');
    progressTrack.setAttribute('aria-label', `Progresso de ${lesson.shortTitle}`);

    scenes.forEach((sc, idx) => {
      const seg = document.createElement('button');
      seg.type = 'button';
      seg.setAttribute('role', 'tab');
      seg.setAttribute('aria-selected', String(!freeLabMode && idx === currentIndex));
      seg.setAttribute('aria-label', `Tela ${idx + 1} de ${scenes.length}: ${sc.title}`);
      seg.setAttribute('data-lesson-step', String(idx));

      const isLockedSeg = isLockedForThisMod && idx > maxAllowed;
      const isDoneSeg = idx < currentIndex ||
        (sc.kind === 'sim-mission' && missionState[idx].everSolved) ||
        (sc.kind === 'practice' && practiceState[idx].isCorrect);

      let segCls = 'lesson-segment';
      if (!freeLabMode && idx === currentIndex) segCls += ' is-current';
      else if (isDoneSeg) segCls += ' is-done';
      if (isLockedSeg) segCls += ' is-locked';
      seg.className = segCls;
      seg.disabled = isLockedSeg;

      seg.addEventListener('click', () => goToScene(idx));
      progressTrack.appendChild(seg);
    });

    const stepCounter = document.createElement('span');
    stepCounter.className = 'lesson-step-counter';
    stepCounter.textContent = freeLabMode ? 'Lab Livre' : `${currentIndex + 1}/${scenes.length}`;

    leftWrap.append(axisSwitcher, progressTrack, stepCounter);

    // Right: Teacher pace controls (if teacher) + Free Lab + Support Drawer
    const rightWrap = document.createElement('div');
    rightWrap.className = 'lesson-topbar-right';

    if (isTeacher) {
      const paceGroup = document.createElement('div');
      paceGroup.className = 'lesson-teacher-pace-bar';
      paceGroup.setAttribute('data-teacher-pace-bar', 'true');

      const isGuidedHere = pace.mode === 'guided' && pace.modId === modId;

      const statusBadge = document.createElement('span');
      statusBadge.className = isGuidedHere ? 'lesson-pace-pill is-guided' : 'lesson-pace-pill';
      statusBadge.textContent = isGuidedHere
        ? `Trava: Tela ${Math.min(scenes.length, pace.maxStepIndex + 1)}/${scenes.length}`
        : 'Ritmo: Livre';
      paceGroup.appendChild(statusBadge);

      const btnLockHere = document.createElement('button');
      btnLockHere.type = 'button';
      btnLockHere.setAttribute('data-pace-lock-current', 'true');
      btnLockHere.className = 'lesson-top-btn is-teacher';
      setBtnContent(btnLockHere, isGuidedHere ? 'Travar aqui' : 'Travar turma', { iconLeft: 'lock', iconSize: 13 });
      btnLockHere.addEventListener('click', () => {
        publishPaceAction(
          { mode: 'guided', modId, maxStepIndex: currentIndex },
          `Turma travada em ${lesson.shortTitle} (Tela ${currentIndex + 1}/${scenes.length}).`
        );
      });
      paceGroup.appendChild(btnLockHere);

      if (isGuidedHere) {
        if (pace.maxStepIndex < scenes.length - 1) {
          const btnNextUnlock = document.createElement('button');
          btnNextUnlock.type = 'button';
          btnNextUnlock.setAttribute('data-pace-unlock-next', 'true');
          btnNextUnlock.className = 'lesson-top-btn is-teacher-accent';
          setBtnContent(btnNextUnlock, 'Liberar +1', { iconLeft: 'plus', iconSize: 13 });
          btnNextUnlock.addEventListener('click', () => {
            const nextMax = Math.min(scenes.length - 1, pace.maxStepIndex + 1);
            publishPaceAction(
              { mode: 'guided', modId, maxStepIndex: nextMax },
              `Tela ${nextMax + 1}/${scenes.length} liberada para a turma.`
            );
          });
          paceGroup.appendChild(btnNextUnlock);
        }

        const btnFree = document.createElement('button');
        btnFree.type = 'button';
        btnFree.setAttribute('data-pace-set-free', 'true');
        btnFree.className = 'lesson-top-btn';
        setBtnContent(btnFree, 'Liberar tudo', { iconLeft: 'unlock', iconSize: 13 });
        btnFree.addEventListener('click', () => {
          publishPaceAction(
            { mode: 'free', modId: null, maxStepIndex: 0 },
            'Modo Livre ativado: alunos avançam no próprio ritmo.'
          );
        });
        paceGroup.appendChild(btnFree);
      }

      rightWrap.appendChild(paceGroup);
    } else if (isLockedForThisMod) {
      const lockBadge = document.createElement('span');
      lockBadge.className = 'lesson-pace-pill is-student-locked';
      lockBadge.setAttribute('data-student-pace-badge', 'true');
      lockBadge.appendChild(createIcon('lock', 13));
      lockBadge.appendChild(document.createTextNode(` Aula guiada • até tela ${maxAllowed + 1}/${scenes.length}`));
      rightWrap.appendChild(lockBadge);
    }

    const btnFreeLab = document.createElement('button');
    btnFreeLab.type = 'button';
    btnFreeLab.setAttribute('data-toggle-free-lab', 'true');
    btnFreeLab.setAttribute('aria-pressed', String(freeLabMode));
    btnFreeLab.className = freeLabMode ? 'lesson-top-btn is-active' : 'lesson-top-btn';
    setBtnContent(btnFreeLab, freeLabMode ? 'Voltar à aula' : 'Lab Livre', {
      iconLeft: freeLabMode ? 'arrow-left' : 'sliders',
      iconSize: 14
    });
    btnFreeLab.addEventListener('click', () => toggleFreeLab());

    const btnSupport = document.createElement('button');
    btnSupport.type = 'button';
    btnSupport.setAttribute('data-open-support-drawer', 'true');
    btnSupport.className = 'lesson-top-btn';
    setBtnContent(btnSupport, 'Apoio', { iconLeft: 'book', iconSize: 14 });
    btnSupport.addEventListener('click', () => openDrawer('formulas'));

    rightWrap.append(btnFreeLab, btnSupport);
    topBar.append(leftWrap, rightWrap);
  }

  function renderMissionFeedbackBanner() {
    const slot = stageBody.querySelector('[data-mission-feedback-slot]');
    if (!slot) return;
    clearEl(slot);
    const scene = scenes[currentIndex];
    const mState = missionState[currentIndex];
    if (!scene || !mState) return;

    if (mState.solved && mState.feedback) {
      const box = document.createElement('div');
      box.className = 'lesson-feedback is-success';
      box.setAttribute('role', 'status');
      box.textContent = mState.feedback;
      slot.appendChild(box);
    } else if (mState.outOfCondition && mState.feedback) {
      const box = document.createElement('div');
      box.className = 'lesson-feedback is-hint';
      box.setAttribute('role', 'status');
      box.textContent = mState.feedback;
      slot.appendChild(box);
    } else if (mState.showHint && scene.hint) {
      const box = document.createElement('div');
      box.className = 'lesson-feedback is-hint';
      box.textContent = scene.hint;
      slot.appendChild(box);
    }
  }

  function renderStageBody() {
    parkInteractiveAssets();
    clearEl(stageBody);
    stageBody.classList.toggle('is-free-lab', freeLabMode);

    // Free Lab mode
    if (freeLabMode) {
      const wrap = document.createElement('div');
      wrap.className = 'lesson-freelab-wrap';

      const header = document.createElement('div');
      header.className = 'lesson-freelab-head';
      const title = document.createElement('h3');
      title.className = 'lesson-title-sm';
      title.textContent = `Laboratório Livre — ${lesson.title}`;
      const sub = document.createElement('p');
      sub.className = 'lesson-copy-sm';
      sub.textContent = 'Todos os controles e cenários prontos estão liberados para você testar à vontade.';
      header.append(title, sub);
      wrap.appendChild(header);

      if (workbench) {
        workbench.classList.remove('hidden');
        workbench.classList.add('lesson-workbench-embedded', 'is-free-lab');
        workbench.querySelectorAll('[data-lab-extra]').forEach((el) => {
          if (!el.classList.contains('teacher-note')) el.classList.remove('hidden');
        });
        wrap.appendChild(workbench);
        if (typeof onShowWorkbench === 'function') {
          requestAnimationFrame(() => onShowWorkbench());
        }
      }
      stageBody.appendChild(wrap);
      return;
    }

    const scene = scenes[currentIndex];
    if (!scene) return;
    const state = getState();
    const isTeacher = isTeacherModeActive(state);

    // 1. HOOK & CONCEPT SCENES
    if (scene.kind === 'hook' || scene.kind === 'concept') {
      const grid = document.createElement('div');
      grid.className = 'lesson-split-stage';

      const textCol = document.createElement('div');
      textCol.className = 'lesson-text-col';

      const h3 = document.createElement('h3');
      h3.className = 'lesson-title';
      h3.textContent = scene.title;

      const p = document.createElement('p');
      p.className = 'lesson-copy';
      p.textContent = scene.copy;

      textCol.append(h3, p);

      if (scene.subcopy) {
        const sub = document.createElement('p');
        sub.className = 'lesson-copy-sm';
        sub.textContent = scene.subcopy;
        textCol.appendChild(sub);
      }

      const highlights = scene.highlights || scene.svgDiagram?.highlights || [];
      if (highlights.length > 0) {
        const chips = document.createElement('div');
        chips.className = 'lesson-hook-highlights';
        highlights.forEach((item) => {
          const chip = document.createElement('div');
          chip.className = 'lesson-hook-item';
          const strong = document.createElement('strong');
          strong.className = 'lesson-term';
          strong.textContent = item.label;
          const span = document.createElement('span');
          span.textContent = item.detail;
          chip.append(strong, span);
          chips.appendChild(chip);
        });
        textCol.appendChild(chips);
      }

      const visualCol = document.createElement('div');
      visualCol.className = 'lesson-visual-col';
      if (typeof scene.renderVisual === 'function') {
        visualCol.appendChild(scene.renderVisual());
      } else {
        visualCol.appendChild(createSvgParabolaHook());
      }

      grid.append(textCol, visualCol);
      stageBody.appendChild(grid);
      return;
    }

    // 2. VIDEO SCENE
    if (scene.kind === 'video') {
      const grid = document.createElement('div');
      grid.className = 'lesson-split-stage';

      const textCol = document.createElement('div');
      textCol.className = 'lesson-text-col';

      const kicker = document.createElement('span');
      kicker.className = 'lesson-kicker';
      kicker.textContent = scene.kicker;

      const h3 = document.createElement('h3');
      h3.className = 'lesson-title';
      h3.textContent = scene.title;

      const p = document.createElement('p');
      p.className = 'lesson-copy';
      p.textContent = scene.copy;

      const btnTranscript = document.createElement('button');
      btnTranscript.type = 'button';
      btnTranscript.className = 'lesson-inline-link';
      setBtnContent(btnTranscript, 'Ler transcrição completa', { iconLeft: 'file-text', iconSize: 15 });
      btnTranscript.addEventListener('click', () => openDrawer('transcript'));

      textCol.append(kicker, h3, p, btnTranscript);

      const visualCol = document.createElement('div');
      visualCol.className = 'lesson-visual-col';
      if (videoFigure) {
        videoFigure.classList.add('lesson-video-figure');
        visualCol.appendChild(videoFigure);
      }

      grid.append(textCol, visualCol);
      stageBody.appendChild(grid);
      return;
    }

    // 3. SIMULATOR MICRO-MISSION SCENE
    if (scene.kind === 'sim-mission') {
      const wrap = document.createElement('div');
      wrap.className = 'lesson-mission-stage';

      const promptBar = document.createElement('div');
      promptBar.className = 'lesson-mission-head';

      const textBlock = document.createElement('div');
      textBlock.className = 'lesson-mission-text';

      const kicker = document.createElement('span');
      kicker.className = 'lesson-kicker';
      kicker.textContent = scene.kicker;

      const h3 = document.createElement('h3');
      h3.className = 'lesson-title-sm';
      h3.textContent = scene.title;

      const p = document.createElement('p');
      p.className = 'lesson-copy-sm';
      p.textContent = scene.copy;

      textBlock.append(kicker, h3, p);

      const feedbackSlot = document.createElement('div');
      feedbackSlot.setAttribute('data-mission-feedback-slot', 'true');
      feedbackSlot.className = 'lesson-mission-feedback-slot';

      promptBar.append(textBlock, feedbackSlot);
      wrap.appendChild(promptBar);

      if (workbench) {
        workbench.classList.remove('hidden');
        workbench.classList.add('lesson-workbench-embedded');
        workbench.classList.remove('is-free-lab');
        // Keep stage uncluttered during guided missions
        workbench.querySelectorAll('[data-lab-extra]').forEach((el) => {
          el.classList.add('hidden');
        });
        if (typeof onFocusControls === 'function') {
          onFocusControls(scene.focusControls || null);
        }
        wrap.appendChild(workbench);
        if (typeof onShowWorkbench === 'function') {
          requestAnimationFrame(() => onShowWorkbench());
        }
      }

      stageBody.appendChild(wrap);
      renderMissionFeedbackBanner();
      return;
    }

    // 4. PRACTICE SCENE (1 question per screen with causal feedback)
    if (scene.kind === 'practice') {
      const challenge = challenges[scene.challengeIndex];
      const pState = practiceState[currentIndex];
      const solvedSet = new Set(state.modulePractice?.[modId] || []);
      const alreadySolved = solvedSet.has(scene.challengeIndex);
      if (alreadySolved && !pState.isCorrect) {
        pState.isCorrect = true;
        pState.checked = true;
        if (pState.selectedOption === null && Number.isInteger(challenge?.correctIndex)) {
          pState.selectedOption = challenge.correctIndex;
        }
      }

      const showGabarito = isTeacher && (Boolean(state.teacherShowAnswers) || pState.localReveal);

      const wrap = document.createElement('div');
      wrap.className = 'lesson-practice-stage';

      const head = document.createElement('div');
      head.className = 'lesson-practice-head';

      const kicker = document.createElement('span');
      kicker.className = 'lesson-kicker';
      kicker.textContent = scene.kicker;

      const h3 = document.createElement('h3');
      h3.className = 'lesson-title';
      h3.textContent = scene.title;

      const p = document.createElement('p');
      p.className = 'lesson-copy';
      p.textContent = scene.copy || challenge?.prompt || '';

      head.append(kicker, h3, p);
      wrap.appendChild(head);

      const optionsGrid = document.createElement('div');
      optionsGrid.className = 'lesson-options-grid';
      const letters = ['A', 'B', 'C', 'D', 'E'];

      (challenge?.options || []).forEach((optText, optIdx) => {
        const isPicked = pState.selectedOption === optIdx;
        const isRightOption = optIdx === challenge.correctIndex;
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.setAttribute('data-mc-option', String(optIdx));
        btn.setAttribute('aria-pressed', String(isPicked));

        let cls = 'lesson-option-btn';
        if (showGabarito && isRightOption) cls += ' is-correct';
        else if (pState.checked && isPicked && isRightOption) cls += ' is-correct';
        else if (pState.checked && isPicked && !isRightOption) cls += ' is-wrong';
        else if (isPicked) cls += ' is-selected';
        btn.className = cls;

        const letter = document.createElement('span');
        letter.className = 'lesson-option-letter';
        letter.textContent = letters[optIdx] || String(optIdx + 1);

        const body = document.createElement('span');
        body.className = 'lesson-option-text';
        body.textContent = optText;

        btn.append(letter, body);
        btn.addEventListener('click', () => {
          pState.selectedOption = optIdx;
          pState.checked = false;
          pState.feedback = null;
          renderStageBody();
          renderFooter();
        });
        optionsGrid.appendChild(btn);
      });
      wrap.appendChild(optionsGrid);

      if (pState.feedback) {
        const fb = document.createElement('div');
        fb.setAttribute('role', 'status');
        fb.className = pState.isCorrect ? 'lesson-feedback is-success' : 'lesson-feedback is-danger';
        fb.textContent = pState.feedback;
        wrap.appendChild(fb);
      }

      if (showGabarito && challenge?.teacherExplanation) {
        const gBox = document.createElement('div');
        gBox.setAttribute('data-teacher-gabarito', 'true');
        gBox.className = 'lesson-feedback is-hint';
        gBox.textContent = `Gabarito docente: ${challenge.teacherExplanation}`;
        wrap.appendChild(gBox);
      }

      if (isTeacher && !state.teacherShowAnswers) {
        const revealBtn = document.createElement('button');
        revealBtn.type = 'button';
        revealBtn.className = 'lesson-inline-link';
        revealBtn.textContent = pState.localReveal ? 'Ocultar gabarito nesta tela' : 'Mostrar gabarito nesta tela';
        revealBtn.addEventListener('click', () => {
          pState.localReveal = !pState.localReveal;
          renderStageBody();
        });
        wrap.appendChild(revealBtn);
      }

      stageBody.appendChild(wrap);
      return;
    }

    // 5. SUMMARY SCENE
    if (scene.kind === 'summary') {
      const wrap = document.createElement('div');
      wrap.className = 'lesson-summary-stage';

      const kicker = document.createElement('span');
      kicker.className = 'lesson-kicker';
      kicker.textContent = scene.kicker;

      const h3 = document.createElement('h3');
      h3.className = 'lesson-title';
      h3.textContent = scene.title;

      const p = document.createElement('p');
      p.className = 'lesson-copy';
      p.textContent = scene.copy;

      const cards = document.createElement('div');
      cards.className = 'lesson-summary-cards';
      (scene.takeaways || []).forEach((item) => {
        const card = document.createElement('div');
        card.className = 'lesson-summary-card';
        const badge = document.createElement('span');
        badge.className = 'lesson-term-pill';
        badge.textContent = item.badge;
        const t = document.createElement('h4');
        t.className = 'lesson-summary-card-title';
        t.textContent = item.title;
        const d = document.createElement('p');
        d.className = 'lesson-summary-card-desc';
        d.textContent = item.desc;
        card.append(badge, t, d);
        cards.appendChild(card);
      });

      wrap.append(kicker, h3, p, cards);

      if (scene.allowFreeLab) {
        const labBtn = document.createElement('button');
        labBtn.type = 'button';
        labBtn.className = 'btn-pill btn-pill-secondary';
        labBtn.textContent = 'Abrir Laboratório Livre';
        labBtn.addEventListener('click', () => toggleFreeLab(true));
        wrap.appendChild(labBtn);
      }

      stageBody.appendChild(wrap);
    }
  }

  function handlePracticeCheck() {
    const scene = scenes[currentIndex];
    const pState = practiceState[currentIndex];
    const challenge = challenges[scene.challengeIndex];
    if (!challenge || pState.selectedOption === null) return;

    const ok = Boolean(evaluateChallenge?.(scene.challengeIndex, { selectedOption: pState.selectedOption }));
    pState.checked = true;
    pState.isCorrect = ok;

    const causalList = Array.isArray(scene.optionFeedback) ? scene.optionFeedback : [];
    const specificFeedback = causalList[pState.selectedOption];

    if (ok) {
      const justFinished = completeModuleChallenge(modId, scene.challengeIndex, challenges.length || 3);
      pState.feedback = specificFeedback || challenge.successMessage || 'Correto!';
      if (justFinished) {
        showToast('Todos os desafios concluídos! Módulo marcado (+50 XP).');
      }
    } else {
      pState.attempts += 1;
      recordModuleAttempt(modId, scene.challengeIndex, false, challenges.length || 3);
      const hint = challenge.hints?.[Math.min(pState.attempts - 1, (challenge.hints?.length || 1) - 1)];
      pState.feedback = specificFeedback || hint || 'Revise os coeficientes e tente outra alternativa.';
    }

    renderTopBar();
    renderStageBody();
    renderFooter();
  }

  function renderFooter() {
    clearEl(footerBar);
    const state = getState();
    const { isTeacher, isLockedForThisMod, maxAllowed } = getPaceLockInfo(state);

    if (freeLabMode) {
      const backBtn = document.createElement('button');
      backBtn.type = 'button';
      backBtn.className = 'lesson-back-btn';
      setBtnContent(backBtn, 'Voltar para a tela da aula', { iconLeft: 'arrow-left', iconSize: 16 });
      backBtn.addEventListener('click', () => toggleFreeLab(false));
      footerBar.appendChild(backBtn);
      return;
    }

    const scene = scenes[currentIndex];
    if (!scene) return;

    // Left controls
    const leftGroup = document.createElement('div');
    leftGroup.className = 'lesson-footer-left';

    const backBtn = document.createElement('button');
    backBtn.type = 'button';
    backBtn.className = 'lesson-back-btn';
    setBtnContent(backBtn, 'Voltar', { iconLeft: 'arrow-left', iconSize: 16 });
    backBtn.disabled = currentIndex === 0;
    backBtn.addEventListener('click', () => goToScene(currentIndex - 1));
    leftGroup.appendChild(backBtn);

    // Subtle helper actions on sim-mission (Hint / Skip or Teacher Demo)
    if (scene.kind === 'sim-mission') {
      const mState = missionState[currentIndex];
      if (!mState.solved) {
        const hintBtn = document.createElement('button');
        hintBtn.type = 'button';
        hintBtn.className = 'lesson-subtle-btn';
        setBtnContent(hintBtn, mState.showHint ? 'Ocultar dica' : 'Dica', { iconLeft: 'bulb', iconSize: 14 });
        hintBtn.addEventListener('click', () => {
          mState.showHint = !mState.showHint;
          renderMissionFeedbackBanner();
          renderFooter();
        });
        leftGroup.appendChild(hintBtn);

        const skipBtn = document.createElement('button');
        skipBtn.type = 'button';
        skipBtn.setAttribute('data-mission-skip', 'true');
        skipBtn.className = 'lesson-subtle-btn';
        setBtnContent(skipBtn, 'Ver resposta / Pular', { iconLeft: 'skip', iconSize: 13 });
        skipBtn.addEventListener('click', () => {
          if (scene.solutionPreset && typeof applyPreset === 'function') {
            applyPreset(scene.solutionPreset);
          }
          mState.skipped = true;
          mState.showHint = true;
          renderMissionFeedbackBanner();
          renderFooter();
        });
        leftGroup.appendChild(skipBtn);
      }

      if (isTeacher && scene.solutionPreset && typeof applyPreset === 'function') {
        const demoBtn = document.createElement('button');
        demoBtn.type = 'button';
        demoBtn.setAttribute('data-teacher-demo', 'true');
        demoBtn.className = 'lesson-subtle-btn is-teacher';
        setBtnContent(demoBtn, 'Demonstrar na Lousa', { iconLeft: 'sliders', iconSize: 13 });
        demoBtn.addEventListener('click', () => {
          applyPreset(scene.solutionPreset);
          showToast('Configuração modelo aplicada no simulador.');
        });
        leftGroup.appendChild(demoBtn);
      }
    }

    // Right primary CTA
    const rightGroup = document.createElement('div');
    rightGroup.className = 'lesson-footer-right';

    const nextBlockedByTeacher = isLockedForThisMod && currentIndex >= maxAllowed && currentIndex < scenes.length - 1;

    if (nextBlockedByTeacher) {
      const lockMsg = document.createElement('span');
      lockMsg.className = 'lesson-lock-notice';
      lockMsg.setAttribute('role', 'status');
      lockMsg.appendChild(createIcon('lock', 14));
      lockMsg.appendChild(document.createTextNode(' Aguardando o professor liberar a próxima tela'));
      rightGroup.appendChild(lockMsg);
    }

    const cta = document.createElement('button');
    cta.type = 'button';
    cta.setAttribute('data-lesson-continue', 'true');
    cta.className = 'btn-pill btn-pill-primary lesson-cta-btn';
    let unlockKey = '';

    if (scene.kind === 'practice') {
      const pState = practiceState[currentIndex];
      if (!pState.isCorrect) {
        if (pState.selectedOption === null) {
          setBtnContent(cta, 'Escolha uma resposta');
          cta.disabled = true;
        } else {
          setBtnContent(cta, 'Conferir', { iconRight: 'arrow-right', iconSize: 16 });
          cta.addEventListener('click', handlePracticeCheck);
        }
      } else {
        setBtnContent(cta, scene.ctaLabel || 'Continuar', { iconRight: 'arrow-right', iconSize: 16 });
        cta.disabled = nextBlockedByTeacher;
        cta.addEventListener('click', () => goToScene(currentIndex + 1));
        unlockKey = `practice:${currentIndex}`;
      }
    } else if (scene.kind === 'sim-mission') {
      const mState = missionState[currentIndex];
      const canAdvance = mState.everSolved || mState.skipped || isTeacher;
      if (mState.solved) {
        setBtnContent(cta, scene.ctaLabel || 'Continuar', { iconRight: 'arrow-right', iconSize: 16 });
        cta.classList.add('is-celebrate');
        unlockKey = `sim:${currentIndex}`;
      } else if (canAdvance) {
        setBtnContent(cta, 'Continuar', { iconRight: 'arrow-right', iconSize: 16 });
      } else {
        setBtnContent(cta, scene.ctaLockedLabel || 'Complete no simulador');
      }
      cta.disabled = !canAdvance || nextBlockedByTeacher;
      cta.addEventListener('click', () => goToScene(currentIndex + 1));
    } else if (scene.kind === 'summary') {
      const isDone = Boolean(state.completedModules?.[modId]);
      const axisNum = lesson.axisNumber || '';
      setBtnContent(cta, isDone ? `Eixo ${axisNum} concluído` : (scene.ctaLabel || 'Concluir eixo'), {
        iconRight: 'check',
        iconSize: 16
      });
      if (isDone) {
        cta.classList.add('is-celebrate');
        unlockKey = `summary:${currentIndex}`;
      }
      cta.addEventListener('click', () => {
        if (!getState().completedModules?.[modId]) {
          markModuleComplete(modId);
          showToast(`Eixo ${axisNum} concluído! +50 XP acumulados.`);
        } else {
          showToast(`Eixo ${axisNum} já está concluído ✓`);
        }
        renderFooter();
      });
    } else {
      setBtnContent(cta, scene.ctaLabel || 'Continuar', { iconRight: 'arrow-right', iconSize: 16 });
      cta.disabled = nextBlockedByTeacher;
      cta.addEventListener('click', () => goToScene(currentIndex + 1));
    }

    if (unlockKey && !isTeacher && unlockKey !== lastCtaUnlockKey) {
      cta.classList.add('is-state-reveal');
    }
    lastCtaUnlockKey = unlockKey;

    rightGroup.appendChild(cta);
    footerBar.append(leftGroup, rightGroup);
  }

  function renderDrawer() {
    clearEl(drawer);
    const state = getState();
    const isTeacher = isTeacherModeActive(state);
    const info = lesson.drawer || {};

    const container = document.createElement('div');
    container.className = 'lesson-drawer-inner';

    const head = document.createElement('div');
    head.className = 'lesson-drawer-head';

    const title = document.createElement('h4');
    title.id = `drawer-title-${modId}`;
    title.className = 'lesson-drawer-title';
    title.textContent = `Apoio — ${lesson.shortTitle}`;

    const closeBtn = document.createElement('button');
    closeBtn.type = 'button';
    closeBtn.className = 'lesson-top-btn';
    closeBtn.setAttribute('aria-label', 'Fechar painel de apoio');
    setBtnContent(closeBtn, 'Fechar', { iconRight: 'x', iconSize: 14 });
    closeBtn.addEventListener('click', () => closeDrawer());

    head.append(title, closeBtn);

    const tabs = document.createElement('div');
    tabs.className = 'lesson-drawer-tabs';
    tabs.setAttribute('role', 'tablist');

    const tabDefs = [
      { id: 'formulas', label: 'Fórmulas' }
    ];
    if (Array.isArray(info.transcript) && info.transcript.length > 0) {
      tabDefs.push({ id: 'transcript', label: 'Transcrição' });
    }
    if (isTeacher && info.teacherNote) {
      tabDefs.push({ id: 'teacher', label: 'Nota Docente' });
    }
    if (!tabDefs.some((t) => t.id === drawerTab)) drawerTab = 'formulas';

    tabDefs.forEach((t) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.setAttribute('role', 'tab');
      btn.setAttribute('aria-selected', String(drawerTab === t.id));
      btn.className = drawerTab === t.id ? 'lesson-drawer-tab is-active' : 'lesson-drawer-tab';
      btn.textContent = t.label;
      btn.addEventListener('click', () => {
        drawerTab = t.id;
        renderDrawer();
      });
      tabs.appendChild(btn);
    });

    const body = document.createElement('div');
    body.className = 'lesson-drawer-body';

    if (drawerTab === 'formulas') {
      const fList = document.createElement('div');
      fList.className = 'lesson-drawer-list';
      (info.formulas || []).forEach((f) => {
        const row = document.createElement('div');
        row.className = 'lesson-drawer-formula';
        const lbl = document.createElement('span');
        lbl.className = 'lesson-drawer-label';
        lbl.textContent = f.label;
        const code = document.createElement('code');
        code.className = 'lesson-drawer-code';
        code.textContent = f.expr;
        row.append(lbl, code);
        fList.appendChild(row);
      });
      body.appendChild(fList);

      const cList = document.createElement('div');
      cList.className = 'lesson-drawer-concepts';
      (info.concepts || []).forEach((c) => {
        const item = document.createElement('p');
        item.className = 'lesson-drawer-concept-item';
        const strong = document.createElement('strong');
        strong.textContent = `${c.term}: `;
        item.append(strong, document.createTextNode(c.desc));
        cList.appendChild(item);
      });
      body.appendChild(cList);
    } else if (drawerTab === 'transcript') {
      if (info.transcriptTitle) {
        const sub = document.createElement('p');
        sub.className = 'lesson-drawer-label';
        sub.textContent = info.transcriptTitle;
        body.appendChild(sub);
      }
      const tWrap = document.createElement('div');
      tWrap.className = 'lesson-drawer-transcript';
      (info.transcript || []).forEach((line) => {
        const p = document.createElement('p');
        p.textContent = line;
        tWrap.appendChild(p);
      });
      body.appendChild(tWrap);
    } else if (drawerTab === 'teacher' && isTeacher) {
      const note = document.createElement('div');
      note.className = 'lesson-feedback is-hint';
      note.textContent = info.teacherNote || '';
      body.appendChild(note);
    }

    container.append(head, tabs, body);
    drawer.appendChild(container);
  }

  function openDrawer(initialTab = 'formulas') {
    drawerTab = initialTab;
    renderDrawer();
    if (typeof drawer.showModal === 'function') {
      if (!drawer.open) drawer.showModal();
    } else {
      drawer.setAttribute('open', 'true');
    }
  }

  function closeDrawer() {
    if (typeof drawer.close === 'function' && drawer.open) drawer.close();
    else drawer.removeAttribute('open');
  }

  drawer.addEventListener('click', (e) => {
    if (e.target === drawer) closeDrawer();
  });

  function render() {
    // Enforce student pace cap if teacher just locked to an earlier step
    const { isLockedForThisMod, maxAllowed } = getPaceLockInfo();
    if (isLockedForThisMod && currentIndex > maxAllowed) {
      currentIndex = maxAllowed;
      freeLabMode = false;
      applySceneEntryEffects(currentIndex);
    }
    renderTopBar();
    renderStageBody();
    renderFooter();
    if (drawer.open) renderDrawer();
  }

  // Keyboard navigation (← / → / Enter when not inside interactive form controls)
  document.addEventListener('keydown', (e) => {
    if (section.classList.contains('hidden')) return;
    if (section.closest('.hidden')) return;
    if (drawer.open) return;

    const tag = (document.activeElement?.tagName || '').toLowerCase();
    if (tag === 'input' || tag === 'textarea' || tag === 'select') return;

    if (e.key === 'ArrowRight') {
      const cta = footerBar.querySelector('[data-lesson-continue]');
      if (cta && !cta.disabled) {
        e.preventDefault();
        cta.click();
      }
    } else if (e.key === 'ArrowLeft') {
      if (!freeLabMode && currentIndex > 0) {
        e.preventDefault();
        goToScene(currentIndex - 1);
      }
    } else if (e.key === 'Enter' && tag !== 'button' && tag !== 'a') {
      const cta = footerBar.querySelector('[data-lesson-continue]');
      if (cta && !cta.disabled) {
        e.preventDefault();
        cta.click();
      }
    }
  });

  // React to global state updates (session switch, teacher answers, class pace, reset)
  subscribe((_, changeKey) => {
    if (changeKey === 'reset') {
      missionState.forEach((m) => {
        m.solved = false;
        m.everSolved = false;
        m.outOfCondition = false;
        m.skipped = false;
        m.showHint = false;
        m.feedback = null;
      });
      practiceState.forEach((p) => {
        p.selectedOption = null;
        p.checked = false;
        p.isCorrect = false;
        p.attempts = 0;
        p.feedback = null;
        p.localReveal = false;
      });
      currentIndex = 0;
      freeLabMode = false;
    }
    if (changeKey === 'session' || changeKey === 'mode' || changeKey === 'teacher-answers') {
      practiceState.forEach((p) => {
        p.localReveal = false;
      });
    }
    render();
  });

  // Initial mount
  applySceneEntryEffects(0);
  render();

  return {
    goToScene,
    toggleFreeLab,
    notifySimulatorChange: evaluateCurrentMissionLive,
    getCurrentIndex: () => currentIndex,
    refresh: render
  };
}
