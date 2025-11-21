import React, { useRef, useEffect } from "react";

export default function ILOSDemo({ width = 900, height = 360 }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");

    // --- Simulation parameters ---
    const dt = 0.05; // time step
    const L = 8.0;   // lookahead distance
    const k_int = 0.6; // integral gain
    const Kp = 1.2; // heading proportional gain
    const max_heading_rate = 0.6;
    const u = 1.0; // forward speed
    const current_vy = 0.18; // lateral current

    // Initial states [x, y, heading]
    let los = { x: 0, y: -4, psi: 0 };
    let ilos = { x: 0, y: -4, psi: 0 };
    let e_int = 0; // integral for ILOS

    // Path is the x-axis (y = 0)
    const path_y = 0;

    let time = 0;

    function wrap(angle) {
      return ((angle + Math.PI) % (2 * Math.PI)) - Math.PI;
    }

    function step() {
      // --- LOS guidance ---
      const psi_des_los = Math.atan2(path_y - los.y, L);
      const e_psi_los = wrap(psi_des_los - los.psi);
      const r_cmd_los = Math.max(
        -max_heading_rate,
        Math.min(max_heading_rate, Kp * e_psi_los)
      );

      los.x += u * Math.cos(los.psi) * dt;
      los.y += u * Math.sin(los.psi) * dt + current_vy * dt;
      los.psi += r_cmd_los * dt;

      // --- ILOS guidance ---
      const cross_track = ilos.y - path_y;
      e_int += cross_track * dt;

      const psi_des_ilos = Math.atan2(-(ilos.y + k_int * e_int), L);
      const e_psi_ilos = wrap(psi_des_ilos - ilos.psi);
      const r_cmd_ilos = Math.max(
        -max_heading_rate,
        Math.min(max_heading_rate, Kp * e_psi_ilos)
      );

      ilos.x += u * Math.cos(ilos.psi) * dt;
      ilos.y += u * Math.sin(ilos.psi) * dt + current_vy * dt;
      ilos.psi += r_cmd_ilos * dt;

      time += dt;
    }

    // --- Animation Loop ---
    function draw() {
      step();

      ctx.clearRect(0, 0, width, height);

      // Draw path line (horizontal)
      ctx.strokeStyle = "#888";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(0, height / 2);
      ctx.lineTo(width, height / 2);
      ctx.stroke();

      // Convert world → screen coordinates
      const scale = 10; // px per meter
      const xoff = 50;
      const yoff = height / 2;

      function drawVehicle(v, color) {
        const sx = xoff + v.x * scale;
        const sy = yoff - v.y * scale;

        ctx.fillStyle = color;
        ctx.beginPath();
        ctx.arc(sx, sy, 6, 0, Math.PI * 2);
        ctx.fill();
      }

      function drawTrail(trail, color) {
        ctx.strokeStyle = color;
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        for (let i = 0; i < trail.length; i++) {
          const p = trail[i];
          const sx = xoff + p.x * scale;
          const sy = yoff - p.y * scale;
          if (i === 0) ctx.moveTo(sx, sy);
          else ctx.lineTo(sx, sy);
        }
        ctx.stroke();
      }

      // store trails
      if (!draw.trails) draw.trails = { los: [], ilos: [] };
      draw.trails.los.push({ x: los.x, y: los.y });
      draw.trails.ilos.push({ x: ilos.x, y: ilos.y });

      drawTrail(draw.trails.los, "red");
      drawTrail(draw.trails.ilos, "blue");

      drawVehicle(los, "red");
      drawVehicle(ilos, "blue");

      // Labels
      ctx.fillStyle = "red";
      ctx.fillText("LOS", 10, 20);

      ctx.fillStyle = "blue";
      ctx.fillText("ILOS", 10, 40);

      ctx.fillStyle = "black";
      ctx.fillText(`Time: ${time.toFixed(1)} s`, 10, 60);

      requestAnimationFrame(draw);
    }

    draw();
  }, [width, height]);

  return (
    <canvas
      ref={canvasRef}
      width={width}
      height={height}
      style={{ border: "1px solid #ccc", borderRadius: "6px" }}
    />
  );
}
