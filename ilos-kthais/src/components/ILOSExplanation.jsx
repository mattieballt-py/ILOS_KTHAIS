import { Underline } from "lucide-react";
import React from "react";
import ILOSvLOSAnimated from "./ILOSAnimation";
import ILOSDiagram from "./ILOSDiagramAnimated";



export default function ILOSExplanation() {
  return (
    <div style={styles.container}>
      <h2 style={styles.heading}>Understanding ILOS (Integral Line-Of-Sight)</h2>
      <h3 style={styles.caption}>Caharija et al. 2016 "Integral Line-of-Sight Guidance and Control of Underactuated Marine Vehicles: Theory, Simulations, and Experiments"<a style={styles.cite} href="#ref1"><sup>[1]</sup></a> Explained Simply</h3>
      <p style={styles.author}> By Mattie Ball, Max Decman</p>

      <hr style={styles.divider} />

      <p style={styles.p}>
        Accurate pathfollowing for Autonomous underwater vehicles (AUVs) requires robust control methods to overcome the effects of ocean disturbances.
        If the AUV only reacts to the
        path visually, it tends to drift off course, resulting in large drift errors and, with the absense of GPS underwater, inprecise positioning, which limits practical capabilities of underwater robotics.
      </p>

      <h3 style={styles.subheading}>Why LOS Alone Isn’t Enough</h3>
      <p style={styles.p}>
        LOS, or Line-Of-Sight guidance, works by aiming the AUV toward a point
        ahead on the desired path. <a style={styles.cite} href="#ref2"><sup>[2]</sup></a>
 This works well with no current, but when the
        ocean pushes sideways, the AUV constantly drifts and never fully corrects.
      </p>
      <ILOSvLOSAnimated width={1000} height={700} />

      <h3 style={styles.subheading}>The Key Idea Behind ILOS</h3>
      <p style={styles.p}>
        ILOS adds an integral term, which means it accumulates
        the sideways drift over time. If the AUV keeps getting pushed
        in one direction, the integral grows, telling the system:
      </p>

      <p style={styles.p}>
        If the AUV is repeatedly pushed sideways by ocean current, the cross-track 
        error <i>e</i> stays non-zero. The integral term <strong>∫ e dt</strong> grows over time 
        and forces ψ<sub>d</sub> to tilt slightly into the current. In other words:
      </p>
      <blockquote style={styles.quote}>
        “You've been drifting for a while… start heading into the current.”
      </blockquote>

      <p style={styles.p}>
        This makes the AUV aim slightly upstream, cancelling the effect of the
        current and allowing accurate path following.
      </p>

      <p style={styles.p}>
  The standard LOS method chooses a steering angle based on the cross-track
  error <i>e</i> (sideways distance from the path). The key ILOS steering law from the paper<a style={styles.cite} href="#ref1"><sup>[1]</sup></a> is:
      </p>



      <pre style={styles.equation}>
ψ<sub>d</sub> = atan2( y<sub>path</sub> − y , x<sub>path</sub> − x ) − atan( (e + k<sub>I</sub> ∫ e dt) / Δ )
      </pre>

      <p style={styles.p}>
        Here:
      </p>

      <ul style={styles.list}>
        <li><strong>ψ<sub>d</sub></strong> — desired heading angle</li>
        <li><strong>(x, y)</strong> — AUV position</li>
        <li><strong>(x<sub>path</sub>, y<sub>path</sub>)</strong> — lookahead point on the desired path</li>
        <li><strong>e</strong> — cross-track error (how far the AUV is from the path)</li>
        <li><strong>Δ</strong> — lookahead distance</li>
        <li><strong>k<sub>I</sub></strong> — integral gain</li>
        <li>
          <strong>∫ e dt</strong> — the accumulated sideways error over time 
          (this is the “memory” of how long the AUV has been pushed off course)
        </li>
      </ul>
      <ILOSDiagram width={1000} height={700} />

      <p style={styles.p}>
        If the AUV is repeatedly pushed sideways by ocean current, the cross-track 
        error <i>e</i> stays non-zero. The integral term <strong>∫ e dt</strong> grows over time 
        and forces ψ<sub>d</sub> to tilt slightly into the current. In other words:
      </p>

      <h3 style={styles.subheading}>How ILOS Works (Simplified)</h3>
      <ol style={styles.list}>
        <li>Measure how far the AUV is from the path (cross-track error).</li>
        <li>Add up this error over time (integral).</li>
        <li>Modify the LOS steering angle using this accumulated error.</li>
        <li>The AUV naturally points slightly into the current, stabilizing the path.</li>
      </ol>

      <h3 style={styles.subheading}>Intuition</h3>
      <p style={styles.p}>
        LOS is like trying to walk straight while being pushed by wind — you only
        look at where you want to go. ILOS is like leaning into the wind: you
        learn how the wind pushes you and compensate for it.
      </p>

      <p style={styles.summary}>
        <strong>
          In short: ILOS is LOS with memory, allowing the AUV to “think ahead” and
          cancel ocean currents automatically. It's an essential guidance method for nautical navigation and applied together with model-based control methods, enable accurate AUV pathfollowing.
        </strong>
      </p>
      <h3 style={styles.subheading}>References</h3>
      <ol style={styles.references}>
        <li id="ref1">
     <i>Integral Line-of-Sight Guidance and Control of Underactuated Marine Vehicles: Theory, Simulations, and Experiments</i> 
    In: <i>IEEE</i>; 2016. 
        <a 
      href="https://ieeexplore.ieee.org/document/7422058" 
      target="_blank" 
      rel="noopener noreferrer"
        >
        View paper
        </a>
       </li>
        <li id="ref2">
    Breivik M, Fossen TI. <i>Guidance laws for autonomous underwater vehicles.</i> 
    In: <i>OCEANS ‘09</i>; 2009. p. 1–6. 
        <a 
      href="https://www.researchgate.net/publication/221787728_Guidance_Laws_for_Autonomous_Underwater_Vehicles" 
      target="_blank" 
      rel="noopener noreferrer"
        >
        View paper
        </a>
       </li>Caharija W, Pettersen K, et al.
       
      </ol>

    </div>
  );
}

