import React, { useEffect, useState } from 'react';
import { Card, Row, Col, Button, Spin, Empty, message, Checkbox } from 'antd';
import { useNavigate } from 'react-router-dom';
import {
  GlobalOutlined, MenuOutlined,
  UserOutlined, CalendarOutlined, CarOutlined, HomeOutlined, 
  CarFilled
} from '@ant-design/icons';
import { hotelApi } from '../api';

const MOCK_HOTELS = [
  {
    id: 1, name: 'Vinpearl Luxury Nha Trang', city: 'Nha Trang',
    address: 'Hòn Tre Island, Nha Trang', ratingAvg: 4.8,
    status: 'ACTIVE', description: 'Khu nghỉ dưỡng 5 sao bên bờ biển xinh đẹp.',
  },
  {
    id: 2, name: 'InterContinental Hanoi', city: 'Hà Nội',
    address: '1 Nghi Tàm, Tây Hồ, Hà Nội', ratingAvg: 4.6,
    status: 'ACTIVE', description: 'Khách sạn sang trọng bên Hồ Tây lãng mạn.',
  },
  {
    id: 3, name: 'Novotel Saigon Centre', city: 'Hồ Chí Minh',
    address: '167 Hai Bà Trưng, Q.3, TP.HCM', ratingAvg: 4.5,
    status: 'ACTIVE', description: 'Vị trí trung tâm, tiện nghi hiện đại.',
  },
  {
    id: 4, name: 'The Nam Hai Hội An', city: 'Hội An',
    address: 'Điện Bàn, Quảng Nam', ratingAvg: 4.9,
    status: 'ACTIVE', description: 'Resort ven biển với thiết kế Á Đông tinh tế.',
  },
];

