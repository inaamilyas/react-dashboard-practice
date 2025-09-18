import React, { useState, useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Line, Sphere, Text, Html } from '@react-three/drei';
import * as THREE from 'three';

// --- Helper Components & Icons ---
// In a real app, these would be in separate files.

const SearchIcon = ({ className }) => (
  <svg
    className={className}
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <circle cx="11" cy="11" r="8"></circle>
    <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
  </svg>
);

const UserIcon = ({ className }) => (
  <svg
    className={className}
    xmlns="http://www.w.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path
      d="M20 21v-2a4 4
 0 0 0-4-4H8a4 4 0 0 0-4 4v2"
    ></path>
    <circle cx="12" cy="7" r="4"></circle>
  </svg>
);

const BellIcon = ({ className }) => (
  <svg
    className={className}
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
    <path d="M13.73 21a2 2 0 0 1-3.46 0" />
  </svg>
);

const DownloadIcon = ({ className }) => (
  <svg
    className={className}
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
    <polyline points="7 10 12 15 17 10"></polyline>
    <line x1="12" y1="15" x2="12" y2="3"></line>
  </svg>
);

const BoxIcon = ({ className }) => (
  <svg
    className={className}
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"></path>
    <polyline points="3.27 6.96 12 12.01 20.73 6.96"></polyline>
    <line x1="12" y1="22.08" x2="12" y2="12"></line>
  </svg>
);

// --- Main Application Components ---

