import React, { useCallback, useState } from 'react';
import * as d3 from 'd3';
import { useEffect, useRef } from 'react';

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
    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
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

function NetworkGraph() {
  const center = { x: 350, y: 350 };
  const radius = 280;
  const nodes = [
    { id: 1, angle: 0, value: '$12,872', progress: 68, color: 'blue' },
    { id: 2, angle: 30, value: '$12,872', progress: 66, color: 'cyan' },
    { id: 3, angle: 68, value: '75%', progress: 75, color: 'cyan' },
    { id: 4, angle: 100, value: '$8,289', progress: 96, color: 'green' },
    { id: 5, angle: 145, value: '$85,238', color: 'purple' },
    { id: 6, angle: 180, value: '$23,112', progress: 34, color: 'green' },
    { id: 7, angle: 220, value: '$5,213', progress: 87, color: 'cyan' },
    { id: 8, angle: 270, value: '$32,300', color: 'purple' },
    { id: 9, angle: 305, value: '$12,872', progress: 69, color: 'blue' },
    { id: 10, angle: 330, value: '', progress: 34, color: 'green' },
  ];

  const getCoords = (angle) => {
    const rad = (angle - 90) * (Math.PI / 180);
    return {
      x: center.x + radius * Math.cos(rad),
      y: center.y + radius * Math.sin(rad),
    };
  };

  const nodeElements = nodes.map((node) => ({
    ...node,
    ...getCoords(node.angle),
  }));

  return (
    <div className="relative w-[700px] h-[700px] flex items-center justify-center">
      {/* --- Central Node --- */}
      <div className="absolute z-10 flex flex-col items-center">
        <div className="relative w-48 h-48 rounded-full flex items-center justify-center">
          <div className="absolute inset-0 bg-gradient-to-tr from-purple-700 to-blue-500 rounded-full blur-xl opacity-50"></div>
          <div className="absolute inset-2 bg-[#1A1C2A] rounded-full"></div>
          <div className="absolute inset-4 border-2 border-purple-500/50 rounded-full animate-pulse"></div>
          <div className="relative text-center">
            <p className="text-xs text-gray-400">STORE DYNAMICS</p>
            <p className="text-6xl font-bold text-white">
              87<span className="text-4xl">%</span>
            </p>
          </div>
        </div>
      </div>

      {/* --- SVG Connections --- */}
      <svg
        className="absolute w-full h-full"
        style={{ filter: 'drop-shadow(0 0 10px rgba(138, 43, 226, 0.5))' }}
      >
        <defs>
          <linearGradient id="line-grad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop
              offset="0%"
              style={{ stopColor: 'rgba(0,191,255,0.7)', stopOpacity: 1 }}
            />
            <stop
              offset="100%"
              style={{ stopColor: 'rgba(138,43,226,0.7)', stopOpacity: 1 }}
            />
          </linearGradient>
        </defs>
        {nodeElements.map((node) => (
          <line
            key={node.id}
            x1={center.x}
            y1={center.y}
            x2={node.x}
            y2={node.y}
            stroke="url(#line-grad)"
            strokeWidth="1.5"
          />
        ))}
      </svg>

      {/* --- Outer Nodes --- */}
      {nodeElements.map(({ id, x, y, value, progress, color }) => {
        const colors = {
          purple: { bg: 'bg-purple-600', shadow: 'shadow-purple-500/50' },
          blue: { bg: 'bg-blue-500', shadow: 'shadow-blue-400/50' },
          cyan: { bg: 'bg-cyan-500', shadow: 'shadow-cyan-400/50' },
          green: { bg: 'bg-green-500', shadow: 'shadow-green-400/50' },
        };
        const nodeColor = colors[color] || colors.blue;

        return (
          <div
            key={id}
            className="absolute z-10 flex flex-col items-center justify-center"
            style={{ left: x, top: y, transform: 'translate(-50%, -50%)' }}
          >
            {progress ? (
              <div className="relative w-16 h-16">
                <svg className="w-full h-full" viewBox="0 0 36 36">
                  <path
                    d="M18 2.0845
                                          a 15.9155 15.9155 0 0 1 0 31.831
                                          a 15.9155 15.9155 0 0 1 0 -31.831"
                    fill="none"
                    stroke="#374151"
                    strokeWidth="2"
                  />
                  <path
                    d="M18 2.0845
                                          a 15.9155 15.9155 0 0 1 0 31.831
                                          a 15.9155 15.9155 0 0 1 0 -31.831"
                    fill="none"
                    stroke={`url(#grad-${color})`}
                    strokeWidth="2"
                    strokeDasharray={`${progress}, 100`}
                  />
                  <defs>
                    <linearGradient id="grad-blue">
                      <stop offset="0%" stopColor="#3b82f6" />
                      <stop offset="100%" stopColor="#2563eb" />
                    </linearGradient>
                    <linearGradient id="grad-cyan">
                      <stop offset="0%" stopColor="#22d3ee" />
                      <stop offset="100%" stopColor="#06b6d4" />
                    </linearGradient>
                    <linearGradient id="grad-green">
                      <stop offset="0%" stopColor="#4ade80" />
                      <stop offset="100%" stopColor="#22c55e" />
                    </linearGradient>
                  </defs>
                </svg>
                <div
                  className={`absolute inset-2.5 rounded-full ${nodeColor.bg} ${nodeColor.shadow} shadow-lg flex items-center justify-center`}
                >
                  <span className="text-white text-sm font-bold">
                    {progress}%
                  </span>
                </div>
              </div>
            ) : (
              <div
                className={`w-16 h-16 rounded-full ${nodeColor.bg} ${nodeColor.shadow} shadow-2xl flex items-center justify-center`}
              >
                <BoxIcon className="h-7 w-7 text-white/80" />
              </div>
            )}
            {value && (
              <span className="mt-2 text-xs font-semibold text-white bg-[#1A1C2A]/80 px-2 py-0.5 rounded">
                {value}
              </span>
            )}
          </div>
        );
      })}
    </div>
  );
}

