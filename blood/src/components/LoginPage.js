import React, { useState } from 'react';
import { Form, Input, Button, message } from 'antd';
import { UserOutlined, LockOutlined } from '@ant-design/icons';
import { useHistory } from 'react-router-dom';
import { login } from '../api/functions';
import { useLanguage } from '../i18n/LanguageContext';
import AuthLayout from './AuthLayout';

const LoginPage = () => {
  const [form] = Form.useForm();
  const [loading, setLoading] = useState(false);
  const history = useHistory();
  const { t } = useLanguage();

  const onFinish = async (values) => {
    setLoading(true);
    try {
      const success = await login(values.username, values.password);
      if (success) {
        message.success('Welcome back!');
        history.push('/');
      } else {
        message.error('Invalid username or password.');
      }
    } catch {
      message.error('Login failed. Please check your credentials.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthLayout
      title={t.nav.login}
      subtitle="Sign in to track donations, earn badges, and save lives."
      perks={[
        'Personal impact dashboard',
        'Digital donor card & milestones',
        'Smart eligibility reminders',
      ]}
      footerText="Don't have an account?"
      footerLink="/register"
      footerLinkLabel={t.nav.register}
    >
      <Form
        form={form}
        name="login"
        layout="vertical"
        className="lf-auth-form"
        onFinish={onFinish}
        requiredMark={false}
      >
        <Form.Item
          name="username"
          label="Username"
          rules={[{ required: true, message: 'Please enter your username' }]}
        >
          <Input prefix={<UserOutlined />} placeholder="Username" size="large" />
        </Form.Item>

        <Form.Item
          name="password"
          label="Password"
          rules={[{ required: true, message: 'Please enter your password' }]}
        >
          <Input.Password prefix={<LockOutlined />} placeholder="Password" size="large" />
        </Form.Item>

        <Form.Item>
          <Button
            type="primary"
            htmlType="submit"
            loading={loading}
            className="lf-auth-submit lf-btn-primary"
            size="large"
          >
            {t.nav.login}
          </Button>
        </Form.Item>
      </Form>
    </AuthLayout>
  );
};

export default LoginPage;
