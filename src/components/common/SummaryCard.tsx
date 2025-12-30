'use client';

import React from 'react';
import { Card } from 'react-bootstrap';
import { IconType } from 'react-icons';

interface SummaryCardProps {
  title: string;
  value: number;
  icon: IconType;
  color?: string;
  onClick?: () => void;
}

const SummaryCard: React.FC<SummaryCardProps> = ({ title, value, icon: Icon, color = '#0d6efd', onClick }) => {
  return (
    <Card
      className="shadow-sm border-0 cursor-pointer h-100"
      onClick={onClick}
      style={{ borderLeft: `4px solid ${color}` }}
    >
      <Card.Body className="d-flex align-items-center justify-content-between">
        <div>
          <div className="text-muted small text-uppercase fw-semibold mb-1">{title}</div>
          <div className="h5 fw-bold mb-0">{value}</div>
        </div>
        <Icon size={32} color={color} />
      </Card.Body>
    </Card>
  );
};

export default SummaryCard;
