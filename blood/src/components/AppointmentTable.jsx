import { Table, Tag, Button, Space, message } from 'antd';
import { useEffect, useState, useCallback } from 'react';
import { deleteAppointment, getAppointmentsByUser } from '../api/functions';

const formatDateTime = (iso) => {
  if (!iso) return '—';
  const d = new Date(iso);
  return d.toLocaleString('en-KE', { dateStyle: 'medium', timeStyle: 'short' });
};

const AppointmentTable = ({ refreshKey = 0 }) => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const response = await getAppointmentsByUser();
      setData(response);
    } catch {
      setData([]);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load, refreshKey]);

  const handleDelete = async (id) => {
    try {
      await deleteAppointment(id);
      message.success('Appointment cancelled.');
      load();
    } catch {
      message.error('Could not cancel appointment.');
    }
  };

  const columns = [
    {
      title: 'Blood Centre',
      dataIndex: 'center_name',
      key: 'center_name',
    },
    {
      title: 'Date & Time',
      dataIndex: 'start_time',
      key: 'start_time',
      render: (v) => formatDateTime(v),
    },
    {
      title: 'Type',
      dataIndex: 'donation_type',
      key: 'donation_type',
      render: (text) => (
        <Tag color={text === 'PLS' ? 'gold' : 'red'}>
          {text === 'PLS' ? 'Plasma' : 'Whole Blood'}
        </Tag>
      ),
    },
    {
      title: 'Status',
      dataIndex: 'status',
      key: 'status',
      render: (s) => <Tag>{s || 'scheduled'}</Tag>,
    },
    {
      title: 'Action',
      key: 'action',
      render: (_, record) => (
        <Space>
          <Button danger size="small" onClick={() => handleDelete(record.id)}>
            Cancel
          </Button>
        </Space>
      ),
    },
  ];

  return (
    <Table
      columns={columns}
      dataSource={data}
      rowKey="id"
      loading={loading}
      locale={{ emptyText: 'No appointments yet — book one above.' }}
      pagination={false}
    />
  );
};

export default AppointmentTable;
