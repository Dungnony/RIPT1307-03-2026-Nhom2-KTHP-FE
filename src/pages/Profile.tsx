import React, { useEffect, useState } from 'react';
import { Card, Form, Input, Button, message, Avatar, Divider, Tag } from 'antd';
import { useNavigate } from 'react-router-dom';
import { ArrowLeftOutlined, UserOutlined, SaveOutlined } from '@ant-design/icons';

const Profile: React.FC = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [form] = Form.useForm();
  const username = localStorage.getItem('username') || 'User';

  // Nếu backend có GET /users/me hoặc lấy theo id, dùng tại đây
  // Hiện tại backend chỉ có GET /users/{id}, cần user id
  // Tạm thời hiển thị thông tin từ localStorage
  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) { navigate('/login'); return; }
    form.setFieldsValue({ username });
  }, [navigate, form, username]);

  const onFinish = async (values: any) => {
    setLoading(true);
    try {
      // TODO: call userApi.update(userId, values) khi có userId
      await new Promise(r => setTimeout(r, 800)); // simulate
      localStorage.setItem('username', values.username);
      message.success('Cập nhật thành công!');
    } catch {
      message.error('Cập nhật thất bại.');
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('username');
    navigate('/login');
  };

  return (
    <div className="dashboard">
      <nav className="navbar">
        <div className="navbar-brand">
          <span className="navbar-logo">🏨</span>
          <span className="navbar-title">Hotel Booking</span>
        </div>
        <Button icon={<ArrowLeftOutlined />} type="text" className="nav-btn"
          onClick={() => navigate('/dashboard')}>Quay lại</Button>
      </nav>

      <div className="section" style={{ maxWidth: 500, margin: '0 auto' }}>
        {/* AVATAR */}
        <Card className="detail-card" style={{ textAlign: 'center', marginBottom: 24 }}>
          <Avatar size={80} icon={<UserOutlined />}
            style={{ background: 'linear-gradient(45deg, #3b82f6, #8b5cf6)', fontSize: 36 }} />
          <h2 style={{ color: '#f1f5f9', marginTop: 16, marginBottom: 4 }}>{username}</h2>
          <Tag color="purple">USER</Tag>
        </Card>

        {/* EDIT FORM */}
        <Card className="detail-card">
          <h3 style={{ color: '#e2e8f0', marginBottom: 20 }}>Cập nhật thông tin</h3>
          <Form form={form} layout="vertical" onFinish={onFinish} size="large">
            <Form.Item name="username" label={<span style={{ color: '#cbd5e1' }}>Tên đăng nhập</span>}
              rules={[{ required: true }]}>
              <Input prefix={<UserOutlined />} />
            </Form.Item>
            <Form.Item name="email" label={<span style={{ color: '#cbd5e1' }}>Email</span>}>
              <Input placeholder="example@gmail.com" />
            </Form.Item>
            <Form.Item name="newPassword" label={<span style={{ color: '#cbd5e1' }}>Mật khẩu mới</span>}>
              <Input.Password placeholder="Để trống nếu không đổi" />
            </Form.Item>
            <Form.Item>
              <Button type="primary" htmlType="submit" block loading={loading} icon={<SaveOutlined />}>
                Lưu thay đổi
              </Button>
            </Form.Item>
          </Form>

          <Divider style={{ borderColor: 'rgba(255,255,255,0.1)' }} />
          <Button danger block size="large" onClick={handleLogout}>Đăng xuất</Button>
        </Card>
      </div>
    </div>
  );
};

export default Profile;
