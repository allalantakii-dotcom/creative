'use client';

import { useEffect, useRef } from 'react';
import * as THREE from 'three';

export default function AdvancedWebGL() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    // Scene setup
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      75,
      window.innerWidth / window.innerHeight,
      0.1,
      1000
    );
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });

    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setClearColor(0x000000, 1);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    containerRef.current.appendChild(renderer.domElement);

    camera.position.z = 5;

    // Create multiple layers of geometry
    const geometries = [];
    
    // Layer 1: Icosahedron
    const geo1 = new THREE.IcosahedronGeometry(2, 6);
    const mat1 = new THREE.MeshPhongMaterial({
      color: 0x1e293b,
      wireframe: true,
      emissive: 0x334155,
      transparent: true,
      opacity: 0.3
    });
    const mesh1 = new THREE.Mesh(geo1, mat1);
    scene.add(mesh1);
    geometries.push({ mesh: mesh1, rotX: 0.0005, rotY: 0.0003, rotZ: 0.0001 });

    // Layer 2: Dodecahedron
    const geo2 = new THREE.DodecahedronGeometry(1.5, 0);
    const mat2 = new THREE.MeshPhongMaterial({
      color: 0x0f172a,
      wireframe: true,
      emissive: 0x475569,
      transparent: true,
      opacity: 0.2
    });
    const mesh2 = new THREE.Mesh(geo2, mat2);
    scene.add(mesh2);
    geometries.push({ mesh: mesh2, rotX: -0.0003, rotY: 0.0005, rotZ: -0.0002 });

    // Layer 3: Octahedron
    const geo3 = new THREE.OctahedronGeometry(1, 3);
    const mat3 = new THREE.MeshPhongMaterial({
      color: 0x1e293b,
      wireframe: true,
      emissive: 0x64748b,
      transparent: true,
      opacity: 0.15
    });
    const mesh3 = new THREE.Mesh(geo3, mat3);
    scene.add(mesh3);
    geometries.push({ mesh: mesh3, rotX: 0.0002, rotY: -0.0004, rotZ: 0.0005 });

    // Particle system
    const particlesGeometry = new THREE.BufferGeometry();
    const particlesCount = 1000;
    const posArray = new Float32Array(particlesCount * 3);

    for (let i = 0; i < particlesCount * 3; i += 3) {
      posArray[i] = (Math.random() - 0.5) * 50;
      posArray[i + 1] = (Math.random() - 0.5) * 50;
      posArray[i + 2] = (Math.random() - 0.5) * 50;
    }

    particlesGeometry.setAttribute('position', new THREE.BufferAttribute(posArray, 3));

    const particlesMaterial = new THREE.PointsMaterial({
      size: 0.08,
      color: '#334155',
      sizeAttenuation: true,
      transparent: true,
      opacity: 0.4
    });

    const particles = new THREE.Points(particlesGeometry, particlesMaterial);
    scene.add(particles);

    // Lighting setup
    const light1 = new THREE.DirectionalLight(0xffffff, 0.4);
    light1.position.set(10, 10, 10);
    scene.add(light1);

    const light2 = new THREE.DirectionalLight(0x64748b, 0.3);
    light2.position.set(-10, -10, 10);
    scene.add(light2);

    const ambientLight = new THREE.AmbientLight(0x1e293b, 0.5);
    scene.add(ambientLight);

    // Animation loop
    let animationId: number;
    const animate = () => {
      animationId = requestAnimationFrame(animate);

      geometries.forEach(({ mesh, rotX, rotY, rotZ }) => {
        mesh.rotation.x += rotX;
        mesh.rotation.y += rotY;
        mesh.rotation.z += rotZ;
      });

      particles.rotation.x += 0.00005;
      particles.rotation.y += 0.00008;

      renderer.render(scene, camera);
    };

    animate();

    // Handle resize
    const handleResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };

    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationId);
      containerRef.current?.removeChild(renderer.domElement);
    };
  }, []);

  return (
    <div
      ref={containerRef}
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        zIndex: 1
      }}
    />
  );
}
