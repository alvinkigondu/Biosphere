import { useRef, useMemo } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { OrbitControls, Sphere, Stars } from '@react-three/drei';
import * as THREE from 'three';

// Kenya marker coordinates
const KENYA_COORDS = { lat: 1.2921, lng: 36.8219 };

// Project locations
const PROJECT_LOCATIONS = [
    { name: 'Kasigau', lat: -3.5, lng: 38.5 },
    { name: 'Chyulu', lat: -2.7, lng: 37.9 },
    { name: 'Dakatcha', lat: -3.2, lng: 39.8 },
    { name: 'NRT', lat: 1.5, lng: 37.5 },
    { name: 'Suni', lat: 0.0, lng: 37.9 },
];

// Convert lat/lng to 3D coordinates
const latLngToVector3 = (lat: number, lng: number, radius: number): THREE.Vector3 => {
    const phi = (90 - lat) * (Math.PI / 180);
    const theta = (lng + 180) * (Math.PI / 180);
    const x = -(radius * Math.sin(phi) * Math.cos(theta));
    const z = radius * Math.sin(phi) * Math.sin(theta);
    const y = radius * Math.cos(phi);
    return new THREE.Vector3(x, y, z);
};

// Animated globe
const Globe = () => {
    const globeRef = useRef<THREE.Mesh>(null);
    const atmosphereRef = useRef<THREE.Mesh>(null);

    useFrame((state) => {
        if (globeRef.current) {
            globeRef.current.rotation.y += 0.001;
        }
        if (atmosphereRef.current) {
            atmosphereRef.current.rotation.y += 0.001;
        }
    });

    const globeTexture = useMemo(() => {
        // Create a procedural earth texture
        const canvas = document.createElement('canvas');
        canvas.width = 512;
        canvas.height = 256;
        const ctx = canvas.getContext('2d')!;

        // Base ocean color
        ctx.fillStyle = '#0a2540';
        ctx.fillRect(0, 0, 512, 256);

        // Draw some land masses (simplified)
        ctx.fillStyle = '#0d4a3b';

        // Africa
        ctx.beginPath();
        ctx.ellipse(280, 128, 40, 60, 0, 0, Math.PI * 2);
        ctx.fill();

        // Add some texture
        for (let i = 0; i < 50; i++) {
            ctx.fillStyle = `rgba(16, 185, 129, ${Math.random() * 0.3})`;
            ctx.beginPath();
            ctx.arc(
                260 + Math.random() * 60,
                100 + Math.random() * 80,
                Math.random() * 10 + 5,
                0,
                Math.PI * 2
            );
            ctx.fill();
        }

        const texture = new THREE.CanvasTexture(canvas);
        return texture;
    }, []);

    return (
        <group>
            {/* Main Globe */}
            <Sphere ref={globeRef} args={[2, 64, 64]}>
                <meshStandardMaterial
                    map={globeTexture}
                    metalness={0.1}
                    roughness={0.8}
                />
            </Sphere>

            {/* Atmosphere glow */}
            <Sphere ref={atmosphereRef} args={[2.05, 64, 64]}>
                <meshBasicMaterial
                    color="#10B981"
                    transparent
                    opacity={0.1}
                    side={THREE.BackSide}
                />
            </Sphere>

            {/* Project markers */}
            {PROJECT_LOCATIONS.map((project, index) => {
                const position = latLngToVector3(project.lat, project.lng, 2.05);
                return (
                    <group key={project.name} position={position}>
                        <mesh>
                            <sphereGeometry args={[0.04, 16, 16]} />
                            <meshBasicMaterial color="#10B981" />
                        </mesh>
                        <ProjectPulse delay={index * 0.3} />
                    </group>
                );
            })}

            {/* Kenya center glow */}
            <pointLight
                position={latLngToVector3(KENYA_COORDS.lat, KENYA_COORDS.lng, 2.5)}
                color="#10B981"
                intensity={2}
                distance={3}
            />
        </group>
    );
};

// Pulsing effect for project markers
const ProjectPulse = ({ delay }: { delay: number }) => {
    const ringRef = useRef<THREE.Mesh>(null);

    useFrame((state) => {
        if (ringRef.current) {
            const scale = 1 + Math.sin(state.clock.elapsedTime * 2 + delay) * 0.3;
            ringRef.current.scale.set(scale, scale, scale);
            (ringRef.current.material as THREE.MeshBasicMaterial).opacity =
                0.5 - Math.sin(state.clock.elapsedTime * 2 + delay) * 0.3;
        }
    });

    return (
        <mesh ref={ringRef}>
            <ringGeometry args={[0.05, 0.08, 32]} />
            <meshBasicMaterial color="#10B981" transparent opacity={0.5} side={THREE.DoubleSide} />
        </mesh>
    );
};

// Camera controls
const CameraController = () => {
    const { camera } = useThree();

    useFrame((state) => {
        // Gentle floating motion
        camera.position.y = 0.5 + Math.sin(state.clock.elapsedTime * 0.3) * 0.1;
    });

    return (
        <OrbitControls
            enableZoom={false}
            enablePan={false}
            autoRotate
            autoRotateSpeed={0.5}
            minPolarAngle={Math.PI / 3}
            maxPolarAngle={Math.PI / 1.5}
        />
    );
};

const Globe3D = () => {
    return (
        <div className="globe-container">
            <Canvas
                camera={{ position: [0, 0, 5], fov: 45 }}
                style={{ background: 'transparent' }}
            >
                <ambientLight intensity={0.3} />
                <directionalLight position={[5, 3, 5]} intensity={1} />
                <directionalLight position={[-5, -3, -5]} intensity={0.3} color="#10B981" />

                <Stars
                    radius={100}
                    depth={50}
                    count={2000}
                    factor={4}
                    saturation={0}
                    fade
                    speed={0.5}
                />

                <Globe />
                <CameraController />
            </Canvas>
        </div>
    );
};

export default Globe3D;
