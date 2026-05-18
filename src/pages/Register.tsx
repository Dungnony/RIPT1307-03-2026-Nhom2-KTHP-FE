import React, { useState } from 'react';
import { Form, Input, Button, message, Divider } from 'antd';
import { UserOutlined, LockOutlined, MailOutlined } from '@ant-design/icons';
import { useNavigate, Link } from 'react-router-dom';
import { authApi } from '../api';
import SocialLogin from '../components/SocialLogin';

const Register: React.FC = () => {
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const onFinish = async (values: { username: string; email: string; password: string }) => {
    setLoading(true);
    try {
      const res = await authApi.register(values.username, values.password, values.email);
      
      // Backend trả về string, không phải object
      const msg: string = res.data as unknown as string;
      
      if (msg === 'Username already exists') {
        message.error('Tên đăng nhập đã tồn tại! Vui lòng chọn tên khác.');
        return;
      }

      message.success('Đăng ký thành công! Vui lòng đăng nhập.');
      navigate('/login');
    } catch (error: any) {
      if (!error?.response) {
        message.error('Không thể kết nối server. Hãy kiểm tra backend đang chạy!');
      } else {
        message.error(error?.response?.data || 'Đăng ký thất bại. Vui lòng thử lại.');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <div style={{ background: 'var(--header-bg)', padding: '16px 15%' }}>
        <h1 style={{ color: '#fff', fontSize: '24px', fontWeight: 700, margin: 0, cursor: 'pointer' }} onClick={() => navigate('/welcome')}>Booking.com</h1>
      </div>
      <div className="auth-container">
        <h2 className="auth-title">Đăng nhập hoặc tạo tài khoản</h2>

        <Form name="register" onFinish={onFinish} layout="vertical" size="large" style={{ marginTop: 24 }}>
          <Form.Item
            name="username"
            label="Tên đăng nhập"
            rules={[{ required: true, message: 'Vui lòng nhập tên đăng nhập!' }]}
          >
            <Input placeholder="Nhập tên đăng nhập của bạn" />
          </Form.Item>

          <Form.Item
            name="email"
            label="Địa chỉ email"
            rules={[
              { required: true, message: 'Vui lòng nhập email!' },
              { type: 'email', message: 'Email không hợp lệ!' },
            ]}
          >
            <Input placeholder="Nhập địa chỉ email của bạn" />
          </Form.Item>

          <Form.Item
            name="password"
            label="Mật khẩu"
            rules={[
              { required: true, message: 'Vui lòng nhập mật khẩu!' },
              { min: 6, message: 'Mật khẩu tối thiểu 6 ký tự!' },
            ]}
          >
            <Input.Password placeholder="Nhập mật khẩu" />
          </Form.Item>

          <Form.Item
            name="confirm"
            label="Xác nhận mật khẩu"
            dependencies={['password']}
            rules={[
              { required: true, message: 'Vui lòng xác nhận mật khẩu!' },
              ({ getFieldValue }) => ({
                validator(_, value) {
                  if (!value || getFieldValue('password') === value) return Promise.resolve();
                  return Promise.reject(new Error('Mật khẩu không khớp!'));
                },
              }),
            ]}
          >
            <Input.Password placeholder="Xác nhận mật khẩu" />
          </Form.Item>

          <Form.Item style={{ marginBottom: 8 }}>
            <Button type="primary" htmlType="submit" block loading={loading}>
              Tiếp tục
            </Button>
          </Form.Item>
        </Form>

        <Divider style={{ borderColor: 'var(--border)', color: 'var(--text-secondary)', fontSize: 12 }}>
          hoặc sử dụng một trong các lựa chọn này
        </Divider>

        <SocialLogin mode="register" />

        <div style={{ textAlign: 'center', marginTop: 24, fontSize: 14 }}>
          <span style={{ color: 'var(--text-secondary)' }}>Đã có tài khoản? </span>
          <Link to="/login" style={{ color: 'var(--accent)', fontWeight: 500 }}>
            Đăng nhập
          </Link>
        </div>
        
        <div style={{ textAlign: 'center', marginTop: 40, fontSize: 12, color: 'var(--text-secondary)' }}>
          Qua việc đăng nhập hoặc tạo tài khoản, bạn đồng ý với các Điều khoản và Điều kiện cũng như Chính sách An toàn và Bảo mật của chúng tôi
          <br /><br />
          Bảo lưu mọi quyền.<br />
          Bản quyền (2006 - 2026) - Booking.com™
        </div>
      </div>
    </div>
  );
};

export default Register;