const Dashboard: React.FC = () => {
  const [hotels, setHotels] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    // Không bắt buộc login nữa để giống Booking.com, hoặc cứ để nếu yêu cầu
    hotelApi.getAll()
      .then(res => setHotels(res.data))
      .catch(() => {
        setHotels(MOCK_HOTELS);
      })
      .finally(() => setLoading(false));
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('username');
    message.success('Đã đăng xuất!');
    navigate('/login');
  };

  const token = localStorage.getItem('token');

  return (
    <div className="dashboard">
      {/* NAVBAR */}
      <nav className="navbar">
        <div className="navbar-brand" onClick={() => navigate('/dashboard')}>
          <span className="navbar-title">Booking.com</span>
        </div>
        <div className="navbar-menu">
          <span style={{ color: '#fff', fontWeight: 500, cursor: 'pointer' }}>VND</span>
          <span style={{ color: '#fff', cursor: 'pointer', margin: '0 8px' }}>🇻🇳</span>
          <span style={{ color: '#fff', fontSize: '18px', cursor: 'pointer' }}>?</span>
          <span style={{ color: '#fff', fontWeight: 500, cursor: 'pointer', marginLeft: 8 }}>Đăng chỗ nghỉ của Quý vị</span>
          
          {token ? (
             <Button className="nav-btn-outline" onClick={handleLogout} style={{ marginLeft: 16 }}>Đăng xuất</Button>
          ) : (
            <>
              <Button className="nav-btn" onClick={() => navigate('/register')} style={{ marginLeft: 16 }}>Đăng ký</Button>
              <Button className="nav-btn" onClick={() => navigate('/login')}>Đăng nhập</Button>
            </>
          )}
        </div>
      </nav>
      
      <div style={{ background: 'var(--header-bg)', padding: '0 15% 16px', display: 'flex', gap: '8px' }}>
         <Button type="text" style={{ color: '#fff', background: 'rgba(255,255,255,0.1)', borderRadius: '24px', padding: '8px 16px', height: 'auto', border: '1px solid #fff' }} icon={<HomeOutlined />}>Lưu trú</Button>
         <Button type="text" style={{ color: '#fff', borderRadius: '24px', padding: '8px 16px', height: 'auto' }} icon={<GlobalOutlined />}>Chuyến bay</Button>
         <Button type="text" style={{ color: '#fff', borderRadius: '24px', padding: '8px 16px', height: 'auto' }} icon={<GlobalOutlined />}>Chuyến bay + Khách sạn</Button>
         <Button type="text" style={{ color: '#fff', borderRadius: '24px', padding: '8px 16px', height: 'auto' }} icon={<CarOutlined />}>Thuê xe</Button>
         <Button type="text" style={{ color: '#fff', borderRadius: '24px', padding: '8px 16px', height: 'auto' }} icon={<MenuOutlined />}>Hoạt động</Button>
         <Button type="text" style={{ color: '#fff', borderRadius: '24px', padding: '8px 16px', height: 'auto' }} icon={<CarFilled />}>Taxi sân bay</Button>
      </div>

      {/* HERO */}
      <div className="hero">
        <h1 className="hero-title">Tìm chỗ nghỉ tiếp theo</h1>
        <p className="hero-sub">Tìm ưu đãi khách sạn, chỗ nghỉ dạng nhà và nhiều hơn nữa...</p>
      </div>
      
      {/* SEARCH BOX */}
      <div className="search-box-container">
         <div className="search-box-item" style={{ flex: 1.5 }}>
            <HomeOutlined style={{ color: 'var(--text-secondary)', fontSize: 20 }} />
            <input type="text" placeholder="Bạn muốn đến đâu?" style={{ border: 'none', outline: 'none', width: '100%', fontSize: 14 }} />
         </div>
         <div className="search-box-item">
            <CalendarOutlined style={{ color: 'var(--text-secondary)', fontSize: 20 }} />
            <span style={{ color: 'var(--text-primary)' }}>Nhận phòng — Trả phòng</span>
         </div>
         <div className="search-box-item">
            <UserOutlined style={{ color: 'var(--text-secondary)', fontSize: 20 }} />
            <span style={{ color: 'var(--text-primary)' }}>2 người lớn · 0 trẻ em · 1 phòng</span>
         </div>
         <button className="search-box-btn">Tìm</button>
      </div>
      
      <div style={{ margin: '8px 15% 0', display: 'flex', gap: 24, fontSize: 14, color: 'var(--text-primary)' }}>
         <Checkbox>Tôi đi công tác</Checkbox>
         <Checkbox>Thêm các chuyến bay vào tìm kiếm của tôi</Checkbox>
      </div>

      {/* HOTEL LIST / Ưu đãi */}
      <div className="section">
        <h2 className="section-title">Ưu đãi</h2>
        <p className="section-subtitle">Khuyến mãi, giảm giá và ưu đãi đặc biệt dành riêng cho bạn</p>

        {loading ? (
          <div style={{ textAlign: 'center', padding: 60 }}><Spin size="large" /></div>
        ) : hotels.length === 0 ? (
          <Empty description="Chưa có ưu đãi nào" />
        ) : (
          <Row gutter={[16, 16]}>
            {hotels.map((hotel: any) => (
              <Col xs={24} sm={12} lg={6} key={hotel.id}>
                <Card
                  className="hotel-card"
                  hoverable
                  cover={
                    <div className="hotel-card-cover">
                      <div className="hotel-card-emoji">🏨</div>
                    </div>
                  }
                  onClick={() => navigate(`/hotels/${hotel.id}`)}
                >
                  <Card.Meta
                    title={<span className="hotel-name">{hotel.name}</span>}
                    description={
                      <div>
                        <p className="hotel-city">{hotel.city}</p>
                        <div className="hotel-rating">
                           <div className="hotel-rating-badge">{hotel.ratingAvg?.toFixed(1) || '9.0'}</div>
                           Tuyệt vời
                        </div>
                      </div>
                    }
                  />
                </Card>
              </Col>
            ))}
          </Row>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
