import React, { useState, useEffect, useMemo, useRef } from 'react';
import * as d3 from 'd3';
import ReactFlow, {
  MiniMap,
  Controls,
  Background,
  useNodesState,
  useEdgesState,
} from 'reactflow';

import 'reactflow/dist/style.css';

// --- Helper Components & Icons ---

const ChartCard = ({ children, className }) => (
  <div
    className={`bg-gray-800/50 border border-gray-700 rounded-2xl p-4 sm:p-6 ${className}`}
  >
    {children}
  </div>
);

const TrendUpIcon = (props) => (
  <svg
    {...props}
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
    <polyline points="23 6 13.5 15.5 8.5 10.5 1 18" />
    <polyline points="17 6 23 6 23 12" />
  </svg>
);

const SettingsIcon = (props) => (
  <svg
    {...props}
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
    <path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 0 2l-.15.08a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.38a2 2 0 0 0-.73-2.73l-.15-.1a2 2 0 0 1 0 2l-.15-.08a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z" />
    <circle cx="12" cy="12" r="3" />
  </svg>
);

const UserIcon = (props) => (
  <svg
    {...props}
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
    <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" />
    <circle cx="12" cy="7" r="4" />
  </svg>
);

const SearchIcon = (props) => (
  <svg
    {...props}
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
    <circle cx="11" cy="11" r="8" />
    <line x1="21" y1="21" x2="16.65" y2="16.65" />
  </svg>
);

// --- Left Sidebar Component ---
const SidebarStats = () => (
  <aside className="w-full lg:w-80 xl:w-96 flex-shrink-0 space-y-6">
    <h1 className="text-3xl font-bold text-white">General statistics</h1>

    <ChartCard>
      <div className="flex justify-between items-start">
        <div>
          <p className="text-gray-400">Total earning</p>
          <p className="text-2xl font-bold text-white mt-1">$12,875</p>
        </div>
        <div className="flex items-center text-green-400">
          <TrendUpIcon className="h-4 w-4 mr-1" />
          <span>10%</span>
        </div>
      </div>
      <p className="text-xs text-gray-500 mt-2">
        Compared to $21,490 last year
      </p>
      <div className="mt-4 space-y-2">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-purple-500"></div>
          <span className="text-sm text-gray-300">Sales</span>
          <div className="flex-grow bg-gray-700 h-2 rounded-full overflow-hidden">
            <div className="bg-purple-500 h-full w-[60%]"></div>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-cyan-500"></div>
          <span className="text-sm text-gray-300">Product</span>
          <div className="flex-grow bg-gray-700 h-2 rounded-full overflow-hidden">
            <div className="bg-cyan-500 h-full w-[40%]"></div>
          </div>
        </div>
      </div>
    </ChartCard>

    <ChartCard>
      <div className="flex justify-between items-start">
        <div>
          <p className="text-gray-400">Trends</p>
          <p className="text-2xl font-bold text-white mt-1">$135,422</p>
        </div>
        <div className="flex items-center text-green-400">
          <TrendUpIcon className="h-4 w-4 mr-1" />
          <span>12%</span>
        </div>
      </div>
      <p className="text-xs text-gray-500 mt-2">
        Compared to $121,490 last year
      </p>
      <div className="mt-4 space-y-3">
        <div className="grid grid-cols-[auto,1fr,auto] items-center gap-3 text-sm">
          <span className="text-gray-400">January</span>
          <div className="bg-gray-700 h-1.5 rounded-full">
            <div className="w-[85%] h-full bg-indigo-500 rounded-full"></div>
          </div>
          <span className="text-white font-semibold">3224</span>
        </div>
        <div className="grid grid-cols-[auto,1fr,auto] items-center gap-3 text-sm">
          <span className="text-gray-400">February</span>
          <div className="bg-gray-700 h-1.5 rounded-full">
            <div className="w-[30%] h-full bg-purple-500 rounded-full"></div>
          </div>
          <span className="text-white font-semibold">332</span>
        </div>
        <div className="grid grid-cols-[auto,1fr,auto] items-center gap-3 text-sm">
          <span className="text-gray-400">March</span>
          <div className="bg-gray-700 h-1.5 rounded-full">
            <div className="w-[60%] h-full bg-pink-500 rounded-full"></div>
          </div>
          <span className="text-white font-semibold">1231</span>
        </div>
      </div>
    </ChartCard>
  </aside>
);

