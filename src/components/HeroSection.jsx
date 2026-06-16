import React, { useEffect, useRef, useMemo } from 'react';

import * as THREE from 'three';

import { motion } from "framer-motion";



// --- Skills Icons Data ---

const skills = [

  { name: "React", color: "#61DAFB", icon: "⚛️" },

  { name: "Next.js", color: "#FFFFFF", icon: "▲" },

  { name: "Node.js", color: "#339933", icon: "🟢" },

  { name: "Tailwind", color: "#38B2AC", icon: "🌊" },

  { name: "Three.js", color: "#FFFFFF", icon: "🎲" },

  { name: "TypeScript", color: "#3178C6", icon: "TS" },

  { name: "MongoDB", color: "#47A248", icon: "🍃" },

  { name: "PostgreSQL", color: "#336791", icon: "🐘" },

  { name: "AWS", color: "#FF9900", icon: "☁️" },

  { name: "Docker", color: "#2496ED", icon: "🐳" },

  { name: "Figma", color: "#F24E1E", icon: "🎨" },

  { name: "Redux", color: "#764ABC", icon: "🔄" },

  { name: "Git", color: "#F05032", icon: "xb" },

  { name: "GraphQL", color: "#E10098", icon: "◈" },

];



const HeroSection = () => {

  const canvasRef = useRef(null);



  // --- Background Stars Logic (No Changes, keep it lightweight) ---

  useEffect(() => {

    let renderer, scene, camera, starField, clock, animationFrameId;

    function initStars() {

      const canvas = canvasRef.current;

      if (!canvas) return;

      scene = new THREE.Scene();

      camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);

      camera.position.z = 1;

      renderer = new THREE.WebGLRenderer({ canvas, antialias: false, alpha: true });

      renderer.setSize(window.innerWidth, window.innerHeight);

      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

      const starGeometry = new THREE.BufferGeometry();

      const starCount = 800;

      const positions = new Float32Array(starCount * 3);

      for (let i = 0; i < starCount; i++) {

        const i3 = i * 3;

        const radius = 1.5 * Math.cbrt(Math.random());

        const theta = Math.random() * 2 * Math.PI;

        const phi = Math.acos(2 * Math.random() - 1);

        positions[i3] = radius * Math.sin(phi) * Math.cos(theta);

        positions[i3 + 1] = radius * Math.sin(phi) * Math.sin(theta);

        positions[i3 + 2] = radius * Math.cos(phi);

      }

      starGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));

      const starMaterial = new THREE.PointsMaterial({ color: 0x8b5cf6, size: 0.003, transparent: true, opacity: 0.6, depthWrite: false });

      starField = new THREE.Points(starGeometry, starMaterial);

      scene.add(starField);

      clock = new THREE.Clock();

      animate();

    }

    function animate() {

      const delta = clock.getDelta();

      if (starField) { starField.rotation.y -= delta / 15; starField.rotation.x += delta / 30; }

      renderer.render(scene, camera);

      animationFrameId = requestAnimationFrame(animate);

    }

    initStars();

    return () => { cancelAnimationFrame(animationFrameId); if(renderer) renderer.dispose(); };

  }, []);



  return (

    <section className="relative w-full h-screen mx-auto overflow-hidden bg-[#030014]">

     



      <canvas ref={canvasRef} className="absolute inset-0 z-0" />



      {/* Hero Content */}

      <div className="relative z-20 w-full h-full max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 items-center pt-20">

       

        {/* Left: Text */}

        <div className="flex flex-col gap-6 text-center lg:text-left items-center lg:items-start z-30">

           <div className="px-4 py-1 rounded-full border border-purple-500/30 bg-purple-900/20 text-purple-300 text-sm font-medium tracking-wide">

              Frontend Magician

           </div>

           

           <h1 className="text-5xl md:text-7xl font-bold text-white leading-tight">

             DIKSHA<br />

             <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-500 via-pink-500 to-cyan-500 animate-pulse">

             

             </span>

           </h1>

           

           <p className="text-gray-400 text-lg max-w-lg">

             I don't just write code; I build immersive, high-performance web universes using the latest tech stack.

           </p>

           

           <div className="flex gap-4">

             <button className="px-8 py-3 bg-gradient-to-r from-purple-600 to-pink-600 rounded-xl text-white font-bold shadow-lg hover:scale-105 transition-transform">

               My Projects

             </button>

           </div>

        </div>



        {/* Right: THE 3D ICON CLOUD */}

        <div className="w-full h-[500px] flex items-center justify-center relative">

           <IconCloud />

        </div>



      </div>

    </section>

  );

};



// --- 3D TAG CLOUD COMPONENT (Optimized for 60FPS) ---

