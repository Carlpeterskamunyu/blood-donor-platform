import { Table } from 'antd';
import { getLeaderboard } from '../api/functions';
import { useEffect, useState } from 'react';

const columns = [
  {
    title: 'Rank',
    key: 'rank',
    width: 70,
    render: (_, __, index) => (
      <span style={{ fontWeight: 700, color: index < 3 ? 'var(--lf-crimson)' : 'var(--lf-navy)' }}>
        #{index + 1}
      </span>
    ),
  },
  {
    title: 'Username',
    dataIndex: 'username',
    key: 'username',
    render: (text) => <strong style={{ color: 'var(--lf-navy)' }}>{text}</strong>,
  },
  {
    title: 'Donations',
    dataIndex: 'times_donated',
    key: 'donations',
    render: (v) => <span className="lf-type-chip">{v}</span>,
  },
  {
    title: 'Experience',
    dataIndex: 'experience',
    key: 'experience',
  },
];

const Leaderboard = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getLeaderboard()
      .then(setData)
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  return (
    <Table columns={columns} dataSource={data} rowKey="username" loading={loading} pagination={{ pageSize: 10 }} />
  );
};

export default Leaderboard;
