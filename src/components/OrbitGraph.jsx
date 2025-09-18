import React, { useEffect, useRef, useState } from 'react';
import ForceGraph2D from 'react-force-graph-2d';
import { motion } from 'framer-motion';

export default function OrbitGraph() {
  const graphRef = useRef();
  const [graphData, setGraphData] = useState({ nodes: [], links: [] });

  // Initial graph data
  useEffect(() => {
    const centerNode = { id: 'Center', value: 87, fx: 0, fy: 0 }; // Center fixed node

    // Create satellite nodes
    const satellites = Array.from({ length: 8 }, (_, i) => ({
      id: `$${(Math.random() * 15000 + 5000).toFixed(0)}`,
      angle: (i / 8) * 2 * Math.PI, // Evenly spaced angles
      radius: 150, // Distance from center
    }));

    const links = satellites.map((sat) => ({
      source: 'Center',
      target: sat.id,
    }));

    setGraphData({
      nodes: [centerNode, ...satellites],
      links,
    });
  }, []);

  // Orbit animation using requestAnimationFrame
  useEffect(() => {
    const animate = () => {
      setGraphData((data) => {
        const updatedNodes = data.nodes.map((node) => {
          if (node.id === 'Center') return node;

          const speed = 0.005; // Orbit speed
          const newAngle = (node.angle || 0) + speed;

          return {
            ...node,
            angle: newAngle,
            x: Math.cos(newAngle) * node.radius,
            y: Math.sin(newAngle) * node.radius,
          };
        });

        return { ...data, nodes: updatedNodes };
      });

      requestAnimationFrame(animate);
    };

    animate();
  }, []);

  return (
    <div className="w-full h-[600px] bg-black rounded-xl border border-gray-800 relative">
      <ForceGraph2D
        ref={graphRef}
        graphData={graphData}
        backgroundColor="#0B0E14"
        cooldownTicks={0} // disables default physics
        d3VelocityDecay={0} // keep fixed positions
        linkColor={() => 'rgba(255,255,255,0.3)'}
        nodeCanvasObject={(node, ctx) => {
          // Center Node
          if (node.id === 'Center') {
            ctx.beginPath();
            ctx.arc(node.x, node.y, 25, 0, 2 * Math.PI, false);
            ctx.fillStyle = '#6A00FF';
            ctx.shadowColor = '#6A00FF';
            ctx.shadowBlur = 20;
            ctx.fill();

            ctx.fillStyle = '#fff';
            ctx.font = 'bold 14px Inter';
            ctx.textAlign = 'center';
            ctx.fillText(node.value, node.x, node.y + 5);
            return;
          }

          // Satellite Nodes
          ctx.beginPath();
          ctx.arc(node.x, node.y, 15, 0, 2 * Math.PI, false);
          ctx.fillStyle = '#1F1F2E';
          ctx.shadowColor = '#6A00FF';
          ctx.shadowBlur = 10;
          ctx.fill();

          ctx.fillStyle = '#fff';
          ctx.font = '12px Inter';
          ctx.textAlign = 'center';
          ctx.fillText(node.id, node.x, node.y + 4);
        }}
      />

      {/* Overlay Title */}
      <motion.div
        className="absolute top-4 left-4 text-white text-lg font-bold"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
      >
        Orbit A Level Progression
      </motion.div>
    </div>
  );
}