// --- Screen 1: Hub and Spoke Chart ---
const HubAndSpokeChart = () => {
  const ref = useRef();
  const [nodes, setNodes] = useState([]);
  const [links, setLinks] = useState([]);

  const generateData = () => {
    const numNodes = 15;
    const mainNode = { id: 0, isMain: true, value: 87 };
    const newNodes = [mainNode];
    const newLinks = [];

    for (let i = 1; i <= numNodes; i++) {
      newNodes.push({ id: i, value: Math.floor(Math.random() * 5000) + 1000 });
      newLinks.push({
        source: 0,
        target: i,
        value: Math.floor(Math.random() * 10),
      });
    }
    // Add some inter-node links
    for (let i = 0; i < 5; i++) {
      const source = Math.floor(Math.random() * (numNodes - 1)) + 1;
      let target = Math.floor(Math.random() * (numNodes - 1)) + 1;
      if (source === target) target = ((target + 1) % numNodes) + 1;
      newLinks.push({ source, target, value: Math.floor(Math.random() * 5) });
    }
    setNodes(newNodes);
    setLinks(newLinks);
  };

  useEffect(generateData, []);

  useEffect(() => {
    if (!nodes.length || !ref.current) return;

    const { width, height } = ref.current.getBoundingClientRect();

    const simulation = d3
      .forceSimulation(nodes)
      .force(
        'link',
        d3
          .forceLink(links)
          .id((d) => d.id)
          .distance((d) => (d.source.isMain ? 150 : 60))
          .strength(0.5),
      )
      .force('charge', d3.forceManyBody().strength(-300))
      .force('center', d3.forceCenter(width / 2, height / 2))
      .force('x', d3.forceX(width / 2).strength(0.05))
      .force('y', d3.forceY(height / 2).strength(0.05));

    const svg = d3.select(ref.current);
    svg.selectAll('*').remove(); // Clear previous render

    const link = svg
      .append('g')
      .attr('stroke', '#999')
      .attr('stroke-opacity', 0.2)
      .selectAll('line')
      .data(links)
      .join('line')
      .attr('stroke-width', (d) => Math.sqrt(d.value));

    const nodeGroup = svg.append('g').selectAll('g').data(nodes).join('g');

    
    const drag = (simulation) => {
      function dragstarted(event, d) {
        if (!event.active) simulation.alphaTarget(0.3).restart();
        d.fx = d.x;
        d.fy = d.y;
      }
      function dragged(event, d) {
        d.fx = event.x;
        d.fy = event.y;
      }
      function dragended(event, d) {
        if (!event.active) simulation.alphaTarget(0);
        d.fx = null;
        d.fy = null;
      }
      return d3
        .drag()
        .on('start', dragstarted)
        .on('drag', dragged)
        .on('end', dragended);
    };

    const node = nodeGroup
      .append('circle')
      .attr('r', (d) => (d.isMain ? 40 : 20))
      .attr('fill', (d) =>
        d.isMain ? 'url(#main-gradient)' : 'url(#node-gradient)',
      )
      .attr('stroke', (d) => (d.isMain ? '#c084fc' : '#67e8f9'))
      .attr('stroke-width', 2)
      .call(drag(simulation));

    const text = nodeGroup
      .append('text')
      .text((d) => (d.isMain ? d.value : `$${d.value.toLocaleString()}`))
      .attr('text-anchor', 'middle')
      .attr('dy', (d) => (d.isMain ? '0.35em' : '-2em'))
      .attr('fill', 'white')
      .style('font-size', (d) => (d.isMain ? '24px' : '12px'))
      .style('pointer-events', 'none')
      .style('text-shadow', '0 0 5px black');

    simulation.on('tick', () => {
      link
        .attr('x1', (d) => d.source.x)
        .attr('y1', (d) => d.source.y)
        .attr('x2', (d) => d.target.x)
        .attr('y2', (d) => d.target.y);

      nodeGroup.attr('transform', (d) => `translate(${d.x}, ${d.y})`);
    });


    // Gradients
    const defs = svg.append('defs');
    const mainGradient = defs
      .append('radialGradient')
      .attr('id', 'main-gradient');
    mainGradient
      .append('stop')
      .attr('offset', '0%')
      .attr('stop-color', '#f472b6');
    mainGradient
      .append('stop')
      .attr('offset', '100%')
      .attr('stop-color', '#a855f7');

    const nodeGradient = defs
      .append('radialGradient')
      .attr('id', 'node-gradient');
    nodeGradient
      .append('stop')
      .attr('offset', '0%')
      .attr('stop-color', '#67e8f9');
    nodeGradient
      .append('stop')
      .attr('offset', '100%')
      .attr('stop-color', '#3b82f6');

    return () => simulation.stop();
  }, [nodes, links]);

  return (
    <div className="w-full h-full bg-gray-900/50 border border-gray-700 rounded-2xl flex-grow relative overflow-hidden">
      <svg ref={ref} className="w-full h-full"></svg>
    </div>
  );
};

