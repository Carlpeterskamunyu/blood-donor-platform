import React, { useState, useEffect } from 'react';
import { Form, DatePicker, TimePicker, Button, Select, Alert, message } from 'antd';
import { Link } from 'react-router-dom';
import Cookies from 'universal-cookie';
import { createAppointment, getBloodCenters } from '../api/functions';

const { Option } = Select;
const cookies = new Cookies();

const formItemLayout = {
  labelCol: { xs: { span: 24 }, sm: { span: 8 } },
  wrapperCol: { xs: { span: 24 }, sm: { span: 16 } },
};

const TimeRelatedForm = ({ onBooked }) => {
  const [form] = Form.useForm();
  const [loading, setLoading] = useState(false);
  const [centers, setCenters] = useState([]);
  const isLoggedIn = !!cookies.get('Authorization');

  useEffect(() => {
    getBloodCenters()
      .then((data) => setCenters(data))
      .catch(() => message.error('Could not load blood centres. Is the backend running?'));
  }, []);

  const onFinish = async (fieldsValue) => {
    if (!isLoggedIn) {
      message.warning('Please log in to book an appointment.');
      return;
    }
    setLoading(true);
    try {
      const dateStr = fieldsValue['date-picker'].format('YYYY-MM-DD');
      const timeStr = fieldsValue['time-picker'].format('HH:mm:ss');
      const start = `${dateStr}T${timeStr}`;
      await createAppointment(true, start, start, fieldsValue.donation, fieldsValue.clinic);
      message.success('Appointment booked and saved to your profile!');
      form.resetFields();
      onBooked?.();
    } catch (err) {
      const detail = err.response?.data;
      const msg = typeof detail === 'object'
        ? Object.values(detail).flat().join(' ')
        : 'Could not book appointment. Please log in and try again.';
      message.error(msg);
    } finally {
      setLoading(false);
    }
  };

  if (!isLoggedIn) {
    return (
      <Alert
        type="info"
        showIcon
        message="Log in required"
        description={<>You must <Link to="/login">log in</Link> or <Link to="/register">register</Link> before booking an appointment.</>}
      />
    );
  }

  return (
    <Form form={form} name="appointment_booking" {...formItemLayout} onFinish={onFinish}>
      <Form.Item name="clinic" label="Blood Centre" rules={[{ required: true, message: 'Select a centre' }]}>
        <Select placeholder="Select a blood centre in Kenya" loading={!centers.length}>
          {centers.map((c) => (
            <Option key={c.id} value={c.name}>{c.name}</Option>
          ))}
        </Select>
      </Form.Item>
      <Form.Item name="donation" label="Donation Type" rules={[{ required: true, message: 'Select type' }]}>
        <Select placeholder="Select donation type">
          <Option value="BLD">Whole Blood</Option>
          <Option value="PLS">Plasma</Option>
        </Select>
      </Form.Item>
      <Form.Item
        name="date-picker"
        label="Date"
        rules={[{ required: true, message: 'Select a date' }]}
      >
        <DatePicker style={{ width: '100%' }} />
      </Form.Item>
      <Form.Item
        name="time-picker"
        label="Time"
        rules={[{ required: true, message: 'Select a time' }]}
      >
        <TimePicker style={{ width: '100%' }} format="HH:mm" />
      </Form.Item>
      <Form.Item wrapperCol={{ xs: { span: 24, offset: 0 }, sm: { span: 16, offset: 8 } }}>
        <Button type="primary" htmlType="submit" loading={loading} className="lf-btn-primary">
          Book Appointment
        </Button>
      </Form.Item>
    </Form>
  );
};

export default TimeRelatedForm;
