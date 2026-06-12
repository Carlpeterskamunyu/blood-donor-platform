import React, { useState } from 'react';
import { Form, Input, Button, Select, message, Row, Col } from 'antd';
import { MailOutlined, PhoneOutlined, EnvironmentOutlined, SendOutlined } from '@ant-design/icons';
import { useLanguage } from '../i18n/LanguageContext';
import { PageHero, SectionHeader } from '../components/layout';
import { KENYA } from '../constants/kenya';
import { submitContactMessage } from '../api/functions';

const { TextArea } = Input;

function ContactUs() {
  const { t } = useLanguage();
  const [form] = Form.useForm();
  const [loading, setLoading] = useState(false);

  const onFinish = async (values) => {
    setLoading(true);
    try {
      await submitContactMessage(values);
      message.success(t.contact.success);
      form.resetFields();
    } catch (err) {
      const detail = err.response?.data;
      const msg = typeof detail === 'object'
        ? Object.values(detail).flat().join(' ')
        : 'Could not send message. Is the backend running?';
      message.error(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="lf-page">
      <PageHero badge="Support" title={t.contact.title} subtitle={t.contact.subtitle} />

      <Row gutter={[24, 24]}>
        <Col xs={24} md={10}>
          <div className="lf-card lf-card-accent">
            <SectionHeader title={t.contact.infoTitle} />
            <div className="lf-contact-item">
              <MailOutlined />
              <a href={`mailto:${KENYA.contact.email}`}>{KENYA.contact.email}</a>
            </div>
            <div className="lf-contact-item">
              <PhoneOutlined />
              <span>{KENYA.contact.phoneDisplay}</span>
            </div>
            <div className="lf-contact-item">
              <EnvironmentOutlined />
              <span>{KENYA.contact.location} · {KENYA.contact.hours}</span>
            </div>
            <p style={{ marginTop: 20, fontSize: '0.9rem', color: 'var(--lf-text-muted)', lineHeight: 1.6 }}>
              {t.contact.emergencyNote}
            </p>
          </div>
        </Col>

        <Col xs={24} md={14}>
          <div className="lf-form-card" style={{ maxWidth: 'none', margin: 0 }}>
            <SectionHeader title={t.contact.formTitle} />
            <Form form={form} layout="vertical" onFinish={onFinish} requiredMark={false}>
              <Row gutter={16}>
                <Col xs={24} sm={12}>
                  <Form.Item name="name" label={t.contact.name} rules={[{ required: true, message: t.contact.required }]}>
                    <Input size="large" placeholder={t.contact.name} />
                  </Form.Item>
                </Col>
                <Col xs={24} sm={12}>
                  <Form.Item
                    name="email"
                    label={t.contact.email}
                    rules={[
                      { required: true, message: t.contact.required },
                      { type: 'email', message: t.contact.emailInvalid },
                    ]}
                  >
                    <Input size="large" placeholder="you@example.com" />
                  </Form.Item>
                </Col>
              </Row>

              <Form.Item name="topic" label={t.contact.topic} rules={[{ required: true, message: t.contact.required }]}>
                <Select
                  size="large"
                  placeholder={t.contact.topicPlaceholder}
                  options={[
                    { value: 'general', label: t.contact.topics.general },
                    { value: 'donation', label: t.contact.topics.donation },
                    { value: 'drive', label: t.contact.topics.drive },
                    { value: 'technical', label: t.contact.topics.technical },
                    { value: 'partnership', label: t.contact.topics.partnership },
                  ]}
                />
              </Form.Item>

              <Form.Item name="message" label={t.contact.message} rules={[{ required: true, min: 10, message: t.contact.messageMin }]}>
                <TextArea rows={5} placeholder={t.contact.messagePlaceholder} />
              </Form.Item>

              <Button type="primary" htmlType="submit" loading={loading} icon={<SendOutlined />} size="large" block className="lf-btn-primary">
                {t.contact.send}
              </Button>
            </Form>
          </div>
        </Col>
      </Row>
    </div>
  );
}

export default ContactUs;
