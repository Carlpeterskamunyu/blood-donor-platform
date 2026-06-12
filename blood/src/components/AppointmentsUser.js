import { Table, Tag } from 'antd';
import { getAppointmentsByUser } from '../api/functions';
import { useEffect, useState } from 'react';

const formatDateTime = (iso) => {
  if (!iso) return '—';
  return new Date(iso).toLocaleString('en-KE', { dateStyle: 'medium', timeStyle: 'short' });
};

const columns = [
  {
    title: 'Centre',
    dataIndex: 'center_name',
    key: 'center_name',
  },
  {
    title: 'Start',
    dataIndex: 'start_time',
    key: 'start_time',
    render: formatDateTime,
  },
  {
    title: 'Type',
    dataIndex: 'donation_type',
    key: 'donation_type',
    render: (t) => <Tag color={t === 'PLS' ? 'gold' : 'red'}>{t === 'PLS' ? 'Plasma' : 'Blood'}</Tag>,
  },
  {
    title: 'Status',
    dataIndex: 'status',
    key: 'status',
  },
];

const AppointmentsUser = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getAppointmentsByUser()
      .then(setData)
      .catch(() => setData([]))
      .finally(() => setLoading(false));
  }, []);

  return (
    <Table
      columns={columns}
      dataSource={data}
      rowKey="id"
      loading={loading}
      locale={{ emptyText: 'No appointments scheduled.' }}
      pagination={false}
    />
  );
};

export default AppointmentsUser;
