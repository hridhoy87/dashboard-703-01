'use client';

import { useEffect, useState } from 'react';
import { Container, Row, Col, Spinner, Modal } from 'react-bootstrap';
import { FaCar, FaTruck, FaBinoculars, FaToolbox, FaTable } from 'react-icons/fa';
import { FaGun } from 'react-icons/fa6';
import SummaryCard from '@/components/common/SummaryCard';
import Table from '@/components/common/Table';
import { fetchDashboardData } from '@/lib/utils/fetchDashboardData';
import { IconType } from 'react-icons';
import { columnMap } from '@/lib/utils/tableConfig';

export default function DashboardPage() {
  const [data, setData] = useState<Record<string, any[]>>({});
  const [loading, setLoading] = useState(true);
  const [selectedTable, setSelectedTable] = useState('');
  const [selectedRow, setSelectedRow] = useState<any | null>(null);
  const [modalVisible, setModalVisible] = useState(false);

  const iconMap: Record<string, IconType> = {
    'lt-veh': FaCar,
    'hy-veh': FaTruck,
    'wpn': FaGun,
    'fci': FaBinoculars,
    'others': FaToolbox,
    default: FaTable,
  };

  useEffect(() => {
    const loadData = async () => {
      const fetched = await fetchDashboardData();
      setData(fetched);
      setLoading(false);
    };
    loadData();
  }, []);

  const handleDetailsClick = (table: string, row: any) => {
    setSelectedTable(table);
    setSelectedRow(row);
    setModalVisible(true);
  };

  const handleModalClose = () => {
    setModalVisible(false);
    setSelectedRow(null);
  };

  const handleDone = (row: any) => console.log('✅ Done:', row);
  const handleEdit = (row: any) => console.log('✏️ Edit:', row);
  const handleUnrepairable = (row: any) => console.log('❌ Unrepairable:', row);

  if (loading) {
    return (
      <Container className="d-flex justify-content-center align-items-center" style={{ height: '80vh' }}>
        <Spinner animation="border" variant="primary" />
      </Container>
    );
  }

  return (
    <Container fluid className="px-4 py-3">
      {/* Summary Cards */}
      <Row className="mb-4">
        {Object.entries(data).map(([table, rows]) => (
          <Col key={table} md={4} className="mb-3">
            <SummaryCard
              title={table}
              value={rows.length}
              icon={iconMap[table] || iconMap.default}
              color="#0d6efd"
              onClick={() => {
                const el = document.getElementById(`table-${table}`);
                if (el) el.scrollIntoView({ behavior: 'smooth' });
              }}
            />
          </Col>
        ))}
      </Row>

      {/* Tables */}
      {Object.entries(data).map(([table, rows]) =>
        rows.length > 0 ? (
          <Row key={table} className="mb-5" id={`table-${table}`}>
            <Col>
              <h5 className="text-uppercase fw-semibold mb-2">{table.replace('-', ' ')}</h5>
              <Table
                columns={columnMap[table]}
                data={rows}
                onDetails={(row) => handleDetailsClick(table, row)}
                onDone={handleDone}
                onEdit={handleEdit}
                onUnrepairable={handleUnrepairable}
              />
            </Col>
          </Row>
        ) : null
      )}

      {/* Modal */}
      <Modal show={modalVisible} onHide={handleModalClose} size="lg" centered>
        <Modal.Header closeButton>
          <Modal.Title>{selectedTable.toUpperCase()} Details</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <h5 className="text-uppercase fw-semibold mb-2">
            {selectedTable.replace('-', ' ')}
          </h5>
          {selectedRow && (
            <Table
              columns={columnMap[selectedTable]}
              data={[selectedRow]}
              onDetails={(row) => handleDetailsClick(selectedTable, row)}
              onDone={handleDone}
              onEdit={handleEdit}
              onUnrepairable={handleUnrepairable}
            />
          )}
        </Modal.Body>
      </Modal>
    </Container>
  );
}
