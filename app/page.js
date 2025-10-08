'use client'; 

import React, { useState } from 'react';
import { Button, Modal, Tabs, Collapse, message, Space } from 'antd';
import Link from 'next/link';

const collapseItems = [
  {
    key: '1',
    label: 'Collapse 1',
    children: <p>This is the first collapse.</p>,
  },
  {
    key: '2',
    label: 'Collapse 2', 
    children: <p>This is the second collapse.</p>,
  },
];

const tabItems = [
  {
    key: '1',
    label: 'Details',
    children: <p>Detail</p>,
  },
  {
    key: '2',
    label: 'More Info',
    children: <p>More Info</p>,
  },
];

export default function QuizAdvancedPage() {
  const [isModalVisible, setIsModalVisible] = useState(false);

  const showModal = () => {
    setIsModalVisible(true);
  };

  const handleClose = () => {
    setIsModalVisible(false);
    message.success('Info Modal has been successfully closed!');
  };

  return (
    <div style={{ padding: '24px' }}>
      <h1>Quiz 7 - Advanced Components</h1>
      <p>This is the required quiz component page.</p>
      
      <Button type="primary" onClick={showModal} style={{ marginBottom: '20px' }}>
        Show Info
      </Button>

      <Modal
        title="Advanced Component Information"
        open={isModalVisible}
        onOk={handleClose}      
        onCancel={handleClose}   
        footer={[
          <Button key="close" onClick={handleClose}>
            Close
          </Button>,
        ]}
      >
        <Tabs 
          defaultActiveKey="1"
          items={tabItems}
        />
      </Modal>

      <hr style={{ margin: '30px 0' }} />

      <Space direction="vertical" style={{ width: '100%' }}>
        <h3>Component Information Panel (Collapse)</h3>
        <Collapse 
          defaultActiveKey={['1']} 
          ghost 
          items={collapseItems} 
        />
      </Space>
    </div>
  );
}