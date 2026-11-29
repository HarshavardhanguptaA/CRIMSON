export function renderParticles(context, count, centerX, centerY, size, time, pointer) {
  for (let i = 0; i < count; i++) {
    const phase = i * 2.39996;
    const angle = phase + time * (0.12 + (i % 6) * 0.018);
    const radius = size * (1.2 + (i % 17) / 6);
    let x = centerX + Math.cos(angle) * radius * 1.16;
    let y = centerY + Math.sin(angle) * radius * 0.87 + Math.sin(time + phase) * size * 0.12;
    const dx = x - pointer.px;
    const dy = y - pointer.py;
    const distance = Math.hypot(dx, dy);
    const influence = Math.max(0, 1 - distance / (size * 1.2));
    x += dx * influence * 0.85;
    y += dy * influence * 0.85;
    const glint = 0.5 + Math.sin(time * 1.15 + phase) * 0.48;
    const point = i % 11 === 0 ? 2.5 : 1.25;
    context.fillStyle = i % 11 === 0 ? '#ffdede' : '#ff315f';
    context.globalAlpha = 0.21 + glint * 0.62 + influence * 0.15;
    context.fillRect(x, y, point, point);
    if (point > 2) {
      context.globalAlpha *= 0.19;
      context.fillRect(x - 2, y - 2, 6, 6);
    }
  }
}
