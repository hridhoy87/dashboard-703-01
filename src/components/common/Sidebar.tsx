'use client';

import { useState } from 'react';
import { Nav } from 'react-bootstrap';
import {
  House,
  Truck,
  Tools,
  Archive,
  QuestionCircle,
  ChevronLeft,
  ChevronRight
} from 'react-bootstrap-icons';

import React from 'react';

import { GiPistolGun } from 'react-icons/gi';
import { FaCarSide, FaTruckMonster, FaBinoculars } from 'react-icons/fa';
import { MdHelp } from 'react-icons/md';

interface SidebarProps {
  onSelect: (section: string) => void;
  activeSection: string;
}

const Sidebar = ({ onSelect, activeSection }: SidebarProps) => {
  const [collapsed, setCollapsed] = useState(false);

  const navItems = [
    { label: 'Dashboard', icon: <House />, key: 'dashboard' },
    { label: 'Hy Veh', icon: <FaTruckMonster />, key: 'hy-veh' },
    { label: 'Lt Veh', icon: <FaCarSide />, key: 'lt-veh' },
    { label: 'Small Arms', icon: <GiPistolGun />, key: 'small-arms' },
    { label: 'FCI', icon: <FaBinoculars />, key: 'fci' },
    { label: 'Others', icon: <Archive />, key: 'others' },
    { label: 'Help', icon: <MdHelp />, key: 'help' },
  ];

  return (
    <div
      className={`bg-primary text-white d-flex flex-column justify-between transition-all`}
      style={{
        width: collapsed ? '60px' : '240px',
        minHeight: '100vh',
        transition: 'width 0.3s ease',
      }}
    >
      {/* Top Section */}
      <div className="p-3">
        <div className="d-flex justify-content-between align-items-center mb-4">
          {!collapsed && <h5 className="mb-0">703 Med Wksp</h5>}
          <div
            role="button"
            className="text-white"
            onClick={() => setCollapsed(!collapsed)}
            title={collapsed ? 'Expand' : 'Collapse'}
          >
            {collapsed ? <ChevronRight /> : <ChevronLeft />}
          </div>
        </div>

        <Nav className="flex-column gap-1">
          {navItems.map(({ label, icon, key }) => {
            const isActive = activeSection === key;
            return (
              <Nav.Link
                key={key}
                onClick={() => onSelect(key)}
                className={`d-flex align-items-center gap-2 text-white ${
                  isActive ? 'fw-bold bg-dark rounded px-2' : ''
                }`}
                style={{ cursor: 'pointer', whiteSpace: 'nowrap' }}
              >
                {icon}
                {!collapsed && <span>{label}</span>}
              </Nav.Link>
            );
          })}
        </Nav>
      </div>

      {/* Bottom Spacer */}
      <div className="text-center text-white small mb-3">
        {!collapsed && '© 2025 Workshop'}
      </div>
    </div>
  );
};

export default Sidebar;