function Header() {
  const [activeTab, setActiveTab] = useState('Overview');
  const tabs = ['Statistics', 'Overview', 'Dashboard', 'Analytics'];

  return (
    <header className="flex items-center justify-between p-4 text-white/90 border-b border-gray-800">
      <div className="flex items-center gap-4">
        <div className="text-2xl font-bold text-white tracking-wider">
          <span className="bg-purple-600 rounded-md p-1 mr-1">Q</span>
          <span>ORION</span>
        </div>
      </div>
      <div className="flex-1 flex justify-center items-center gap-8">
        <div className="relative w-full max-w-xs">
          <SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-500" />
          <input
            type="text"
            placeholder="Search..."
            className="bg-[#0c0e18] border border-gray-700 rounded-lg pl-10 pr-4 py-2 w-full text-sm focus:outline-none focus:ring-2 focus:ring-purple-500"
          />
        </div>
        <nav className="flex items-center gap-2 bg-[#0c0e18] p-1 rounded-lg border border-gray-700">
          {tabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-4 py-1.5 text-sm rounded-md transition-colors duration-300 ${
                activeTab === tab
                  ? 'bg-purple-600 text-white shadow-lg'
                  : 'text-gray-400 hover:bg-gray-800'
              }`}
            >
              {tab}
            </button>
          ))}
        </nav>
      </div>
      <div className="flex items-center gap-4">
        <button className="p-2 rounded-full hover:bg-gray-800 transition-colors">
          <BellIcon className="h-5 w-5" />
        </button>
        <button className="p-2 rounded-full hover:bg-gray-800 transition-colors">
          <UserIcon className="h-5 w-5" />
        </button>
      </div>
    </header>
  );
}

function LeftSidebar() {
  const dataQuantity = [
    { name: 'Finance', value1: 324, value2: 1540 },
    { name: 'Travel', value1: 311, value2: 1320 },
    { name: 'Presentation', value1: 300, value2: 1201 },
    { name: 'Startup', value1: 288, value2: 989 },
    { name: 'Development', value1: 270, value2: 944 },
    { name: 'Design', value1: 273, value2: 897 },
    { name: 'Product', value1: 233, value2: 843 },
  ];

  const salesFiguresData = Array.from(
    { length: 50 },
    () => Math.random() * 100,
  );

  return (
    <aside className="p-6 flex flex-col gap-6">
      <div>
        <h2 className="text-xl font-semibold text-white">General statistics</h2>
        <div className="mt-4 p-5 bg-[#1a1c2a] rounded-xl border border-gray-800">
          <p className="text-sm text-gray-400">Total system load</p>
          <p className="text-xs text-gray-500">All figures are normal</p>
          <div className="flex justify-between items-center mt-3">
            <button className="bg-purple-600 text-white px-4 py-2 rounded-lg text-sm font-semibold hover:bg-purple-700 transition-colors">
              Details
            </button>
            <button className="bg-gray-700/50 text-gray-300 px-4 py-2 rounded-lg text-sm hover:bg-gray-700 transition-colors">
              Upload
            </button>
          </div>
        </div>
      </div>

      <div className="p-5 bg-[#1a1c2a] rounded-xl border border-gray-800">
        <p className="text-sm text-gray-400">All figures are normal</p>
        <p className="text-4xl font-bold text-white mt-1">$98,642</p>
      </div>

      <div className="p-5 bg-[#1a1c2a] rounded-xl border border-gray-800 flex-grow flex flex-col">
        <h3 className="text-md font-semibold text-white mb-3">
          Quantity of data
        </h3>
        <div className="space-y-2 text-sm">
          {dataQuantity.map((item) => (
            <div
              key={item.name}
              className="grid grid-cols-3 items-center gap-4"
            >
              <div className="flex items-center gap-2">
                <span className="h-2 w-2 bg-blue-500 rounded-full"></span>
                <span className="text-gray-400">{item.name}</span>
              </div>
              <span className="text-white font-medium text-right">
                {item.value1}
              </span>
              <span className="text-gray-500 text-right">{item.value2}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="p-5 bg-[#1a1c2a] rounded-xl border border-gray-800">
        <p className="text-sm text-gray-400">Sales Figures</p>
        <p className="text-2xl font-bold text-white mt-1">$10,430</p>
        <div className="h-16 mt-4 flex items-end gap-0.5">
          {salesFiguresData.map((height, index) => (
            <div
              key={index}
              className="w-full bg-blue-500/30 rounded-t-sm"
              style={{ height: `${height}%` }}
            ></div>
          ))}
        </div>
      </div>
    </aside>
  );
}

function RightSidebar() {
  const BarChart = () => (
    <div className="h-24 flex items-end gap-1 mt-2">
      {Array.from({ length: 10 }).map((_, i) => (
        <div
          key={i}
          className="w-full bg-blue-700 rounded-t-sm"
          style={{ height: `${Math.random() * 80 + 10}%` }}
        ></div>
      ))}
    </div>
  );

  const LineChart = () => (
    <svg
      className="w-full h-20"
      viewBox="0 0 100 40"
      preserveAspectRatio="none"
    >
      <path
        d="M 0 30 C 10 10, 20 10, 30 20 S 50 40, 60 25 S 80 0, 90 10 S 100 20, 100 20"
        stroke="#ff8c00"
        fill="none"
        strokeWidth="2"
      />
    </svg>
  );

  return (
    <aside className="p-6 flex flex-col gap-6">
      <div className="p-5 bg-[#1a1c2a] rounded-xl border border-gray-800">
        <div className="flex justify-between items-center">
          <div>
            <p className="text-sm text-gray-400">last month</p>
            <p className="text-xs text-gray-500">All figures are normal</p>
          </div>
          <div className="flex gap-2">
            <button className="bg-blue-600/30 text-blue-300 p-2 rounded-lg hover:bg-blue-600/50 transition-colors">
              <DownloadIcon className="h-5 w-5" />
            </button>
            <button className="bg-gray-700/50 text-gray-300 p-2 rounded-lg hover:bg-gray-700 transition-colors">
              <BoxIcon className="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>

      <div className="p-5 bg-[#1a1c2a] rounded-xl border border-gray-800">
        <p className="text-sm text-gray-400">Total earning</p>
        <p className="text-2xl font-bold text-white mt-1">
          $12,875{' '}
          <span className="text-green-500 text-sm font-medium">▲10%</span>
        </p>
        <p className="text-xs text-gray-500">Compared to $21,490 last year</p>
      </div>

      <div className="p-5 bg-[#1a1c2a] rounded-xl border border-gray-800">
        <p className="text-sm text-gray-400">Total earning</p>
        <p className="text-2xl font-bold text-white mt-1">
          $12,875{' '}
          <span className="text-green-500 text-sm font-medium">▲10%</span>
        </p>
        <p className="text-xs text-gray-500">Compared to $21,490 last year</p>
        <BarChart />
      </div>

      <div className="p-5 bg-[#1a1c2a] rounded-xl border border-gray-800">
        <p className="text-sm text-gray-400">Total earning</p>
        <p className="text-2xl font-bold text-white mt-1">
          $12,875{' '}
          <span className="text-green-500 text-sm font-medium">▲10%</span>
        </p>
        <LineChart />
      </div>
    </aside>
  );
}

// --- Interactive 3D Network Graph ---

const nodesData = [
  { id: 1, angle: 0, value: '$12,872', progress: 68, color: '#3b82f6' },
  { id: 2, angle: 30, value: '$12,872', progress: 66, color: '#22d3ee' },
  { id: 3, angle: 68, value: '75%', progress: 75, color: '#22d3ee' },
  { id: 4, angle: 100, value: '$8,289', progress: 96, color: '#4ade80' },
  { id: 5, angle: 145, value: '$85,238', color: '#a855f7' },
  { id: 6, angle: 180, value: '$23,112', progress: 34, color: '#4ade80' },
  { id: 7, angle: 220, value: '$5,213', progress: 87, color: '#22d3ee' },
  { id: 8, angle: 270, value: '$32,300', color: '#a855f7' },
  { id: 9, angle: 305, value: '$12,872', progress: 69, color: '#3b82f6' },
  { id: 10, angle: 330, value: '', progress: 34, color: '#4ade80' },
];

function Node({ position, color, progress, value }) {
  const scale = progress ? 0.4 : 0.5;
  return (
    <group position={position}>
      <Sphere args={[scale, 32, 32]}>
        <meshStandardMaterial
          color={color}
          emissive={color}
          emissiveIntensity={2}
          toneMapped={false}
        />
      </Sphere>
      <Html center>
        <div className="text-center pointer-events-none text-white w-40 transform -translate-x-1/2 -translate-y-[60px]">
          {progress ? (
            <div className="relative w-16 h-16 mx-auto">
              <svg className="w-full h-full" viewBox="0 0 36 36">
                <path
                  d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                  fill="none"
                  stroke="#374151"
                  strokeWidth="2"
                />
                <path
                  d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                  fill="none"
                  stroke={color}
                  strokeWidth="2"
                  strokeDasharray={`${progress}, 100`}
                />
              </svg>
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-white text-sm font-bold">
                  {progress}%
                </span>
              </div>
            </div>
          ) : (
            <div
              className={`w-16 h-16 rounded-full shadow-2xl flex items-center justify-center mx-auto`}
              style={{ backgroundColor: color, boxShadow: `0 0 20px ${color}` }}
            >
              <BoxIcon className="h-7 w-7 text-white/80" />
            </div>
          )}
          {value && (
            <span className="mt-2 text-xs font-semibold text-white bg-[#1A1C2A]/80 px-2 py-0.5 rounded inline-block">
              {value}
            </span>
          )}
        </div>
      </Html>
    </group>
  );
}

// Scene Component (contains useFrame)
function Scene() {
  const radius = 5;
  const groupRef = useRef();

  // Pre-calculate node positions
  const nodePositions = useMemo(() => {
    return nodesData.map((node) => {
      const angleRad = (node.angle * Math.PI) / 180;
      return new THREE.Vector3(
        Math.cos(angleRad) * radius,
        Math.sin(angleRad) * radius,
        0,
      );
    });
  }, []);

  // Animate rotation
  useFrame(() => {
    if (groupRef.current) {
      groupRef.current.rotation.z += 0.001;
      groupRef.current.rotation.x += 0.0005;
    }
  });

  return (
    <group ref={groupRef}>
      {/* Central Node */}
      <Sphere args={[1.2, 32, 32]}>
        <meshStandardMaterial
          color="#8a2be2"
          emissive="#8a2be2"
          emissiveIntensity={1.5}
          toneMapped={false}
        />
      </Sphere>

      <Html center position={[0, 0, 0]}>
        <div
          className="text-center pointer-events-none w-48 h-48 rounded-full flex items-center justify-center"
          style={{ transform: 'translate(-50%, -50%)' }}
        >
          <div className="absolute inset-0 bg-gradient-to-tr from-purple-700 to-blue-500 rounded-full blur-xl opacity-50"></div>
          <div className="absolute inset-2 bg-[#1A1C2A] rounded-full"></div>
          <div className="absolute inset-4 border-2 border-purple-500/50 rounded-full animate-pulse"></div>
          <div className="relative">
            <p className="text-xs text-gray-400">STORE DYNAMICS</p>
            <p className="text-6xl font-bold text-white">
              87<span className="text-4xl">%</span>
            </p>
          </div>
        </div>
      </Html>

      {/* Orbiting Nodes and Lines */}
      {nodePositions.map((pos, i) => (
        <React.Fragment key={nodesData[i].id}>
          <Node position={pos} />
          <Line
            points={[new THREE.Vector3(0, 0, 0), pos]}
            color="white"
            lineWidth={1}
            dashed={false}
          >
            <lineBasicMaterial
              attach="material"
              color={'#8a2be2'}
              transparent
              opacity={0.3}
            />
          </Line>
        </React.Fragment>
      ))}
    </group>
  );
}

// Main Network Graph
function NetworkGraph() {
  return (
    <Canvas camera={{ position: [0, 0, 12], fov: 75 }}>
      <ambientLight intensity={0.2} />
      <pointLight position={[10, 10, 10]} intensity={1} />
      <Scene />
      <OrbitControls
        enableZoom
        enablePan={false}
        autoRotate
        autoRotateSpeed={0.5}
      />
    </Canvas>
  );
}

export default function Example2() {
  return (
    <div className="bg-[#0D0F1A] text-gray-300 font-sans min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 grid grid-cols-[380px_1fr_380px]">
        <LeftSidebar />
        <section className="flex items-center justify-center p-6 border-l border-r border-gray-800">
          <NetworkGraph />
        </section>
        <RightSidebar />
      </main>
      <footer className="text-center p-2 text-xs text-gray-600 border-t border-gray-800">
        ORION DATA VISUALISATION
      </footer>
    </div>
  );
}
