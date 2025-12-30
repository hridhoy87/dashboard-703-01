
'use client';

import React, { useState } from 'react';
import { Table } from 'react-bootstrap';
import { FaSort, FaSortUp, FaSortDown } from 'react-icons/fa';
import * as XLSX from 'xlsx';
import { saveAs } from 'file-saver';

interface TableProps {
  columns: { key: string; label: string }[];
  data: Record<string, any>[];
  onDetails?: (row: Record<string, any>) => void;
  onDone?: (row: Record<string, any>) => void;
  onEdit?: (row: Record<string, any>) => void;
  onUnrepairable?: (row: Record<string, any>) => void;
}

const CustomTable: React.FC<TableProps> = ({
  columns,
  data,
  onDetails,
  onDone,
  onEdit,
  onUnrepairable,
}) => {
  const [activeRowIndex, setActiveRowIndex] = useState<number | null>(null);
  const [sortKey, setSortKey] = useState<string>('');
  const [ascending, setAscending] = useState(true);

  const visibleColumns = columns.filter(col => col.key !== 'id');

  const handleRowClick = (index: number) => {
    setActiveRowIndex(index === activeRowIndex ? null : index);
  };

  const handleSort = (key: string) => {
    if (key === sortKey) setAscending(!ascending);
    else {
      setSortKey(key);
      setAscending(true);
    }
  };

  const sortedData = [...data].sort((a, b) => {
    if (!sortKey) return 0;
    const aVal = a[sortKey];
    const bVal = b[sortKey];
    return ascending
      ? String(aVal).localeCompare(String(bVal))
      : String(bVal).localeCompare(String(aVal));
  });

  const exportToCSV = () => {
    const header = visibleColumns.map(col => col.label).join(',');
    const body = sortedData
      .map(row =>
        visibleColumns.map(col => `"${(row[col.key] ?? '').toString().replace(/"/g, '""')}"`).join(',')
      )
      .join('\n');

    const csvContent = `${header}\n${body}`;
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    saveAs(blob, 'table_export.csv');
  };

  const exportToExcel = () => {
    const exportData = sortedData.map(row =>
      Object.fromEntries(visibleColumns.map(col => [col.label, row[col.key]]))
    );

    const worksheet = XLSX.utils.json_to_sheet(exportData);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, 'Sheet1');

    const excelBuffer = XLSX.write(workbook, { bookType: 'xlsx', type: 'array' });
    const blob = new Blob([excelBuffer], { type: 'application/octet-stream' });
    saveAs(blob, 'table_export.xlsx');
  };

  return (
    <div className="table-responsive d-print-table">
      <div className="d-flex justify-content-end gap-2 mb-2 d-print-none">
        <button className="btn btn-outline-secondary btn-sm" onClick={() => window.print()}>
          🖨️ Print
        </button>
        <button className="btn btn-outline-success btn-sm" onClick={exportToCSV}>
          📄 Export CSV
        </button>
        <button className="btn btn-outline-primary btn-sm" onClick={exportToExcel}>
          📊 Export Excel
        </button>
      </div>

      <Table striped bordered hover size="sm" className="align-middle text-center">
        <thead className="table-dark">
          <tr>
            {visibleColumns.map((col, idx) => (
              <th key={idx} className="text-uppercase" onClick={() => handleSort(col.key)} style={{ cursor: 'pointer' }}>
                {col.label}
                {' '}
                {sortKey === col.key ? (ascending ? <FaSortUp /> : <FaSortDown />) : <FaSort className="text-muted" />}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {sortedData.map((row, rowIndex) => (
            <React.Fragment key={rowIndex}>
              <tr onClick={() => handleRowClick(rowIndex)} style={{ cursor: 'pointer' }}>
                {visibleColumns.map((col, i) => (
                  <td key={i}>{row[col.key] ?? ''}</td>
                ))}
              </tr>
              {activeRowIndex === rowIndex && (
                <tr>
                  <td colSpan={visibleColumns.length}>
                    <div className="d-flex gap-2 justify-content-center py-2">
                      <button className="btn btn-sm btn-outline-info" onClick={() => onDetails?.(row)}>Details</button>
                      <button className="btn btn-sm btn-success" onClick={() => onDone?.(row)}>Done</button>
                      <button className="btn btn-sm btn-warning" onClick={() => onEdit?.(row)}>Edit</button>
                      <button className="btn btn-sm btn-danger" onClick={() => onUnrepairable?.(row)}>Unrepairable</button>
                    </div>
                  </td>
                </tr>
              )}
            </React.Fragment>
          ))}
        </tbody>
      </Table>
    </div>
  );
};

export default CustomTable;
