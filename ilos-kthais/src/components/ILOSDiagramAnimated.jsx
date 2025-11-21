import React, { useRef, useEffect, useState } from 'react';

// Example path: simple curve (can replace with more complex path)
const pathPoints = Array.from({ length: 600 }, (_, x) => ({
  x,
  y: 200 + 50 * Math.sin((x / 600) * 4 * Math.PI) // wavy path
}));

export default function BoatILOSAnimation() {
  const canvasRef = useRef(null);
  const [boatPos, setBoatPos] = useState({ x: 50, y: 150 });
  const [t, setT] = useState(0); // parameter along path

  useEffect(() => {
    let animationFrameId;

    const speed = 50; // pixels per second
    let lastTime = performance.now();

    const render = (time) => {
      const deltaTime = (time - lastTime) / 1000; // seconds
      lastTime = time;

      // ------------------ Move boat along its own trajectory ------------------
      // Here we can define the boat's velocity (vx, vy)
      const vx = 40; // px/sec along x
      const vy = 20 * Math.sin(t); // wavy y motion
      const newX = boatPos.x + vx * deltaTime;
      const newY = boatPos.y + vy * deltaTime;
      const newBoatPos = { x: newX, y: newY };
      setBoatPos(newBoatPos);

      draw(canvasRef.current, newBoatPos, pathPoints);

      setT(prev => prev + deltaTime); // increment t for wave calculation
      animationFrameId = requestAnimationFrame(render);
    };

    animationFrameId = requestAnimationFrame(render);

    return () => cancelAnimationFrame(animationFrameId);
  }, [boatPos, t]);

  return <canvas ref={canvasRef} width={600} height={400} />;
}

// ------------------ Draw function ------------------
function draw(canvas, boat, path) {
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  // ------------------ Draw Path ------------------
  ctx.strokeStyle = '#999';
  ctx.lineWidth = 2;
  ctx.beginPath();
  path.forEach((pt, i) => {
    if (i === 0) ctx.moveTo(pt.x, pt.y);
    else ctx.lineTo(pt.x, pt.y);
  });
  ctx.stroke();

  // ------------------ Draw Boat ------------------
  const boatAngle = Math.atan2(boat.vy || 0, boat.vx || 1); // current heading
  ctx.save();
  ctx.translate(boat.x, boat.y);
  ctx.rotate(boatAngle);
  ctx.fillStyle = '#0077be';
  ctx.beginPath();
  ctx.moveTo(0, -10);
  ctx.lineTo(-15, 10);
  ctx.lineTo(15, 10);
  ctx.closePath();
  ctx.fill();
  ctx.restore();

  // ------------------ Compute Cross-Track Error ------------------
  const closestPt = getClosestPointOnPath(boat, path);
  const e = distance(boat, closestPt);

  // ------------------ Draw Cross-Track Vector ------------------
  ctx.strokeStyle = 'red';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(boat.x, boat.y);
  ctx.lineTo(closestPt.x, closestPt.y);
  ctx.stroke();
  ctx.fillStyle = 'red';
  ctx.fillText(`e (cross-track) = ${e.toFixed(1)} px`, boat.x + 5, boat.y - 5);

  // ------------------ Draw Desired Heading Vector ------------------
  ctx.strokeStyle = 'green';
  ctx.beginPath();
  ctx.moveTo(boat.x, boat.y);
  const psi_d_x = closestPt.x - boat.x;
  const psi_d_y = closestPt.y - boat.y;
  ctx.lineTo(boat.x + psi_d_x, boat.y + psi_d_y);
  ctx.stroke();
  const psi_d = Math.atan2(psi_d_y, psi_d_x) * 180 / Math.PI;
  ctx.fillStyle = 'green';
  ctx.fillText(`ψ_d = ${psi_d.toFixed(0)}°`, boat.x + psi_d_x/2, boat.y + psi_d_y/2);

  // ------------------ Draw Current Heading Vector ------------------
  ctx.strokeStyle = 'blue';
  ctx.beginPath();
  ctx.moveTo(boat.x, boat.y);
  const psi = Math.atan2(boat.vy || 0, boat.vx || 1) * 180 / Math.PI;
  ctx.lineTo(boat.x + 50 * Math.cos(psi * Math.PI / 180), boat.y + 50 * Math.sin(psi * Math.PI / 180));
  ctx.stroke();
  ctx.fillStyle = 'blue';
  ctx.fillText(`ψ = ${psi.toFixed(0)}°`, boat.x + 20, boat.y + 20);
}

// ------------------ Helpers ------------------
function distance(p1, p2) {
  return Math.sqrt((p1.x - p2.x)**2 + (p1.y - p2.y)**2);
}

// Find closest point on path for cross-track error
function getClosestPointOnPath(boat, path) {
  let minDist = Infinity;
  let closest = path[0];
  path.forEach(pt => {
    const d = distance(boat, pt);
    if (d < minDist) {
      minDist = d;
      closest = pt;
    }
  });
  return closest;
}