import { FaStore } from 'react-icons/fa'; // Example icon

const D3NetworkGraph = () => {
  const svgRef = useRef();

  const center = { x: 350, y: 350 };
  const radius = 280;

  const nodes = [
    { id: 1, angle: 0, value: '$12,872', progress: 68, color: 'blue' },
    { id: 2, angle: 30, value: '$12,872', progress: 66, color: 'cyan' },
    { id: 3, angle: 68, value: '75%', progress: 75, color: 'cyan' },
    { id: 4, angle: 100, value: '$8,289', progress: 96, color: 'green' },
    { id: 5, angle: 145, value: '$85,238', color: 'purple' },
    { id: 6, angle: 180, value: '$23,112', progress: 34, color: 'green' },
    { id: 7, angle: 220, value: '$5,213', progress: 87, color: 'cyan' },
    { id: 8, angle: 270, value: '$32,300', color: 'purple' },
    { id: 9, angle: 305, value: '$12,872', progress: 69, color: 'blue' },
    { id: 10, angle: 330, value: '', progress: 34, color: 'green' },
  ];

  const getCoords = (angle) => {
    const rad = (angle - 90) * (Math.PI / 180);
    return {
      x: center.x + radius * Math.cos(rad),
      y: center.y + radius * Math.sin(rad),
    };
  };

  useEffect(() => {
    const svg = d3.select(svgRef.current);

    svg.selectAll('*').remove(); // Clear previous drawings

    /** ======= Define Gradients ======= **/
    const defs = svg.append('defs');

    // Gradient for connecting lines
    const lineGradient = defs
      .append('linearGradient')
      .attr('id', 'line-grad')
      .attr('x1', '0%')
      .attr('y1', '0%')
      .attr('x2', '100%')
      .attr('y2', '100%');
    lineGradient
      .append('stop')
      .attr('offset', '0%')
      .attr('stop-color', '#00bfff');
    lineGradient
      .append('stop')
      .attr('offset', '100%')
      .attr('stop-color', '#8a2be2');

    // Glow gradient for central node
    const glow = defs.append('radialGradient').attr('id', 'center-glow');
    glow
      .append('stop')
      .attr('offset', '0%')
      .attr('stop-color', '#8a2be2')
      .attr('stop-opacity', 0.8);
    glow
      .append('stop')
      .attr('offset', '100%')
      .attr('stop-color', '#1a1c2a')
      .attr('stop-opacity', 0);

    /** ======= Central Node ======= **/
    // Glow circle
    svg
      .append('circle')
      .attr('cx', center.x)
      .attr('cy', center.y)
      .attr('r', 90)
      .attr('fill', 'url(#center-glow)');

    // Main circle
    svg
      .append('circle')
      .attr('cx', center.x)
      .attr('cy', center.y)
      .attr('r', 70)
      .attr('fill', '#1a1c2a')
      .attr('stroke', '#8a2be2')
      .attr('stroke-width', 3)
      .style('filter', 'drop-shadow(0px 0px 8px rgba(138,43,226,0.6))');

    // Add icon as text (using emoji for simplicity, or replace with SVG)
    svg
      .append('text')
      .attr('x', center.x)
      .attr('y', center.y - 10)
      .attr('text-anchor', 'middle')
      .attr('font-size', '22px')
      .attr('fill', '#8a2be2')
      .style('font-weight', 'bold')
      .text('🏪'); // Example icon

    // Title text
    svg
      .append('text')
      .attr('x', center.x)
      .attr('y', center.y + 20)
      .attr('text-anchor', 'middle')
      .attr('font-size', '10px')
      .attr('fill', '#9ca3af')
      .text('STORE DYNAMICS');

    // Percentage text
    svg
      .append('text')
      .attr('x', center.x)
      .attr('y', center.y + 40)
      .attr('text-anchor', 'middle')
      .attr('font-size', '26px')
      .attr('fill', '#ffffff')
      .style('font-weight', 'bold')
      .text('87%');

    /** ======= Connecting Lines ======= **/
    nodes.forEach((node) => {
      const { x, y } = getCoords(node.angle);

      svg
        .append('line')
        .attr('x1', center.x)
        .attr('y1', center.y)
        .attr('x2', center.x)
        .attr('y2', center.y)
        .attr('stroke', 'url(#line-grad)')
        .attr('stroke-width', 1.5)
        .transition()
        .duration(800)
        .attr('x2', x)
        .attr('y2', y);
    });

    /** ======= Outer Nodes ======= **/
    nodes.forEach((node) => {
      const { x, y } = getCoords(node.angle);

      // Base circle for each node
      svg
        .append('circle')
        .attr('cx', x)
        .attr('cy', y)
        .attr('r', 20)
        .attr('fill', '#222')
        .attr('stroke', '#444')
        .attr('stroke-width', 2);

      // Progress ring
      if (node.progress) {
        const arc = d3
          .arc()
          .innerRadius(20)
          .outerRadius(22)
          .startAngle(0)
          .endAngle((2 * Math.PI * node.progress) / 100);

        svg
          .append('path')
          .attr('d', arc)
          .attr('transform', `translate(${x},${y})`)
          .attr(
            'fill',
            node.color === 'green'
              ? '#22c55e'
              : node.color === 'cyan'
              ? '#06b6d4'
              : node.color === 'blue'
              ? '#3b82f6'
              : '#8a2be2',
          );
      }

      // Node label
      if (node.value) {
        svg
          .append('text')
          .attr('x', x)
          .attr('y', y + 35)
          .attr('text-anchor', 'middle')
          .attr('fill', '#fff')
          .style('font-size', '12px')
          .style('font-weight', '600')
          .text(node.value);
      }
    });
  }, []);

  return (
    <div className="relative w-[700px] h-[700px]">
      <svg ref={svgRef} width={700} height={700}></svg>
    </div>
  );
};