// --- Screen 2: Concentric Rings Chart ---
const ConcentricRingsChart = () => {
  const ref = useRef();
  const data = useMemo(() => {
    const points = [];
    const numRings = 8;
    const pointsPerRing = 40;
    for (let i = 1; i <= numRings; i++) {
      for (let j = 0; j < pointsPerRing; j++) {
        points.push({
          ring: i,
          angle: (j / pointsPerRing) * 2 * Math.PI,
          value: Math.random(),
        });
      }
    }
    return points;
  }, []);

  useEffect(() => {
    const svgElement = ref.current;
    if (!svgElement) return;

    const { width, height } = svgElement.getBoundingClientRect();
    const center = { x: width / 2, y: height / 2 };
    const maxRadius = Math.min(width, height) / 2.5;

    const radiusScale = d3
      .scaleLinear()
      .domain([1, 8])
      .range([maxRadius * 0.2, maxRadius]);
    const colorScale = d3
      .scaleOrdinal(d3.schemeCategory10)
      .range([
        '#8b5cf6',
        '#ec4899',
        '#22d3ee',
        '#a78bfa',
        '#f472b6',
        '#67e8f9',
      ]);
    const sizeScale = d3.scaleSqrt().domain([0, 1]).range([1, 5]);

    const svg = d3.select(svgElement);
    svg.selectAll('*').remove();

    // Add glow filter
    const defs = svg.append('defs');
    const filter = defs.append('filter').attr('id', 'glow');
    filter
      .append('feGaussianBlur')
      .attr('stdDeviation', '2.5')
      .attr('result', 'coloredBlur');
    const feMerge = filter.append('feMerge');
    feMerge.append('feMergeNode').attr('in', 'coloredBlur');
    feMerge.append('feMergeNode').attr('in', 'SourceGraphic');

    const g = svg
      .append('g')
      .attr('transform', `translate(${center.x}, ${center.y})`);

    // Rings
    g.selectAll('circle.ring-path')
      .data(d3.range(1, 9))
      .enter()
      .append('circle')
      .attr('class', 'ring-path')
      .attr('r', (d) => radiusScale(d))
      .attr('fill', 'none')
      .attr('stroke', '#4b5563')
      .attr('stroke-width', 0.5)
      .attr('stroke-dasharray', '2 4');

    // Data points
    g.selectAll('circle.data-point')
      .data(data)
      .enter()
      .append('circle')
      .attr('class', 'data-point')
      .attr('cx', (d) => radiusScale(d.ring) * Math.cos(d.angle))
      .attr('cy', (d) => radiusScale(d.ring) * Math.sin(d.angle))
      .attr('r', (d) => sizeScale(d.value))
      .attr('fill', (d) => colorScale(d.ring))
      .style('filter', 'url(#glow)');

    // Central element
    const centralGroup = g.append('g');
    centralGroup
      .append('circle')
      .attr('r', maxRadius * 0.15)
      .attr('fill', 'url(#main-gradient)')
      .attr('stroke', '#c084fc')
      .attr('stroke-width', 2);
    centralGroup
      .append('text')
      .text('87')
      .attr('fill', 'white')
      .attr('text-anchor', 'middle')
      .attr('dy', '0.35em')
      .style('font-size', '24px')
      .style('font-weight', 'bold');

    // Gradients
    const mainGradient = defs
      .append('radialGradient')
      .attr('id', 'main-gradient');
    mainGradient
      .append('stop')
      .attr('offset', '0%')
      .attr('stop-color', '#f472b6');
    mainGradient
      .append('stop')
      .attr('offset', '100%')
      .attr('stop-color', '#a855f7');
  }, [data]);

  return (
    <div className="w-full h-full bg-gray-900/50 border border-gray-700 rounded-2xl flex-grow relative overflow-hidden">
      <svg ref={ref} className="w-full h-full"></svg>
    </div>
  );
};

