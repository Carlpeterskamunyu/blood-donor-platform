import React, { useState } from 'react';
import { Form, Input, Button, Select, message } from 'antd';
import { UserOutlined, LockOutlined, MailOutlined, HeartOutlined } from '@ant-design/icons';
import { useHistory } from 'react-router-dom';
import { createUser, login } from '../api/functions';
import { useLanguage } from '../i18n/LanguageContext';
import AuthLayout from './AuthLayout';

const BLOOD_TYPES = ['O+', 'O-', 'A+', 'A-', 'B+', 'B-', 'AB+', 'AB-'];

const RegistrationPage = () => {
  const [form] = Form.useForm();
  const [loading, setLoading] = useState(false);
  const history = useHistory();
  const { t } = useLanguage();

  const onFinish = async (values) => {
    setLoading(true);
    try {
      await createUser(values.username, values.email, values.password, values.blood_type);
      await login(values.username, values.password);
      message.success('Account created! Welcome to LifeFlow.');
      history.push('/');
    } catch (err) {
      const detail = err.response?.data;
      const msg = typeof detail === 'object'
        ? Object.values(detail).flat().join(' ')
        : 'Registration failed. Username may already exist.';
      message.error(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthLayout
      title={t.nav.register}
      subtitle="Join LifeFlow and start your donation journey today."
      perks={[
        'Track liters contributed & lives saved',
        'Earn badges at 1st, 5th & 10th donations',
        'Get urgent alerts when your type is needed',
      ]}
      footerText="Already have an account?"
      footerLink="/login"
      footerLinkLabel={t.nav.login}
    >
      <Form
        form={form}
        name="register"
        layout="vertical"
        className="lf-auth-form"
        onFinish={onFinish}
        requiredMark={false}
        initialValues={{ blood_type: 'O+' }}
      >
        <Form.Item
          name="username"
          label="Username"
          rules={[
            { required: true, message: 'Please choose a username' },
            { min: 3, message: 'At least 3 characters' },
            { max: 20, message: 'Maximum 20 characters' },
          ]}
        >
          <Input prefix={<UserOutlined />} placeholder="Username" size="large" />
        </Form.Item>

        <Form.Item
          name="email"
          label="Email"
          rules={[
            { required: true, message: 'Please enter your email' },
            { type: 'email', message: 'Enter a valid email address' },
          ]}
        >
          <Input prefix={<MailOutlined />} placeholder="you@example.com" size="large" />
        </Form.Item>

        <Form.Item
          name="blood_type"
          label="Blood Type"
          rules={[{ required: true, message: 'Please select your blood type' }]}
        >
          <Select
            size="large"
            suffixIcon={<HeartOutlined />}
            options={BLOOD_TYPES.map((bt) => ({ value: bt, label: bt }))}
          />
        </Form.Item>

        <Form.Item
          name="password"
          label="Password"
          rules={[
            { required: true, message: 'Please create a password' },
            { min: 6, message: 'At least 6 characters' },
          ]}
          hasFeedback
        >
          <Input.Password prefix={<LockOutlined />} placeholder="Password" size="large" />
        </Form.Item>

        <Form.Item
          name="confirm"
          label="Confirm Password"
          dependencies={['password']}
          hasFeedback
          rules={[
            { required: true, message: 'Please confirm your password' },
            ({ getFieldValue }) => ({
              validator(_, value) {
                if (!value || getFieldValue('password') === value) {
                  return Promise.resolve();
                }
                return Promise.reject(new Error('Passwords do not match'));
              },
            }),
          ]}
        >
          <Input.Password prefix={<LockOutlined />} placeholder="Confirm password" size="large" />
        </Form.Item>

        <Form.Item>
          <Button
            type="primary"
            htmlType="submit"
            loading={loading}
            className="lf-auth-submit lf-btn-primary"
            size="large"
          >
            {t.nav.register}
          </Button>
        </Form.Item>
      </Form>
    </AuthLayout>
  );
};

export default RegistrationPage;
