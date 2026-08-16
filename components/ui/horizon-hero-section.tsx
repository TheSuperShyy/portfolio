import React, { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { EffectComposer } from "three/examples/jsm/postprocessing/EffectComposer.js";
import { RenderPass } from "three/examples/jsm/postprocessing/RenderPass.js";
import { UnrealBloomPass } from "three/examples/jsm/postprocessing/UnrealBloomPass.js";
import { navName } from "@/lib/site";
import "./horizon-hero-section.css";

gsap.registerPlugin(ScrollTrigger);

export const Component = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLDivElement>(null);
  const scrollProgressRef = useRef<HTMLDivElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);

  const smoothCameraPos = useRef({ x: 0, y: 30, z: 100 });
  const hudVisibleRef = useRef(true);

  const [scrollProgress, setScrollProgress] = useState(0);
  const [currentSection, setCurrentSection] = useState(0);
  const [isReady, setIsReady] = useState(false);
  const totalSections = 2;

  // Mutable Three.js handles — typed loosely on purpose (imperative WebGL graph).
  const threeRefs = useRef<any>({
    scene: null,
    camera: null,
    renderer: null,
    composer: null,
    stars: [],
    nebula: null,
    mountains: [],
    animationId: null,
    /** Set by the IntersectionObserver / visibilitychange handlers below. */
    isPaused: false,
  });

  // ---- Hero + cosmos copy ----
  // screens[0] = the hero landing (1 screen). screens[1..] = the scroll-animation
  // section that comes AFTER the hero (the camera fly-through).
  const heroTitle = navName.toUpperCase();
  const screens = [
    {
      eyebrow: "",
      title: heroTitle,
      line1: "Full-Stack Developer",
      line2: "& No-Code Automation Builder",
    },
    {
      eyebrow: "01 — What I build",
      title: "CRAFT",
      line1: "Conversion-focused websites,",
      line2: "engineered to rank & convert",
    },
    {
      eyebrow: "02 — How they run",
      title: "SYSTEMS",
      line1: "No-code automation that turns",
      line2: "visitors into booked clients",
    },
  ];

  // Initialize Three.js
  useEffect(() => {
    const initThree = () => {
      const { current: refs } = threeRefs;

      // Scene setup
      refs.scene = new THREE.Scene();
      refs.scene.fog = new THREE.FogExp2(0x000000, 0.00025);

      // Camera
      refs.camera = new THREE.PerspectiveCamera(
        75,
        window.innerWidth / window.innerHeight,
        0.1,
        2000
      );
      refs.camera.position.z = 100;
      refs.camera.position.y = 20;

      // Renderer. Antialiasing is dropped on small screens — the bloom pass
      // already softens edges, and MSAA is one of the more expensive things
      // a phone GPU can be asked for.
      const isSmallScreen = window.innerWidth < 768;
      refs.renderer = new THREE.WebGLRenderer({
        canvas: canvasRef.current!,
        antialias: !isSmallScreen,
        alpha: true,
        powerPreference: "high-performance",
      });
      refs.renderer.setSize(window.innerWidth, window.innerHeight);
      // Cost scales with the square of this, so a 3x phone rendering at 3x is
      // 4x the fragments of one capped at 1.5 — for no visible gain at that size.
      refs.renderer.setPixelRatio(
        Math.min(window.devicePixelRatio, isSmallScreen ? 1.5 : 2)
      );
      refs.renderer.toneMapping = THREE.ACESFilmicToneMapping;
      refs.renderer.toneMappingExposure = 0.5;

      // Post-processing
      refs.composer = new EffectComposer(refs.renderer);
      const renderPass = new RenderPass(refs.scene, refs.camera);
      refs.composer.addPass(renderPass);

      const bloomPass = new UnrealBloomPass(
        new THREE.Vector2(window.innerWidth, window.innerHeight),
        0.8,
        0.4,
        0.85
      );
      refs.composer.addPass(bloomPass);

      // Create scene elements
      createStarField();
      createNebula();
      createMountains();
      createAtmosphere();
      getLocation();

      // Start animation
      animate();

      // Mark as ready after Three.js is initialized
      setIsReady(true);
    };

    const createStarField = () => {
      const { current: refs } = threeRefs;
      // 3 layers × this many points. 15k points is fine on a desktop GPU but is
      // the single biggest per-frame cost on a phone, so halve it there.
      const starCount = window.innerWidth < 768 ? 2200 : 5000;

      for (let i = 0; i < 3; i++) {
        const geometry = new THREE.BufferGeometry();
        const positions = new Float32Array(starCount * 3);
        const colors = new Float32Array(starCount * 3);
        const sizes = new Float32Array(starCount);

        for (let j = 0; j < starCount; j++) {
          const radius = 200 + Math.random() * 800;
          const theta = Math.random() * Math.PI * 2;
          const phi = Math.acos(Math.random() * 2 - 1);

          positions[j * 3] = radius * Math.sin(phi) * Math.cos(theta);
          positions[j * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
          positions[j * 3 + 2] = radius * Math.cos(phi);

          // Color variation
          const color = new THREE.Color();
          const colorChoice = Math.random();
          if (colorChoice < 0.7) {
            color.setHSL(0, 0, 0.8 + Math.random() * 0.2);
          } else if (colorChoice < 0.9) {
            color.setHSL(0.08, 0.5, 0.8);
          } else {
            color.setHSL(0.6, 0.5, 0.8);
          }

          colors[j * 3] = color.r;
          colors[j * 3 + 1] = color.g;
          colors[j * 3 + 2] = color.b;

          sizes[j] = Math.random() * 2 + 0.5;
        }

        geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
        geometry.setAttribute("color", new THREE.BufferAttribute(colors, 3));
        geometry.setAttribute("size", new THREE.BufferAttribute(sizes, 1));

        const material = new THREE.ShaderMaterial({
          uniforms: {
            time: { value: 0 },
            depth: { value: i },
          },
          vertexShader: `
            attribute float size;
            attribute vec3 color;
            varying vec3 vColor;
            uniform float time;
            uniform float depth;

            void main() {
              vColor = color;
              vec3 pos = position;

              // Slow rotation based on depth
              float angle = time * 0.05 * (1.0 - depth * 0.3);
              mat2 rot = mat2(cos(angle), -sin(angle), sin(angle), cos(angle));
              pos.xy = rot * pos.xy;

              vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
              gl_PointSize = size * (300.0 / -mvPosition.z);
              gl_Position = projectionMatrix * mvPosition;
            }
          `,
          fragmentShader: `
            varying vec3 vColor;

            void main() {
              float dist = length(gl_PointCoord - vec2(0.5));
              if (dist > 0.5) discard;

              float opacity = 1.0 - smoothstep(0.0, 0.5, dist);
              gl_FragColor = vec4(vColor, opacity);
            }
          `,
          transparent: true,
          blending: THREE.AdditiveBlending,
          depthWrite: false,
        });

        const stars = new THREE.Points(geometry, material);
        refs.scene.add(stars);
        refs.stars.push(stars);
      }
    };

    const createNebula = () => {
      const { current: refs } = threeRefs;

      const geometry = new THREE.PlaneGeometry(8000, 4000, 100, 100);
      const material = new THREE.ShaderMaterial({
        uniforms: {
          time: { value: 0 },
          color1: { value: new THREE.Color(0x0033ff) },
          color2: { value: new THREE.Color(0xff0066) },
          opacity: { value: 0.3 },
        },
        vertexShader: `
          varying vec2 vUv;
          varying float vElevation;
          uniform float time;

          void main() {
            vUv = uv;
            vec3 pos = position;

            float elevation = sin(pos.x * 0.01 + time) * cos(pos.y * 0.01 + time) * 20.0;
            pos.z += elevation;
            vElevation = elevation;

            gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
          }
        `,
        fragmentShader: `
          uniform vec3 color1;
          uniform vec3 color2;
          uniform float opacity;
          uniform float time;
          varying vec2 vUv;
          varying float vElevation;

          void main() {
            float mixFactor = sin(vUv.x * 10.0 + time) * cos(vUv.y * 10.0 + time);
            vec3 color = mix(color1, color2, mixFactor * 0.5 + 0.5);

            float alpha = opacity * (1.0 - length(vUv - 0.5) * 2.0);
            alpha *= 1.0 + vElevation * 0.01;

            gl_FragColor = vec4(color, alpha);
          }
        `,
        transparent: true,
        blending: THREE.AdditiveBlending,
        side: THREE.DoubleSide,
        depthWrite: false,
      });

      const nebula = new THREE.Mesh(geometry, material);
      nebula.position.z = -1050;
      nebula.rotation.x = 0;
      refs.scene.add(nebula);
      refs.nebula = nebula;
    };

    const createMountains = () => {
      const { current: refs } = threeRefs;

      const layers = [
        { distance: -50, height: 60, color: 0x1a1a2e, opacity: 1 },
        { distance: -100, height: 80, color: 0x16213e, opacity: 0.8 },
        { distance: -150, height: 100, color: 0x0f3460, opacity: 0.6 },
        { distance: -200, height: 120, color: 0x0a4668, opacity: 0.4 },
      ];

      layers.forEach((layer, index) => {
        const points = [];
        const segments = 50;

        for (let i = 0; i <= segments; i++) {
          const x = (i / segments - 0.5) * 1000;
          const y =
            Math.sin(i * 0.1) * layer.height +
            Math.sin(i * 0.05) * layer.height * 0.5 +
            Math.random() * layer.height * 0.2 -
            100;
          points.push(new THREE.Vector2(x, y));
        }

        points.push(new THREE.Vector2(5000, -300));
        points.push(new THREE.Vector2(-5000, -300));

        const shape = new THREE.Shape(points);
        const geometry = new THREE.ShapeGeometry(shape);
        const material = new THREE.MeshBasicMaterial({
          color: layer.color,
          transparent: true,
          opacity: layer.opacity,
          side: THREE.DoubleSide,
        });

        const mountain = new THREE.Mesh(geometry, material);
        mountain.position.z = layer.distance;
        mountain.position.y = layer.distance;
        mountain.userData = { baseZ: layer.distance, index };
        refs.scene.add(mountain);
        refs.mountains.push(mountain);
      });
    };

    const createAtmosphere = () => {
      const { current: refs } = threeRefs;

      const geometry = new THREE.SphereGeometry(600, 32, 32);
      const material = new THREE.ShaderMaterial({
        uniforms: {
          time: { value: 0 },
        },
        vertexShader: `
          varying vec3 vNormal;
          varying vec3 vPosition;

          void main() {
            vNormal = normalize(normalMatrix * normal);
            vPosition = position;
            gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
          }
        `,
        fragmentShader: `
          varying vec3 vNormal;
          varying vec3 vPosition;
          uniform float time;

          void main() {
            float intensity = pow(0.7 - dot(vNormal, vec3(0.0, 0.0, 1.0)), 2.0);
            vec3 atmosphere = vec3(0.3, 0.6, 1.0) * intensity;

            float pulse = sin(time * 2.0) * 0.1 + 0.9;
            atmosphere *= pulse;

            gl_FragColor = vec4(atmosphere, intensity * 0.25);
          }
        `,
        side: THREE.BackSide,
        blending: THREE.AdditiveBlending,
        transparent: true,
      });

      const atmosphere = new THREE.Mesh(geometry, material);
      refs.scene.add(atmosphere);
    };

    const animate = () => {
      const { current: refs } = threeRefs;
      refs.animationId = requestAnimationFrame(animate);

      // The canvas is position:fixed behind an opaque .site-main, so once the
      // page is scrolled past the hero it is rendering 15k points, a nebula and
      // a bloom pass every frame that nobody can see. Skipping the body of the
      // loop is what keeps scrolling the rest of the page smooth.
      if (refs.isPaused) return;

      const time = Date.now() * 0.001;

      // Update stars
      refs.stars.forEach((starField: any) => {
        if (starField.material.uniforms) {
          starField.material.uniforms.time.value = time;
        }
      });

      // Update nebula
      if (refs.nebula && refs.nebula.material.uniforms) {
        refs.nebula.material.uniforms.time.value = time * 0.5;
      }

      // Smooth camera movement with easing
      if (refs.camera && refs.targetCameraX !== undefined) {
        const smoothingFactor = 0.05; // Lower = smoother but slower

        smoothCameraPos.current.x +=
          (refs.targetCameraX - smoothCameraPos.current.x) * smoothingFactor;
        smoothCameraPos.current.y +=
          (refs.targetCameraY - smoothCameraPos.current.y) * smoothingFactor;
        smoothCameraPos.current.z +=
          (refs.targetCameraZ - smoothCameraPos.current.z) * smoothingFactor;

        // Add subtle floating motion
        const floatX = Math.sin(time * 0.1) * 2;
        const floatY = Math.cos(time * 0.15) * 1;

        // Apply final position
        refs.camera.position.x = smoothCameraPos.current.x + floatX;
        refs.camera.position.y = smoothCameraPos.current.y + floatY;
        refs.camera.position.z = smoothCameraPos.current.z;
        refs.camera.lookAt(0, 10, -600);
      }

      // Parallax mountains with subtle animation
      refs.mountains.forEach((mountain: any, i: number) => {
        const parallaxFactor = 1 + i * 0.5;
        mountain.position.x = Math.sin(time * 0.1) * 2 * parallaxFactor;
        mountain.position.y = 50 + Math.cos(time * 0.15) * 1 * parallaxFactor;
      });

      if (refs.composer) {
        refs.composer.render();
      }
    };

    const getLocation = () => {
      const { current: refs } = threeRefs;
      const locations: number[] = [];
      refs.mountains.forEach((mountain: any, i: number) => {
        locations[i] = mountain.position.z;
      });
      refs.locations = locations;
    };

    initThree();

    // Handle resize
    const handleResize = () => {
      const { current: refs } = threeRefs;
      if (refs.camera && refs.renderer && refs.composer) {
        refs.camera.aspect = window.innerWidth / window.innerHeight;
        refs.camera.updateProjectionMatrix();
        refs.renderer.setSize(window.innerWidth, window.innerHeight);
        refs.composer.setSize(window.innerWidth, window.innerHeight);
      }
    };

    window.addEventListener("resize", handleResize);

    // Pause the render loop whenever the cosmos is not actually on screen —
    // either scrolled past, or the tab is in the background. Tracked as two
    // independent conditions so that un-hiding the tab does not resume a hero
    // that is still scrolled out of view, and vice versa.
    let onScreen = true;
    let tabVisible = !document.hidden;
    const syncPaused = () => {
      threeRefs.current.isPaused = !(onScreen && tabVisible);
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        onScreen = entry.isIntersecting;
        syncPaused();
      },
      // Resume slightly before it scrolls back into view, so the first visible
      // frame is current rather than stale.
      { rootMargin: "300px 0px" }
    );
    if (containerRef.current) observer.observe(containerRef.current);

    const handleVisibility = () => {
      tabVisible = !document.hidden;
      syncPaused();
    };
    document.addEventListener("visibilitychange", handleVisibility);

    // Cleanup
    return () => {
      const { current: refs } = threeRefs;

      if (refs.animationId) {
        cancelAnimationFrame(refs.animationId);
      }

      observer.disconnect();
      document.removeEventListener("visibilitychange", handleVisibility);
      window.removeEventListener("resize", handleResize);

      // Dispose Three.js resources
      refs.stars.forEach((starField: any) => {
        starField.geometry.dispose();
        starField.material.dispose();
      });

      refs.mountains.forEach((mountain: any) => {
        mountain.geometry.dispose();
        mountain.material.dispose();
      });

      if (refs.nebula) {
        refs.nebula.geometry.dispose();
        refs.nebula.material.dispose();
      }

      if (refs.renderer) {
        refs.renderer.dispose();
      }
    };
  }, []);

  // GSAP Animations - Run after component is ready
  useEffect(() => {
    if (!isReady) return;

    // Set initial states to prevent flash
    const fadeTargets = [
      menuRef.current,
      titleRef.current,
      subtitleRef.current,
      scrollProgressRef.current,
    ].filter(Boolean) as HTMLElement[];
    gsap.set(fadeTargets, { visibility: "visible" });

    const tl = gsap.timeline();

    // Animate menu
    if (menuRef.current) {
      tl.from(menuRef.current, {
        x: -100,
        opacity: 0,
        duration: 1,
        ease: "power3.out",
      });
    }

    // Animate title with split text
    if (titleRef.current) {
      const titleChars = titleRef.current.querySelectorAll(".title-char");
      tl.from(
        titleChars,
        {
          y: 200,
          opacity: 0,
          duration: 1.5,
          stagger: 0.05,
          ease: "power4.out",
        },
        "-=0.5"
      );
    }

    // Animate subtitle lines
    if (subtitleRef.current) {
      const subtitleLines = subtitleRef.current.querySelectorAll(".subtitle-line");
      tl.from(
        subtitleLines,
        {
          y: 50,
          opacity: 0,
          duration: 1,
          stagger: 0.2,
          ease: "power3.out",
        },
        "-=0.8"
      );
    }

    // Animate scroll indicator
    if (scrollProgressRef.current) {
      tl.from(
        scrollProgressRef.current,
        {
          opacity: 0,
          y: 50,
          duration: 1,
          ease: "power2.out",
        },
        "-=0.5"
      );
    }

    return () => {
      tl.kill();
    };
  }, [isReady]);

  // Dynamic scroll-reveal + parallax for the cosmos section text (ScrollTrigger).
  useEffect(() => {
    if (!isReady) return;
    const root = containerRef.current;
    if (!root) return;

    const ctx = gsap.context(() => {
      // Hero landing: drift up + fade as you scroll past it.
      const hero = root.querySelector(".hero-content");
      if (hero) {
        gsap.to(hero, {
          yPercent: -10,
          autoAlpha: 0.1,
          ease: "none",
          scrollTrigger: {
            trigger: hero,
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        });
      }

      // Cosmos screens: reveal eyebrow / title chars / subtitle as each scrolls
      // in (scrubbed so it tracks the scroll), plus a gentle parallax drift.
      const sections = root.querySelectorAll<HTMLElement>(
        ".cosmos-scroll .content-section"
      );
      sections.forEach((section) => {
        const eyebrow = section.querySelector(".content-eyebrow");
        const chars = section.querySelectorAll(".title-char");
        const lines = section.querySelectorAll(".subtitle-line");

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: section,
            start: "top 85%",
            end: "center 55%",
            scrub: 0.6,
          },
        });
        if (eyebrow) tl.from(eyebrow, { autoAlpha: 0, y: 40 }, 0);
        tl.from(
          chars,
          { yPercent: 110, autoAlpha: 0, stagger: 0.02, ease: "power3.out" },
          0
        ).from(lines, { autoAlpha: 0, y: 30, stagger: 0.08 }, 0.15);

        const title = section.querySelector(".hero-title");
        if (title) {
          gsap.to(title, {
            yPercent: -14,
            ease: "none",
            scrollTrigger: {
              trigger: section,
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          });
        }
      });

      ScrollTrigger.refresh();
    }, containerRef);

    return () => ctx.revert();
  }, [isReady]);

  // Scroll handling
  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      const windowHeight = window.innerHeight;
      // Tie the camera fly-through to a fixed range (hero + the cosmos scroll
      // section = totalSections + 1 screens) so it completes within this
      // experience instead of being stretched across the whole document.
      const maxScroll = windowHeight * totalSections;
      const progress = maxScroll > 0 ? Math.min(scrollY / maxScroll, 1) : 0;

      setScrollProgress(progress);
      const newSection = Math.min(Math.floor(progress * totalSections), totalSections);
      setCurrentSection(newSection);

      // Fade the HUD (progress bar + side label) out once the cosmic
      // experience is over and the page content takes over.
      const wantHud = progress < 0.985;
      if (wantHud !== hudVisibleRef.current) {
        hudVisibleRef.current = wantHud;
        const hud = [scrollProgressRef.current, menuRef.current].filter(
          Boolean
        ) as HTMLElement[];
        gsap.to(hud, { autoAlpha: wantHud ? 1 : 0, duration: 0.4, overwrite: true });
      }

      const { current: refs } = threeRefs;
      if (!refs.mountains.length || !refs.nebula) return;

      // Calculate smooth progress through all sections
      const totalProgress = progress * totalSections;
      const sectionProgress = totalProgress % 1;

      // Define camera positions for each section
      const cameraPositions = [
        { x: 0, y: 30, z: 300 }, // Section 0 - intro
        { x: 0, y: 40, z: -50 }, // Section 1 - craft
        { x: 0, y: 50, z: -700 }, // Section 2 - systems
      ];

      // Get current and next positions
      const currentPos = cameraPositions[newSection] || cameraPositions[0];
      const nextPos = cameraPositions[newSection + 1] || currentPos;

      // Set target positions (actual smoothing happens in animate loop)
      refs.targetCameraX = currentPos.x + (nextPos.x - currentPos.x) * sectionProgress;
      refs.targetCameraY = currentPos.y + (nextPos.y - currentPos.y) * sectionProgress;
      refs.targetCameraZ = currentPos.z + (nextPos.z - currentPos.z) * sectionProgress;

      // Smooth parallax for mountains
      refs.mountains.forEach((mountain: any, i: number) => {
        const speed = 1 + i * 0.9;
        const targetZ = mountain.userData.baseZ + scrollY * speed * 0.5;
        refs.nebula.position.z = targetZ + progress * speed * 0.01 - 100;

        mountain.userData.targetZ = targetZ;
        if (progress > 0.7) {
          mountain.position.z = 600000;
        }
        if (progress < 0.7) {
          mountain.position.z = refs.locations[i];
        }
      });
      refs.nebula.position.z = refs.mountains[3].position.z;
    };

    // Passive so the listener can never block scrolling, and coalesced to one
    // run per frame — scroll events can fire far more often than that, and the
    // handler walks the mountain layers and writes camera targets each time.
    let queued = false;
    const onScroll = () => {
      if (queued) return;
      queued = true;
      requestAnimationFrame(() => {
        queued = false;
        handleScroll();
      });
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    handleScroll(); // Set initial position

    return () => window.removeEventListener("scroll", onScroll);
  }, [totalSections]);

  const splitTitle = (text: string) =>
    text.split(" ").map((word, wi) => (
      <span className="title-word" key={`w-${wi}`}>
        {word.split("").map((char, ci) => (
          <span className="title-char" key={`c-${wi}-${ci}`}>
            {char}
          </span>
        ))}
      </span>
    ));

  return (
    <div ref={containerRef} className="hero-container cosmos-style">
      <canvas ref={canvasRef} className="hero-canvas" />

      {/* Decorative side label (the kinetic nav is the real menu) */}
      <div ref={menuRef} className="side-menu" style={{ visibility: "hidden" }}>
        <div className="menu-icon" aria-hidden>
          <span></span>
          <span></span>
          <span></span>
        </div>
        <div className="vertical-text">{heroTitle}</div>
      </div>

      {/* HERO — a single landing screen */}
      <section className="hero-content cosmos-content">
        <h1 ref={titleRef} className="hero-title">
          {splitTitle(screens[0].title)}
        </h1>

        <div ref={subtitleRef} className="hero-subtitle cosmos-subtitle">
          <p className="subtitle-line">{screens[0].line1}</p>
          <p className="subtitle-line">{screens[0].line2}</p>
        </div>

        <div className="hero-scroll-cue" aria-hidden="true">
          <span>Scroll to explore</span>
          <span className="hero-scroll-cue-line" />
        </div>
      </section>

      {/* Scroll progress indicator (HUD) */}
      <div ref={scrollProgressRef} className="scroll-progress" style={{ visibility: "hidden" }}>
        <div className="scroll-text">SCROLL</div>
        <div className="progress-track">
          <div className="progress-fill" style={{ width: `${scrollProgress * 100}%` }} />
        </div>
        <div className="section-counter">
          {String(currentSection).padStart(2, "0")} / {String(totalSections).padStart(2, "0")}
        </div>
      </div>

      {/* COSMOS SCROLL — the section AFTER the hero (camera fly-through) */}
      <div className="cosmos-scroll scroll-sections">
        {screens.slice(1).map((screen, i) => (
          <section key={i} className="content-section">
            {screen.eyebrow ? (
              <span className="content-eyebrow">{screen.eyebrow}</span>
            ) : null}
            <h1 className="hero-title">{splitTitle(screen.title)}</h1>
            <div className="hero-subtitle cosmos-subtitle">
              <p className="subtitle-line">{screen.line1}</p>
              <p className="subtitle-line">{screen.line2}</p>
            </div>
          </section>
        ))}
      </div>
    </div>
  );
};