// --- Screen 3: Galaxy Chart ---
const GalaxyChart = () => {
  const ref = useRef();

  const data = useMemo(() => {
    const categories = [
      'Sales',
      'Product',
      'Users',
      'Servers',
      'Projects',
      'Video',
      'Presentation',
      'Finance',
      'Business',
      'Travel',
      'Design',
      'Develop',
      'Marketing',
      'Programs',
    ];
    return categories.map((cat, i) => ({
      id: i,
      category: cat,
      value: Math.floor(Math.random() * 90000) + 1000,
      angle: (i / categories.length) * 2 * Math.PI,
    }));
  }, []);

  useEffect(() => {
    const svgElement = ref.current;
    if (!svgElement) return;

    const { width, height } = svgElement.getBoundingClientRect();
    const center = { x: width / 2, y: height / 2 };
    const radius = Math.min(width, height) / 3;

    const svg = d3.select(svgElement);
    svg.selectAll('*').remove();

    const g = svg
      .append('g')
      .attr('transform', `translate(${center.x}, ${center.y})`);

    // Arcs
    const arcGenerator = d3
      .arc()
      .innerRadius(radius * 1.1)
      .outerRadius(radius * 1.15)
      .startAngle(0)
      .endAngle(Math.PI * 0.7);

    g.append('path').attr('d', arcGenerator()).attr('fill', '#14b8a6');

    const arcGenerator2 = d3
      .arc()
      .innerRadius(radius * 1.1)
      .outerRadius(radius * 1.15)
      .startAngle(Math.PI)
      .endAngle(Math.PI * 1.8);

    g.append('path').attr('d', arcGenerator2()).attr('fill', '#f97316');

    // Wireframe Sphere (using d3-geo for 2D projection of 3D shape)
    const projection = d3
      .geoOrthographic()
      .scale(radius * 0.9)
      .translate([0, 0])
      .clipAngle(90);

    const path = d3.geoPath().projection(projection);

    g.append('path')
      .datum({ type: 'Sphere' })
      .attr('d', path)
      .attr('stroke', '#f97316')
      .attr('stroke-width', 1.5)
      .attr('fill', 'none')
      .attr('stroke-opacity', 0.5);

    g.append('path')
      .datum(d3.geoGraticule10())
      .attr('d', path)
      .attr('stroke', '#f97316')
      .attr('stroke-width', 0.5)
      .attr('fill', 'none')
      .attr('stroke-opacity', 0.5);

    // Data points
    const points = g
      .selectAll('g.data-point')
      .data(data)
      .enter()
      .append('g')
      .attr('class', 'data-point')
      .attr(
        'transform',
        (d) =>
          `translate(${radius * 1.3 * Math.cos(d.angle)}, ${
            radius * 1.3 * Math.sin(d.angle)
          })`,
      );

    points.append('circle').attr('r', 5).attr('fill', '#a78bfa');

    points
      .append('text')
      .attr('x', (d) => (Math.cos(d.angle) > 0 ? 10 : -10))
      .attr('y', 5)
      .attr('text-anchor', (d) => (Math.cos(d.angle) > 0 ? 'start' : 'end'))
      .attr('fill', 'white')
      .style('font-size', '10px')
      .text((d) => d.category);

    points
      .append('text')
      .attr('x', (d) => (Math.cos(d.angle) > 0 ? 10 : -10))
      .attr('y', 18)
      .attr('text-anchor', (d) => (Math.cos(d.angle) > 0 ? 'start' : 'end'))
      .attr('fill', '#9ca3af')
      .style('font-size', '9px')
      .text((d) => d.value.toLocaleString());

    // Center element
    const centerGroup = g.append('g');
    const defs = svg.append('defs');
    const mainGradient = defs
      .append('radialGradient')
      .attr('id', 'main-gradient-galaxy');
    mainGradient
      .append('stop')
      .attr('offset', '0%')
      .attr('stop-color', '#f472b6');
    mainGradient
      .append('stop')
      .attr('offset', '100%')
      .attr('stop-color', '#a855f7');

    centerGroup
      .append('circle')
      .attr('r', radius * 0.3)
      .attr('fill', 'url(#main-gradient-galaxy)')
      .attr('stroke', '#c084fc')
      .attr('stroke-width', 2);
    centerGroup
      .append('text')
      .text('80%')
      .attr('fill', 'white')
      .attr('text-anchor', 'middle')
      .attr('dy', '0.35em')
      .style('font-size', '20px')
      .style('font-weight', 'bold');
  }, [data]);

  return (
    <div className="w-full h-full bg-gray-900/50 border border-gray-700 rounded-2xl flex-grow relative overflow-hidden">
      <svg ref={ref} className="w-full h-full"></svg>
    </div>
  );
};