import { Box, Typography } from '@mui/material';

// Example Data

function D3Network() {
  const svgRef = useRef();

  useEffect(() => {
    const width = 700;
    const height = 700;

    // Clear previous render
    d3.select(svgRef.current).selectAll('*').remove();

    const svg = d3
      .select(svgRef.current)
      .attr('width', width)
      .attr('height', height)
      .style('background', '#0f172a');

    // Setup simulation
    const simulation = d3
      .forceSimulation(data.nodes)
      .force(
        'link',
        d3
          .forceLink(data.links)
          .id((d) => d.id)
          .distance(200)
          .strength(0.8),
      )
      .force('charge', d3.forceManyBody().strength(-400))
      .force('center', d3.forceCenter(width / 2, height / 2));

    // Fix the central node at the center
    const centerNode = data.nodes.find((n) => n.type === 'center');
    centerNode.fx = width / 2;
    centerNode.fy = height / 2;

    // Draw links
    const link = svg
      .append('g')
      .attr('stroke', 'rgba(138,132,216,0.4)')
      .attr('stroke-width', 1.5)
      .selectAll('line')
      .data(data.links)
      .enter()
      .append('line');

    // Draw nodes using foreignObject to allow HTML/MUI rendering
    const node = svg
      .append('g')
      .selectAll('foreignObject')
      .data(data.nodes)
      .enter()
      .append('foreignObject')
      .attr('width', (d) => (d.type === 'center' ? 160 : 100))
      .attr('height', (d) => (d.type === 'center' ? 160 : 100))
      .attr('x', -80)
      .attr('y', -80)
      .style('overflow', 'visible')
      .html((d) => {
        if (d.type === 'center') {
          // Root Circle
          return `
            <div style="
              width:160px;
              height:160px;
              border-radius:50%;
              display:flex;
              flex-direction:column;
              align-items:center;
              justify-content:center;
              background:linear-gradient(135deg, #6a11cb, #2575fc);
              border:4px solid rgba(138,132,216,0.6);
              box-shadow:0 0 15px rgba(138,132,216,0.6);
              color:white;
              text-align:center;
            ">
              <div style="font-size:12px;letter-spacing:1px;color:#e2e8f0;">${d.label}</div>
              <div style="font-size:32px;font-weight:bold;">${d.percentage}%</div>
            </div>
          `;
        } else {
          // Level 2 Circles
          return `
            <div style="
              width:90px;
              height:90px;
              border-radius:50%;
              display:flex;
              align-items:center;
              justify-content:center;
              background:linear-gradient(to bottom right, #9333ea, #3b82f6);
              border:2px solid rgba(138,132,216,0.5);
              box-shadow:0 0 8px rgba(138,132,216,0.4);
              color:white;
              font-size:14px;
              font-weight:600;
              text-align:center;
              padding:8px;
            ">
              ${d.label}
            </div>
          `;
        }
      });

    // Update simulation positions
    simulation.on('tick', () => {
      link
        .attr('x1', (d) => d.source.x)
        .attr('y1', (d) => d.source.y)
        .attr('x2', (d) => d.target.x)
        .attr('y2', (d) => d.target.y);

      node
        .attr('x', (d) => d.x - (d.type === 'center' ? 80 : 45))
        .attr('y', (d) => d.y - (d.type === 'center' ? 80 : 45));
    });

    return () => simulation.stop();
  }, []);

  return (
    <Box
      className="flex justify-center items-center"
      sx={{
        width: '100%',
        height: '100%',
        padding: 2,
      }}
    >
      <svg ref={svgRef}></svg>
    </Box>
  );
}

