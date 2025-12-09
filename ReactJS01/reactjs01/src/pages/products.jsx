import React, { useState, useEffect, useCallback } from 'react';
import { Row, Col, Card, Spin, notification, Input, Button, Space, Empty } from 'antd';
import { ShoppingOutlined, PlusOutlined } from '@ant-design/icons';
import { getProductsApi, getCategoriesApi } from '../util/api';
import { useNavigate } from 'react-router-dom';
import { useContext } from 'react';
import { AuthContext } from '../components/context/AuthContext';

const { Meta } = Card;
const { Search } = Input;

const ProductsPage = () => {
  const navigate = useNavigate();
  const { auth } = useContext(AuthContext);
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(false);
  const [hasMore, setHasMore] = useState(true);
  const [skip, setSkip] = useState(0);
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const limit = 20;

  const isAdmin = auth?.user?.role === 'admin';

  // Load categories
  useEffect(() => {
    const loadCategories = async () => {
      try {
        const res = await getCategoriesApi();
        if (res && res.EC === 0) {
          setCategories(res.data || []);
        }
      } catch (error) {
        console.error('Error loading categories:', error);
      }
    };
    loadCategories();
  }, []);

  // Load products
  const loadProducts = useCallback(async (reset = false) => {
    if (loading) return;
    
    setLoading(true);
    try {
      const currentSkip = reset ? 0 : skip;
      const res = await getProductsApi(currentSkip, limit, selectedCategory);
      
      if (res && res.EC === 0) {
        const newProducts = res.data || [];
        if (reset) {
          setProducts(newProducts);
        } else {
          setProducts(prev => [...prev, ...newProducts]);
        }
        setHasMore(res.pagination?.hasMore || false);
        setSkip(currentSkip + newProducts.length);
      } else {
        notification.error({
          message: 'Lỗi',
          description: res?.EM || 'Không thể tải sản phẩm'
        });
      }
    } catch (error) {
      notification.error({
        message: 'Lỗi',
        description: 'Có lỗi xảy ra khi tải sản phẩm'
      });
    } finally {
      setLoading(false);
    }
  }, [skip, limit, selectedCategory, loading]);

  // Initial load
  useEffect(() => {
    loadProducts(true);
  }, [selectedCategory]);

  // Infinite scroll handler
  useEffect(() => {
    const handleScroll = () => {
      if (window.innerHeight + document.documentElement.scrollTop !== document.documentElement.offsetHeight) {
        return;
      }
      if (hasMore && !loading) {
        loadProducts(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [hasMore, loading, loadProducts]);

  const handleCategoryClick = (categoryId) => {
    setSelectedCategory(categoryId);
    setSkip(0);
    setHasMore(true);
  };

  const handleAllCategories = () => {
    setSelectedCategory(null);
    setSkip(0);
    setHasMore(true);
  };

  const filteredProducts = products.filter(product =>
    product.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    product.description?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div style={{ padding: '20px' }}>
      <Row gutter={[16, 16]}>
        {/* Sidebar - Categories */}
        <Col xs={24} sm={24} md={6} lg={6}>
          <Card title="Danh mục" style={{ marginBottom: '16px' }}>
            <Space direction="vertical" style={{ width: '100%' }}>
              <Button
                type={selectedCategory === null ? 'primary' : 'default'}
                block
                onClick={handleAllCategories}
              >
                Tất cả
              </Button>
              {categories.map(category => (
                <Button
                  key={category._id}
                  type={selectedCategory === category._id ? 'primary' : 'default'}
                  block
                  onClick={() => handleCategoryClick(category._id)}
                >
                  {category.name}
                </Button>
              ))}
            </Space>
          </Card>
          {isAdmin && (
            <Button
              type="primary"
              icon={<PlusOutlined />}
              block
              onClick={() => navigate('/products/create')}
            >
              Tạo sản phẩm
            </Button>
          )}
        </Col>

        {/* Main Content - Products */}
        <Col xs={24} sm={24} md={18} lg={18}>
          <Card
            title={
              <Space>
                <ShoppingOutlined />
                <span>Sản phẩm</span>
                {selectedCategory && (
                  <span style={{ color: '#999', fontSize: '14px' }}>
                    ({categories.find(c => c._id === selectedCategory)?.name})
                  </span>
                )}
              </Space>
            }
            extra={
              <Search
                placeholder="Tìm kiếm sản phẩm..."
                allowClear
                style={{ width: 300 }}
                onSearch={setSearchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            }
          >
            {loading && products.length === 0 ? (
              <div style={{ textAlign: 'center', padding: '50px' }}>
                <Spin size="large" />
              </div>
            ) : filteredProducts.length === 0 ? (
              <Empty description="Không có sản phẩm nào" />
            ) : (
              <>
                <Row gutter={[16, 16]}>
                  {filteredProducts.map(product => (
                    <Col xs={24} sm={12} md={8} lg={6} key={product._id}>
                      <Card
                        hoverable
                        cover={
                          product.image ? (
                            <img
                              alt={product.name}
                              src={product.image}
                              style={{ height: 200, objectFit: 'cover' }}
                            />
                          ) : (
                            <div style={{ height: 200, background: '#f0f0f0', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                              <ShoppingOutlined style={{ fontSize: 48, color: '#ccc' }} />
                            </div>
                          )
                        }
                        actions={[
                          <Button
                            type="link"
                            onClick={() => navigate(`/products/${product._id}`)}
                          >
                            Xem chi tiết
                          </Button>,
                          isAdmin && (
                            <Button
                              type="link"
                              onClick={() => navigate(`/products/${product._id}/edit`)}
                            >
                              Sửa
                            </Button>
                          )
                        ].filter(Boolean)}
                      >
                        <Meta
                          title={product.name}
                          description={
                            <div>
                              <div style={{ marginBottom: '8px' }}>
                                {product.description?.substring(0, 50)}...
                              </div>
                              <div style={{ fontWeight: 'bold', color: '#f5222d', fontSize: '16px' }}>
                                {product.price?.toLocaleString('vi-VN')} đ
                              </div>
                              <div style={{ color: '#999', fontSize: '12px' }}>
                                Còn lại: {product.quantity}
                              </div>
                            </div>
                          }
                        />
                      </Card>
                    </Col>
                  ))}
                </Row>
                {loading && products.length > 0 && (
                  <div style={{ textAlign: 'center', padding: '20px' }}>
                    <Spin />
                  </div>
                )}
                {!hasMore && products.length > 0 && (
                  <div style={{ textAlign: 'center', padding: '20px', color: '#999' }}>
                    Đã hiển thị tất cả sản phẩm
                  </div>
                )}
              </>
            )}
          </Card>
        </Col>
      </Row>
    </div>
  );
};

export default ProductsPage;

