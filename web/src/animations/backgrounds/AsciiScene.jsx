import { useEffect, useRef } from 'react';
import { renderParticles } from './ParticleField';

const glyphs = ' .:-=+*#%@';
const turn = Math.PI * 2;

// The (2, 3) torus knot, tube normals and perspective come from the COMPUTE scene in the backup.
function makeTorus(segments, tubeSegments) {
  const points = [];
  for (let i = 0; i < segments; i++) {
    const u = i / segments * turn;
    const radius = 2 + Math.cos(3 * u);
    for (let j = 0; j < tubeSegments; j++) {
      const v = j / tubeSegments * turn;
      points.push([
        (radius + 0.4 * Math.cos(v)) * Math.cos(2 * u),
        (radius + 0.4 * Math.cos(v)) * Math.sin(2 * u),
        -Math.sin(3 * u) + 0.4 * Math.sin(v),
      ]);
    }
  }
  return points;
}

const glyphSize = 14;
const ink = ['#da164c', '#ff6087'];

function makeAtlas(fontSize, ratio) {
  const cell = glyphSize * Math.ceil(ratio);
  const atlas = document.createElement('canvas');
  atlas.width = glyphs.length * cell;
  atlas.height = ink.length * cell;
  const ctx = atlas.getContext('2d');
  ctx.font = fontSize * Math.ceil(ratio) + 'px monospace';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ink.forEach((color, row) => {
    ctx.fillStyle = color;
    [...glyphs].forEach((glyph, col) => ctx.fillText(glyph, (col + .5) * cell, (row + .5) * cell));
  });
  return { atlas, cell };
}

function renderTorus(context, points, centerX, centerY, size, time, pointer, dots, { atlas, cell }) {
  const ax = time * 0.15 + pointer.y * 0.74;
  const ay = time * 0.24 + pointer.x * 0.74;
  const az = time * 0.11 - 0.4;
  const [cx, sx, cy, sy, cz, sz] = [Math.cos(ax), Math.sin(ax), Math.cos(ay), Math.sin(ay), Math.cos(az), Math.sin(az)];
  const step = size < 105 ? 5 : 6;

  context.globalCompositeOperation = 'lighter';
  for (const [x, y, z] of points) {
    const tiltY = y * cx - z * sx;
    const tiltZ = y * sx + z * cx;
    const spinX = x * cy + tiltZ * sy;
    const depth = -x * sy + tiltZ * cy;
    const scale = size * 6 / (6 + depth);
    const px = Math.round((centerX + (spinX * cz - tiltY * sz) * scale) / step) * step;
    const py = Math.round((centerY + (spinX * sz + tiltY * cz) * scale) / step) * step;
    const light = Math.max(0, Math.min(1, (3.5 - depth) / 7));
    const glint = Math.hypot(px - pointer.px, py - pointer.py) < size * 0.65;
    const row = light > .65 ? 1 : 0;
    context.globalAlpha = 0.15 + light * 0.43 + (glint ? 0.17 : 0);
    if (dots && light < .58) {
      context.fillStyle = ink[row];
      context.fillRect(px, py, 1.3, 1.3);
      continue;
    }
    const column = Math.round(light * (glyphs.length - 1));
    if (column) context.drawImage(atlas, column * cell, row * cell, cell, cell, px - glyphSize / 2, py - glyphSize / 2, glyphSize, glyphSize);
  }
}

