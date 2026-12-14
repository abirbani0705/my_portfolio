import React, { useState } from "react";

const NODES = [
  {
    id: "router",
    label: "GNS3 Router",
    sub: "ACLs + Routing",
    x: 92,
    y: 78,
    fill: "#FFE56B",
    details:
      "Core GNS3 router enforcing inter-VLAN routing, ingress/egress ACL policies, and perimeter traffic segmentation.",
    metrics: "3 VLANs · ACL Rules Active",
  },
  {
    id: "vpn",
    label: "IPsec VPN",
    sub: "Encrypted Tunnel",
    x: 260,
    y: 48,
    fill: "#F8C7E5",
    details:
      "Site-to-site IPsec VPN tunnel securing administrative and inter-node traffic across untrusted links.",
    metrics: "IKEv2 / ESP · Encrypted",
  },
  {
    id: "switches",
    label: "VLAN Switches",
    sub: "L2 Segmentation",
    x: 260,
    y: 144,
    fill: "#38CBE8",
    details:
      "Segmented L2 switching separating user, application, database, and supervision subnets via dedicated VLAN trunks.",
    metrics: "VLAN 10 / 20 / 30",
  },
  {
    id: "services",
    label: "Ubuntu Services",
    sub: "MySQL + NFS",
    x: 428,
    y: 78,
    fill: "#FFB2C9",
    details:
      "VMware Ubuntu Linux hosts running a remote MySQL database server, NFS shared storage, and hardened user/permission rules.",
    metrics: "MySQL :3306 · NFSv4",
  },
  {
    id: "monitor",
    label: "Prometheus + Grafana",
    sub: "Observability",
    x: 428,
    y: 176,
    fill: "#FFF2A6",
    details:
      "Centralized monitoring scraping Linux Node Exporters and service availability into live Grafana visualization dashboards.",
    metrics: "Scrape 15s · Dashboards",
  },
];

const LINKS = [
  { from: "router", to: "vpn", label: "IPsec" },
  { from: "router", to: "switches", label: "802.1Q Trunk" },
  { from: "vpn", to: "services", label: "Secure Tunnel" },
  { from: "switches", to: "services", label: "VLAN 20" },
  { from: "switches", to: "monitor", label: "VLAN 30" },
  { from: "services", to: "monitor", label: "Metrics" },
];

export default function NetworkTopologyIllustration() {
  const [selectedId, setSelectedId] = useState("monitor");
  const selected = NODES.find((n) => n.id === selectedId) || NODES[0];

  const getNode = (id) => NODES.find((n) => n.id === id);

  return (
    <div className="topology-wrap">
      <div className="topology-bar">
        <span className="mono-badge">GNS3 + VMWARE TOPOLOGY SIMULATOR</span>
        <span className="topology-hint">Click a node to inspect</span>
      </div>

      <svg
        viewBox="0 0 520 226"
        className="topology-svg"
        role="group"
        aria-label="Interactive network infrastructure topology diagram"
      >
        <defs>
          <pattern id="topo-grid" width="20" height="20" patternUnits="userSpaceOnUse">
            <path
              d="M 20 0 L 0 0 0 20"
              fill="none"
              stroke="#292019"
              strokeWidth="0.6"
              strokeOpacity="0.1"
            />
          </pattern>
        </defs>

        <rect x="0" y="0" width="520" height="226" rx="14" fill="#FFFDF4" />
        <rect x="0" y="0" width="520" height="226" rx="14" fill="url(#topo-grid)" />

        {/* Connection lines */}
        {LINKS.map((link) => {
          const a = getNode(link.from);
          const b = getNode(link.to);
          const isHighlighted = link.from === selectedId || link.to === selectedId;
          return (
            <g key={`${link.from}-${link.to}`}>
              <line
                x1={a.x}
                y1={a.y}
                x2={b.x}
                y2={b.y}
                stroke={isHighlighted ? "#F04420" : "#292019"}
                strokeWidth={isHighlighted ? "2.6" : "1.6"}
                strokeDasharray={link.from === "vpn" || link.to === "vpn" ? "5 4" : undefined}
                strokeOpacity={isHighlighted ? 1 : 0.45}
              />
            </g>
          );
        })}

        {/* Animated packet along active link */}
        {(() => {
          const activeLink =
            LINKS.find((l) => l.from === selectedId || l.to === selectedId) || LINKS[0];
          const a = getNode(activeLink.from);
          const b = getNode(activeLink.to);
          return (
            <circle r="4.5" fill="#F04420" className="topo-packet">
              <animateMotion
                dur="1.8s"
                repeatCount="indefinite"
                path={`M${a.x},${a.y} L${b.x},${b.y}`}
              />
            </circle>
          );
        })()}

        {/* Nodes */}
        {NODES.map((node) => {
          const isSelected = node.id === selectedId;
          return (
            <g
              key={node.id}
              transform={`translate(${node.x - 66}, ${node.y - 25})`}
              className={`topo-node ${isSelected ? "is-selected" : ""}`}
              tabIndex={0}
              role="button"
              aria-pressed={isSelected}
              aria-label={`${node.label}: ${node.sub}`}
              onClick={() => setSelectedId(node.id)}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  setSelectedId(node.id);
                }
              }}
            >
              <rect
                x="3"
                y="3"
                width="132"
                height="50"
                rx="10"
                fill={isSelected ? "#F04420" : "#292019"}
              />
              <rect
                x="0"
                y="0"
                width="132"
                height="50"
                rx="10"
                fill={node.fill}
                stroke="#292019"
                strokeWidth={isSelected ? "2.8" : "2"}
              />
              <text
                x="66"
                y="21"
                textAnchor="middle"
                fontFamily="DM Sans, sans-serif"
                fontSize="11.5"
                fontWeight="700"
                fill="#292019"
              >
                {node.label}
              </text>
              <text
                x="66"
                y="37"
                textAnchor="middle"
                fontFamily="JetBrains Mono, monospace"
                fontSize="9.5"
                fill="#5A4A3E"
              >
                {node.sub}
              </text>
            </g>
          );
        })}
      </svg>

      <div className="topology-inspector" aria-live="polite">
        <div className="topology-inspector-head">
          <strong>{selected.label}</strong>
          <span className="mono-chip">{selected.metrics}</span>
        </div>
        <p>{selected.details}</p>
      </div>
    </div>
  );
}