const IconCloud = () => {

  const radius = 220;

  const containerRef = useRef(null);

 

  // Refs for animation values (No State = No Re-renders)

  const rotationSpeed = useRef({ x: 0.0002, y: 0.0002 }); // Target Speed

  const currentSpeed = useRef({ x: 0.0002, y: 0.0002 }); // Smoothed Speed

  const currentRot = useRef({ x: 0, y: 0 }); // Accumulative Rotation

  const iconRefs = useRef([]); // To access DOM elements directly



  // Pre-calculate 3D positions

  const iconsWithPos = useMemo(() => {

    const phi = Math.PI * (3 - Math.sqrt(5));

    return skills.map((skill, i) => {

      const y = 1 - (i / (skills.length - 1)) * 2;

      const radiusAtY = Math.sqrt(1 - y * y);

      const theta = phi * i;

      return {

          ...skill,

          x: Math.cos(theta) * radiusAtY * radius,

          y: y * radius,

          z: Math.sin(theta) * radiusAtY * radius

      };

    });

  }, []);



  // Mouse Handlers

  const handleMouseMove = (e) => {

      if (!containerRef.current) return;

      const rect = containerRef.current.getBoundingClientRect();

      const x = e.clientX - rect.left - rect.width / 2;

      const y = e.clientY - rect.top - rect.height / 2;

     

      // Control sensitivity here (0.0001 is good for control)

      rotationSpeed.current = { x: y * 0.0001, y: -x * 0.0001 };

  };



  const handleMouseLeave = () => {

      // Smoothly drift back to slow idle spin

      rotationSpeed.current = { x: 0.0002, y: 0.0002 };

  };



  // Main Animation Loop

  useEffect(() => {

    let frameId;

    // Linear interpolation for smoothness

    const lerp = (start, end, factor) => start + (end - start) * factor;



    const loop = () => {

      // 1. Smoothly update speed

      currentSpeed.current.x = lerp(currentSpeed.current.x, rotationSpeed.current.x, 0.05);

      currentSpeed.current.y = lerp(currentSpeed.current.y, rotationSpeed.current.y, 0.05);



      // 2. Update rotation angles

      currentRot.current.x += currentSpeed.current.x;

      currentRot.current.y += currentSpeed.current.y;



      const cosX = Math.cos(currentRot.current.x);

      const sinX = Math.sin(currentRot.current.x);

      const cosY = Math.cos(currentRot.current.y);

      const sinY = Math.sin(currentRot.current.y);



      // 3. Update DOM elements DIRECTLY (Bypassing React Render Cycle)

      iconsWithPos.forEach((icon, i) => {

          const el = iconRefs.current[i];

          if (!el) return;



          // 3D Matrix Rotation Math

          let y = icon.y * cosX - icon.z * sinX;

          let z = icon.y * sinX + icon.z * cosX;

          let x = icon.x * cosY - z * sinY;

          z = icon.x * sinY + z * cosY;



          // Apply transformations

          const scale = (z + radius * 2) / (radius * 3);

          const opacity = Math.max(0.2, (z + radius) / (radius * 2));

         

          el.style.transform = `translate3d(${x}px, ${y}px, ${z}px) scale(${scale})`;

          el.style.opacity = opacity;

          el.style.zIndex = Math.floor(z);

      });



      frameId = requestAnimationFrame(loop);

    };



    loop();

    return () => cancelAnimationFrame(frameId);

  }, [iconsWithPos, radius]);



  return (

    <div

        ref={containerRef}

        onMouseMove={handleMouseMove}

        onMouseLeave={handleMouseLeave}

        className="relative w-[450px] h-[450px] flex items-center justify-center perspective-1000 cursor-grab active:cursor-grabbing"

    >

      {/* Glow */}

      <div className="absolute w-[150px] h-[150px] bg-purple-600/20 blur-[80px] rounded-full pointer-events-none" />



      {/* Container */}

      <div className="relative w-full h-full transform-style-3d pointer-events-none">

        {iconsWithPos.map((icon, i) => (

             <div

               key={i}

               ref={(el) => (iconRefs.current[i] = el)} // Assign ref to element

               className="absolute top-1/2 left-1/2 flex items-center justify-center gap-2 px-3 py-2 rounded-xl border border-white/10 backdrop-blur-sm shadow-sm transition-colors duration-200"

               style={{

                 // Initial styles (updated via JS later)

                 background: 'rgba(15, 23, 42, 0.4)',

                 boxShadow: `0 0 15px ${icon.color}30`,

                 willChange: 'transform, opacity' // Hardware acceleration hint

               }}

             >

               <span className="text-xl">{icon.icon}</span>

               <span className="text-xs font-bold text-gray-300 whitespace-nowrap">{icon.name}</span>

             </div>

        ))}

      </div>

    </div>

  );

};



export default HeroSection; 

