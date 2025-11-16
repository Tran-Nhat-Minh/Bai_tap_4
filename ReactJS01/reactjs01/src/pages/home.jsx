import { CrownOutlined } from '@ant-design/icons';
import { Result } from 'antd';
const HomePage = () => {
  return (
    <div style={{ padding: 20 }}>
      <Result
        icon={<CrownOutlined />}
        title="json web token (React/Node JS) - iotstar.vn"
      />
    </div>
  )
}

export default HomePage;