export function AsciiScene({ paused }) {
  const canvasRef = useRef(null);
  const timeRef = useRef(1.3);

  useEffect(() => {
    const canvas = canvasRef.current;
    const stage = canvas.parentElement;
    const hero = stage.closest('.hero');
    const context = canvas.getContext('2d');
    if (!context) return;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');
    let width = 0;
    let height = 0;
    let compact = false;
    let points = [];
    let atlas;
    const styles = new Map();
    function setStyle(name, value) {
      if (styles.get(name) === value) return;
      styles.set(name, value);
      stage.style.setProperty(name, value);
    }
    let inView = false;
    let frame = 0;
    let lastTime = 0;
    const target = { x: 0, y: 0, active: false };
    const pointer = { x: 0, y: 0, px: -1000, py: -1000 };

    function draw() {
      context.clearRect(0, 0, width, height);
      const centerX = width * 0.5 + pointer.x * 13;
      const centerY = height * 0.47 + pointer.y * 10;
      const size = Math.min(width, height) * 0.165;
      renderTorus(context, points, centerX, centerY, size, timeRef.current, pointer, compact, atlas);
      renderParticles(context, compact ? 36 : 94, centerX, centerY, size, timeRef.current, pointer);
      context.globalAlpha = 1;
      context.globalCompositeOperation = 'source-over';
    }

    function tick(now) {
      const interval = compact ? 48 : 30;
      if (now - lastTime >= interval) {
        timeRef.current += Math.min(now - lastTime, 50) / 1000;
        lastTime = now;
        pointer.x += (target.x - pointer.x) * 0.16;
        pointer.y += (target.y - pointer.y) * 0.16;
        pointer.px = target.active ? width * (0.5 + pointer.x * 0.5) : -1000;
        pointer.py = target.active ? height * (0.5 + pointer.y * 0.5) : -1000;
        setStyle('--view-x', (pointer.x * 16).toFixed(2) + 'px');
        setStyle('--view-y', (pointer.y * 12).toFixed(2) + 'px');
        setStyle('--tilt-x', (pointer.y * -7).toFixed(2) + 'deg');
        setStyle('--tilt-y', (pointer.x * 9).toFixed(2) + 'deg');
        setStyle('--lamp', (50 + pointer.x * 30).toFixed(1) + '%');
        if (!compact) setStyle('--depth-y', Math.min(window.scrollY * 0.17, 118) + 'px');
        draw();
      }
      frame = requestAnimationFrame(tick);
    }

    function sync() {
      cancelAnimationFrame(frame);
      if (!paused && !reduced.matches && inView && !document.hidden) {
        lastTime = performance.now();
        frame = requestAnimationFrame(tick);
      } else if (paused || reduced.matches) {
        pointer.x = 0;
        pointer.y = 0;
        pointer.px = -1000;
        pointer.py = -1000;
        for (const name of ['--view-x', '--view-y', '--tilt-x', '--tilt-y', '--lamp', '--depth-y']) {
          stage.style.removeProperty(name);
        }
        draw();
      }
    }

    function resize() {
      const rect = canvas.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      compact = width < 450 || !finePointer.matches;
      const ratio = Math.min(window.devicePixelRatio || 1, compact ? 1.25 : 1.75);
      canvas.width = Math.round(width * ratio);
      canvas.height = Math.round(height * ratio);
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
      atlas = makeAtlas(compact ? 8 : 10, ratio);
      points = compact ? makeTorus(60, 6) : makeTorus(112, 10);
      draw();
    }

    function move(event) {
      if (paused || reduced.matches || event.pointerType === 'touch') return;
      const rect = canvas.getBoundingClientRect();
      target.x = Math.max(-1, Math.min(1, (event.clientX - rect.left) * 2 / rect.width - 1));
      target.y = Math.max(-1, Math.min(1, (event.clientY - rect.top) * 2 / rect.height - 1));
      target.active = true;
    }

    function reset() {
      target.x = 0;
      target.y = 0;
      target.active = false;
    }

    const sizeObserver = new ResizeObserver(resize);
    sizeObserver.observe(canvas);
    const visibility = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      hero.dataset.sceneVisible = String(inView);
      sync();
    });
    visibility.observe(hero);
    document.addEventListener('visibilitychange', sync);
    reduced.addEventListener('change', sync);
    finePointer.addEventListener('change', resize);
    hero.addEventListener('pointermove', move);
    hero.addEventListener('pointerleave', reset);
    resize();
    return () => {
      cancelAnimationFrame(frame);
      sizeObserver.disconnect();
      visibility.disconnect();
      document.removeEventListener('visibilitychange', sync);
      reduced.removeEventListener('change', sync);
      finePointer.removeEventListener('change', resize);
      hero.removeEventListener('pointermove', move);
      hero.removeEventListener('pointerleave', reset);
    };
  }, [paused]);

  return <canvas className="hero-ascii" ref={canvasRef} aria-hidden="true" />;
}