const styles = {
  container: {
    maxWidth: "800px",
    margin: "40px auto",
    padding: "20px",
    lineHeight: 1.6,
    background: "#fafafa",
    borderRadius: "12px",
    border: "1px solid #ddd",
  },
  heading: {
    fontSize: "28px",
    marginBottom: "4px",
    paddingBottom: "0px",
  },

  caption: {
    fontSize: "18px",
    fontStyle: "italic",
    marginTop: "0px",
    marginBottom: "0px",
    color: "grey",
    fontWeight: "500",
  },

  author: {
    fontSize: "16px",
    margin: "0",
    marginBottom: "20px",
  },
  subheading: {
    fontSize: "20px",
    marginTop: "20px",
  },
  p: {
    fontSize: "16px",
    margin: "10px 0",
  },
  quote: {
    fontStyle: "italic",
    background: "#f0f0f0",
    padding: "10px 15px",
    borderLeft: "4px solid #555",
    margin: "15px 0",
  },
  cite: {
    color: "black:",
    fontSize: "16px",
    textDecoration: "none",
  },

  list: {
    paddingLeft: "18px",
    fontSize: "16px",
  },
  summary: {
    marginTop: "25px",
    fontSize: "18px",
    background: "#eef6ff",
    padding: "15px",
    borderRadius: "8px",
    border: "1px solid #cce0ff",
  },
  
  divider: {
    border: "none",
    borderTop: "1px solid #e0e0e0",
    margin: "20px 0",
    width: "100%",
  },
  references: {
  paddingLeft: "20px",
  fontSize: "15px",
  lineHeight: 1.5,
  marginTop: "10px",
},

  
};
