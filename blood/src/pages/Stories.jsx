import React, { useState, useEffect } from 'react';
import { Button, Modal, Form, Input, Select, message } from 'antd';
import { getStories, submitStory } from '../api/functions';
import { PageHero, SectionHeader, LoadingPage } from '../components/layout';

const { TextArea } = Input;

function Stories() {
  const [stories, setStories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [form] = Form.useForm();

  useEffect(() => {
    getStories().then(setStories).catch(console.error).finally(() => setLoading(false));
  }, []);

  const handleSubmit = async (values) => {
    try {
      await submitStory({ ...values, approved: false });
      message.success('Story submitted for review. Thank you for sharing!');
      setModalOpen(false);
      form.resetFields();
    } catch {
      message.error('Could not submit story.');
    }
  };

  const shareStory = (story) => {
    const text = `"${story.title}" — ${story.content.slice(0, 100)}... #LifeFlow #BloodDonor`;
    if (navigator.share) navigator.share({ title: story.title, text });
    else { navigator.clipboard.writeText(text); message.success('Copied to clipboard!'); }
  };

  return (
    <div className="lf-page">
      <PageHero
        badge="Community"
        title="LifeFlow Stories"
        subtitle="Recipients and donors share their experiences to inspire new registrations."
        stats={[{ value: stories.length, label: 'Stories Shared' }]}
        actions={
          <Button size="large" style={{ background: 'white', color: 'var(--lf-crimson)', border: 'none', fontWeight: 700 }} onClick={() => setModalOpen(true)}>
            Share Your Story
          </Button>
        }
      />

      {loading ? <LoadingPage /> : (
        <section className="lf-section">
          <SectionHeader title="Featured Stories" description="Real experiences from our donor and recipient community." />
          <div className="lf-grid-2">
            {stories.map((s) => (
              <div className="lf-story-card" key={s.id}>
                <span className={`lf-role-tag ${s.role}`}>{s.role === 'donor' ? 'Donor' : 'Recipient'}</span>
                {s.blood_type && <span className="lf-type-chip" style={{ marginLeft: 8 }}>{s.blood_type}</span>}
                <h3>{s.title}</h3>
                <p className="lf-story-meta">— {s.author_name}</p>
                <p className="lf-story-body">{s.content}</p>
                <Button type="link" onClick={() => shareStory(s)} style={{ padding: 0, alignSelf: 'flex-start' }}>Share →</Button>
              </div>
            ))}
          </div>
        </section>
      )}

      <Modal title="Submit Your Story" visible={modalOpen} onCancel={() => setModalOpen(false)} footer={null}>
        <Form form={form} layout="vertical" onFinish={handleSubmit}>
          <Form.Item name="author_name" label="Your Name" rules={[{ required: true }]}>
            <Input />
          </Form.Item>
          <Form.Item name="role" label="I am a..." rules={[{ required: true }]}>
            <Select options={[{ value: 'donor', label: 'Donor' }, { value: 'recipient', label: 'Recipient' }]} />
          </Form.Item>
          <Form.Item name="blood_type" label="Blood Type">
            <Select allowClear options={['O+','O-','A+','A-','B+','B-','AB+','AB-'].map((b) => ({ value: b, label: b }))} />
          </Form.Item>
          <Form.Item name="title" label="Title" rules={[{ required: true }]}>
            <Input />
          </Form.Item>
          <Form.Item name="content" label="Your Story" rules={[{ required: true, min: 50 }]}>
            <TextArea rows={5} />
          </Form.Item>
          <Button type="primary" htmlType="submit" block className="lf-btn-primary">Submit</Button>
        </Form>
      </Modal>
    </div>
  );
}

export default Stories;
