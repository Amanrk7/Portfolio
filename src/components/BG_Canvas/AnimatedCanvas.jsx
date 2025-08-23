// src/components/AnimatedCanvas.jsx
import { useRef, useEffect } from "react";

const NUM_SHAPES = 6;

const COLORS = [
  "rgb(86, 119, 64)", // Tomato
  "rgba(30, 144, 255, 0.4)", // DodgerBlue
  "rgb(42, 63, 76)", // LimeGreen
  "rgb(154, 127, 101)", // Gold
  "rgb(70, 54, 79)", // BlueViolet
  "rgb(37, 37, 35)", // DeepPink
];

const SHAPE_TYPES = ["circle", "triangle", "rectangle"];

const AnimatedCanvas = () => {
  const canvasRef = useRef(null);
  const shapes = useRef([]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    for (let i = 0; i < NUM_SHAPES; i++) {
      shapes.current.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        size: 500 + Math.random() * 40,
        color: COLORS[i % COLORS.length],
        rotation: Math.random() * Math.PI * 2,
        speed:
          (Math.random() > 0.5 ? 1 : -1) * (0.0015 + Math.random() * 0.003),
        type: SHAPE_TYPES[i % SHAPE_TYPES.length],
      });
    }

    const drawShape = (ctx, shape) => {
      ctx.save();
      ctx.translate(shape.x, shape.y);
      ctx.rotate(shape.rotation);
      ctx.fillStyle = shape.color;

      switch (shape.type) {
        case "circle":
          ctx.beginPath();
          ctx.arc(0, 0, shape.size / 2, 0, Math.PI * 2);
          ctx.fill();
          break;
        case "triangle":
          ctx.beginPath();
          ctx.moveTo(0, -shape.size / 2);
          ctx.lineTo(shape.size / 2, shape.size / 2);
          ctx.lineTo(-shape.size / 2, shape.size / 2);
          ctx.closePath();
          ctx.fill();
          break;
        case "rectangle":
          ctx.fillRect(
            -shape.size / 2,
            -shape.size / 2,
            shape.size,
            shape.size
          );
          break;
      }

      ctx.restore();
    };

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      shapes.current.forEach((shape) => {
        shape.rotation += shape.speed;
        drawShape(ctx, shape);
      });

      requestAnimationFrame(animate);
    };

    animate();
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="flex-wrap"
      style={{
        position: "fixed",
        top: "0px",
        left: "0px",
        opacity: 1,
        pointerEvents: "none",
        display: "flex",
        justifySelf: "anchor-center",
        alignSelf: "anchor-center",
        filter: "blur(90px)",
        background: "#00000000",
        width: "70%",
        height: "70%",
        top: "5%",
      }}
    />
  );
};

export default AnimatedCanvas;