// --- Screen 4: Flow Chart ---

const initialNodes = [
  {
    id: '1',
    type: 'custom',
    position: { x: 0, y: 150 },
    data: { title: 'Sending Email', sub: 'Sales', color: 'green' },
  },
  {
    id: '2',
    type: 'custom',
    position: { x: 250, y: 0 },
    data: { title: 'Release letter', sub: 'Marketing', color: 'gray' },
  },
  {
    id: '3',
    type: 'custom',
    position: { x: 250, y: 100 },
    data: { title: 'News letter', sub: 'Marketing', color: 'gray' },
  },
  {
    id: '4',
    type: 'custom',
    position: { x: 250, y: 200 },
    data: { title: 'Digest', sub: 'Marketing', color: 'gray' },
  },
  {
    id: '5',
    type: 'custom',
    position: { x: -250, y: 300 },
    data: { title: 'Social network', sub: 'Marketing', color: 'red' },
  },
  {
    id: '6',
    type: 'custom',
    position: { x: 0, y: 450 },
    data: { title: 'Template design', sub: 'Design', color: 'green' },
  },
  {
    id: '7',
    type: 'custom',
    position: { x: 250, y: 350 },
    data: { title: 'Advertising', sub: 'Design', color: 'red' },
  },
  {
    id: '8',
    type: 'custom',
    position: { x: 500, y: 450 },
    data: { title: 'Optimization', sub: 'Development', color: 'gray' },
  },
  {
    id: '9',
    type: 'custom',
    position: { x: 500, y: 250 },
    data: { title: 'MVP release', sub: 'Development', color: 'gray' },
  },
];

const initialEdges = [
  { id: 'e1-2', source: '1', target: '2', type: 'smoothstep' },
  { id: 'e1-3', source: '1', target: '3', type: 'smoothstep' },
  { id: 'e1-4', source: '1', target: '4', type: 'smoothstep' },
  { id: 'e5-6', source: '5', target: '6', type: 'smoothstep' },
  { id: 'e7-6', source: '7', target: '6', type: 'smoothstep' },
  { id: 'e7-8', source: '7', target: '8', type: 'smoothstep' },
  { id: 'e9-7', source: '9', target: '7', type: 'smoothstep' },
];