import ForceGraph2D from 'react-force-graph-2d';
import ReactFlow, { Background } from 'reactflow';

const data = {
  nodes: [
    { id: 'central', label: 'Store Dynamics', type: 'center', percentage: 87 },
    { id: 'sales', label: '$12,872' },
    { id: 'inventory', label: 'Inventory 87%' },
    { id: 'customers', label: '5,213' },
    { id: 'revenue', label: '$85,238' },
  ],
  links: [
    { source: 'central', target: 'sales' },
    { source: 'central', target: 'inventory' },
    { source: 'central', target: 'customers' },
    { source: 'central', target: 'revenue' },
  ],
};

function MUIWithReactForceGraph() {
  const fgRef = useRef();

  return (
    <Box className="flex items-center justify-center w-full h-screen bg-gray-900">
      <ForceGraph2D
        ref={fgRef}
        graphData={data}
        width={700}
        height={700}
        nodeRelSize={8}
        linkColor={() => 'rgba(138,43,226,0.5)'}
        linkWidth={1.5}
        linkDirectionalParticles={2}
        linkDirectionalParticleColor={() => '#8884d8'}
        backgroundColor="#1A1C2A"
        d3Force="charge"
        d3VelocityDecay={0.9}
        nodeCanvasObject={(node, ctx) => {
          const size = node.type === 'center' ? 100 : 60;
          const x = node.x;
          const y = node.y;

          // Draw outer circle
          ctx.beginPath();
          ctx.arc(x, y, size / 2, 0, 2 * Math.PI, false);
          ctx.fillStyle = node.type === 'center' ? '#1A1C2A' : '#ffffff';
          ctx.fill();
          ctx.lineWidth = 3;
          ctx.strokeStyle =
            node.type === 'center' ? 'rgba(136,132,216,0.6)' : '#ccc';
          ctx.stroke();

          // Shadow effect
          ctx.shadowColor =
            node.type === 'center'
              ? 'rgba(136,132,216,0.6)'
              : 'rgba(0,0,0,0.2)';
          ctx.shadowBlur = 12;

          // Draw percentage for center node
          if (node.type === 'center') {
            ctx.fillStyle = '#fff';
            ctx.font = '14px Arial';
            ctx.textAlign = 'center';
            ctx.fillText('STORE DYNAMICS', x, y - 20);

            ctx.font = 'bold 22px Arial';
            ctx.fillText(`${node.percentage}%`, x, y + 8);
          } else {
            // For other nodes, just show the label
            ctx.fillStyle = '#000';
            ctx.font = '12px Arial';
            ctx.textAlign = 'center';
            ctx.fillText(node.label, x, y + size / 2 + 14);
          }
        }}
      />
    </Box>
  );
}

const PercentageGraph = () => {
  // Define the data with percentages
  const data = {
    nodes: [
      { id: '32%', value: 32, group: 1 },
      { id: '12%', value: 12, group: 2 },
      { id: '22%', value: 22, group: 3 },
      { id: '66%', value: 66, group: 4 },
    ],
    links: [
      { source: '32%', target: '12%', value: 5 },
      { source: '32%', target: '22%', value: 7 },
      { source: '32%', target: '66%', value: 3 },
      { source: '12%', target: '22%', value: 8 },
      { source: '12%', target: '66%', value: 4 },
      { source: '22%', target: '66%', value: 6 },
    ],
  };

  // Node and link colors based on groups/values
  const nodeColorMap = {
    1: '#FF6B6B',
    2: '#4ECDC4',
    3: '#FFE66D',
    4: '#6A0572',
  };

  const [hoverNode, setHoverNode] = useState(null);

  // Custom node painter
  const paintNode = useCallback((node, ctx, globalScale) => {
    const label = node.id;
    const fontSize = 12 / globalScale;
    ctx.font = `${fontSize}px Sans-Serif`;
    const textWidth = ctx.measureText(label).width;
    const bckgDimensions = [textWidth, fontSize].map((n) => n + fontSize * 0.5); // some padding

    // Draw node circle
    ctx.fillStyle = nodeColorMap[node.group];
    ctx.beginPath();
    ctx.arc(node.x, node.y, node.value / 3, 0, 2 * Math.PI, false);
    ctx.fill();

    // Draw text background
    ctx.fillStyle = 'rgba(255, 255, 255, 0.8)';
    ctx.fillRect(
      node.x - bckgDimensions[0] / 2,
      node.y - bckgDimensions[1] / 2,
      ...bckgDimensions,
    );

    // Draw text
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = '#000';
    ctx.fillText(label, node.x, node.y);
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-6">
      <div className="max-w-6xl mx-auto">
        <header className="text-center mb-10">
          <h1 className="text-4xl font-bold text-indigo-800 mb-2">
            Percentage Visualization
          </h1>
          <p className="text-lg text-indigo-600">
            Interactive force-directed graph showing percentage relationships
          </p>
        </header>

        <div className="bg-white rounded-xl shadow-xl p-6 mb-8">
          <div className="h-96 border-2 border-indigo-100 rounded-lg overflow-hidden">
            <ForceGraph2D
              graphData={data}
              nodeLabel="id"
              nodeRelSize={6}
              nodeCanvasObject={paintNode}
              linkColor={() => 'rgba(100, 100, 100, 0.2)'}
              linkWidth={(link) => link.value / 2}
              linkDirectionalParticles={2}
              linkDirectionalParticleWidth={2}
              onNodeHover={(node) => setHoverNode(node || null)}
              backgroundColor="rgba(0,0,0,0)"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white rounded-xl shadow-md p-6">
            <h2 className="text-xl font-semibold text-indigo-800 mb-4">
              Node Information
            </h2>
            {hoverNode ? (
              <div className="space-y-2">
                <p>
                  <span className="font-medium">Percentage:</span>{' '}
                  {hoverNode.id}
                </p>
                <p>
                  <span className="font-medium">Value:</span> {hoverNode.value}
                </p>
                <p>
                  <span className="font-medium">Group:</span> {hoverNode.group}
                </p>
              </div>
            ) : (
              <p className="text-gray-500">Hover over a node to see details</p>
            )}
          </div>

          <div className="bg-white rounded-xl shadow-md p-6">
            <h2 className="text-xl font-semibold text-indigo-800 mb-4">
              Data Summary
            </h2>
            <div className="space-y-2">
              <p>
                <span className="font-medium">Total nodes:</span>{' '}
                {data.nodes.length}
              </p>
              <p>
                <span className="font-medium">Total connections:</span>{' '}
                {data.links.length}
              </p>
              <p>
                <span className="font-medium">Average value:</span>{' '}
                {(
                  data.nodes.reduce((acc, node) => acc + node.value, 0) /
                  data.nodes.length
                ).toFixed(1)}
              </p>
            </div>
          </div>
        </div>

        <footer className="text-center mt-12 text-gray-600">
          <p>Built with React and react-force-graph-2d</p>
        </footer>
      </div>
    </div>
  );
};

const initialNodes = [
  {
    id: '1',
    type: 'input', // Root node
    data: { label: 'Start' },
    position: { x: 50, y: 150 },
  },
  {
    id: '2',
    data: { label: 'Fetch Data' },
    position: { x: 250, y: 100 },
  },
  {
    id: '3',
    data: { label: 'Process Data' },
    position: { x: 450, y: 150 },
  },
  {
    id: '4',
    type: 'output',
    data: { label: 'End' },
    position: { x: 650, y: 150 },
  },
];

const initialEdges = [
  { id: 'e1-2', source: '1', target: '2', animated: false, style: { stroke: '#999' } },
  { id: 'e2-3', source: '2', target: '3', animated: true, style: { stroke: '#4F46E5', strokeWidth: 2 } },
  { id: 'e3-4', source: '3', target: '4', animated: false, style: { stroke: '#999' } },
];

function AutomationWorkflow() {
  return (
    <div className="h-screen w-screen bg-gray-900 p-6">
      <div className="h-full bg-gray-800 rounded-xl shadow-lg p-4">
        <ReactFlow
          nodes={initialNodes}
          edges={initialEdges}
          fitView={false}           // No auto-zoom
          panOnDrag={false}         // No dragging the view
          zoomOnScroll={false}      // No scroll zoom
          zoomOnPinch={false}       // No pinch zoom
          zoomOnDoubleClick={false} // No double-click zoom
          nodesDraggable={false}    // Nodes are fixed
          elementsSelectable={false} // Prevent selecting nodes
          className="bg-gray-900 rounded-lg"
        >
          <Background color="#444" gap={16} />
        </ReactFlow>
      </div>
    </div>
  );
}

export default function Example1() {
  return (
    <div className="bg-[#0D0F1A] text-gray-300 font-sans min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 grid grid-cols-[380px_1fr_380px]">
        <LeftSidebar />
        <section className="flex items-center justify-center p-6 border-l border-r border-gray-800">
          <NetworkGraph />
          {/* <D3NetworkGraph /> */}
          {/* <MUIWithReactForceGraph /> */}
          {/* <PercentageGraph /> */}
          {/* <AutomationWorkflow /> */}
        </section>
        <RightSidebar />
      </main>
      <footer className="text-center p-2 text-xs text-gray-600 border-t border-gray-800">
        ORION DATA VISUALISATION
      </footer>
    </div>
  );
}