const CustomNode = ({ data }) => {
  const colorClasses = {
    green: 'border-green-500',
    red: 'border-red-500',
    gray: 'border-gray-500',
  };
  return (
    <div
      className={`bg-[#1e2332] p-3 rounded-lg border-2 ${
        colorClasses[data.color]
      } w-40`}
    >
      <div className="font-bold text-white text-sm">{data.title}</div>
      <div className="text-gray-400 text-xs mt-1">{data.sub}</div>
    </div>
  );
};

const nodeTypes = { custom: CustomNode };

const FlowChart = () => {
  const [nodes, setNodes, onNodesChange] = useNodesState(initialNodes);
  const [edges, setEdges, onEdgesChange] = useEdgesState(initialEdges);

  return (
    <div className="w-full h-full bg-gray-900/50 border border-gray-700 rounded-2xl flex-grow relative">
      <ReactFlow
        nodes={nodes}
        edges={edges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        nodeTypes={nodeTypes}
        fitView
      >
        <Background color="#4b5563" gap={16} />
        <Controls
          showInteractive={false}
          className="[&>button]:bg-[#1e2332] [&>button]:border-gray-600 [&_path]:fill-white"
        />
        <MiniMap
          nodeColor={(n) => {
            if (n.data.color === 'green') return '#22c55e';
            if (n.data.color === 'red') return '#ef4444';
            return '#6b7280';
          }}
        />
      </ReactFlow>
    </div>
  );
};

// --- Main App Component ---

export default function Example3() {
  const [activeTab, setActiveTab] = useState('Hub & Spoke');
  const TABS = ['Hub & Spoke', 'Concentric Rings', 'Galaxy', 'Flow Chart'];

  const renderActiveChart = () => {
    switch (activeTab) {
      case 'Hub & Spoke':
        return <HubAndSpokeChart />;
      case 'Concentric Rings':
        return <ConcentricRingsChart />;
      case 'Galaxy':
        return <GalaxyChart />;
      case 'Flow Chart':
        return <FlowChart />;
      default:
        return null;
    }
  };

  return (
    <div className="bg-[#0d111c] text-white min-h-screen font-sans p-4 sm:p-6 lg:p-8">
      <header className="flex flex-col sm:flex-row justify-between items-center pb-6 border-b border-gray-800">
        <div className="flex items-center gap-4">
          <div className="w-10 h-10 bg-purple-600 rounded-full flex items-center justify-center font-bold text-xl">
            O
          </div>
          <span className="text-xl font-semibold">ORION</span>
        </div>
        <div className="relative bg-[#1e2332] border border-gray-700 rounded-full p-2 mt-4 sm:mt-0">
          <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none">
            <SearchIcon className="h-5 w-5 text-gray-500" />
          </div>
          <input
            type="text"
            placeholder="Search..."
            className="bg-transparent pl-8 pr-4 py-1 text-white placeholder-gray-500 focus:outline-none"
          />
        </div>
        <nav className="flex items-center gap-4 border border-gray-700 rounded-full p-1 bg-[#1e2332] mt-4 sm:mt-0">
          {TABS.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-4 py-1.5 text-sm rounded-full transition-colors ${
                activeTab === tab
                  ? 'bg-gray-600/50 text-white'
                  : 'text-gray-400 hover:bg-gray-700/50'
              }`}
            >
              {tab}
            </button>
          ))}
        </nav>
        <div className="flex items-center gap-4 mt-4 sm:mt-0">
          <UserIcon className="h-6 w-6 text-gray-400 hover:text-white cursor-pointer" />
          <SettingsIcon className="h-6 w-6 text-gray-400 hover:text-white cursor-pointer" />
        </div>
      </header>

      <main className="flex flex-col lg:flex-row gap-8 mt-8">
        <SidebarStats />
        <div className="flex-grow min-h-[60vh] lg:min-h-0 flex">
          {renderActiveChart()}
        </div>
      </main>

      <footer className="text-center text-gray-600 text-xs mt-8 pb-4">
        ORION DATA VISUALISATION © 2025
      </footer>
    </div>
  );
}
