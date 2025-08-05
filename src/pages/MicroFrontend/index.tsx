import {
  AppstoreOutlined,
  RocketOutlined,
  SettingOutlined,
} from '@ant-design/icons';
import { PageContainer } from '@ant-design/pro-components';
import { history } from '@umijs/max';
import {
  Alert,
  Button,
  Card,
  Col,
  Divider,
  Row,
  Space,
  Typography,
} from 'antd';

const { Title, Paragraph, Text } = Typography;

export default function MicroFrontend() {
  const microApps = [
    {
      name: 'React 微应用',
      description: '基于 React 18 + TypeScript 的微应用示例',
      path: '/react-app',
      port: 8001,
      status: 'running',
      icon: <RocketOutlined style={{ fontSize: '24px', color: '#1890ff' }} />,
      features: ['React Hooks', 'TypeScript', '组件库', '状态管理'],
    },
    {
      name: 'Vue 微应用',
      description: '基于 Vue 3 + Composition API 的微应用示例',
      path: '/vue-app',
      port: 8002,
      status: 'running',
      icon: <AppstoreOutlined style={{ fontSize: '24px', color: '#52c41a' }} />,
      features: ['Vue 3', 'Composition API', 'Vite', '响应式设计'],
    },
  ];

  const handleNavigate = (path: string) => {
    history.push(path);
  };

  return (
    <PageContainer
      header={{
        title: '微前端管理中心',
        subTitle: '基于 qiankun 的微前端架构演示',
      }}
    >
      <div style={{ padding: '0 24px' }}>
        <Alert
          message="微前端架构说明"
          description="本项目展示了如何使用 qiankun 框架构建微前端应用。主应用负责路由管理和微应用加载，各个微应用可以独立开发、部署和运行。"
          type="info"
          showIcon
          style={{ marginBottom: 24 }}
        />

        <Title level={3}>
          <SettingOutlined /> 已注册的微应用
        </Title>

        <Row gutter={[16, 16]}>
          {microApps.map((app, index) => (
            <Col xs={24} sm={12} lg={8} key={index}>
              <Card
                hoverable
                actions={[
                  <Button
                    type="primary"
                    onClick={() => handleNavigate(app.path)}
                    key="visit"
                  >
                    访问应用
                  </Button>,
                ]}
              >
                <Card.Meta
                  avatar={app.icon}
                  title={
                    <Space>
                      {app.name}
                      <Text
                        type={app.status === 'running' ? 'success' : 'danger'}
                        style={{ fontSize: '12px' }}
                      >
                        {app.status === 'running' ? '运行中' : '已停止'}
                      </Text>
                    </Space>
                  }
                  description={
                    <div>
                      <Paragraph style={{ marginBottom: 8 }}>
                        {app.description}
                      </Paragraph>
                      <div>
                        <Text strong>端口：</Text>
                        <Text code>{app.port}</Text>
                      </div>
                      <div style={{ marginTop: 8 }}>
                        <Text strong>特性：</Text>
                        <div style={{ marginTop: 4 }}>
                          {app.features.map((feature, idx) => (
                            <Text
                              key={idx}
                              style={{
                                display: 'inline-block',
                                background: '#f0f0f0',
                                padding: '2px 6px',
                                borderRadius: '4px',
                                fontSize: '12px',
                                marginRight: '4px',
                                marginBottom: '4px',
                              }}
                            >
                              {feature}
                            </Text>
                          ))}
                        </div>
                      </div>
                    </div>
                  }
                />
              </Card>
            </Col>
          ))}
        </Row>

        <Divider />

        <Title level={3}>微前端架构优势</Title>
        <Row gutter={[16, 16]}>
          <Col xs={24} sm={8}>
            <Card size="small">
              <Title level={5}>技术栈无关</Title>
              <Paragraph>
                不同的微应用可以使用不同的技术栈（React、Vue、Angular等），
                实现真正的技术栈自由。
              </Paragraph>
            </Card>
          </Col>
          <Col xs={24} sm={8}>
            <Card size="small">
              <Title level={5}>独立开发部署</Title>
              <Paragraph>
                各个微应用可以独立开发、测试和部署， 提高开发效率和系统稳定性。
              </Paragraph>
            </Card>
          </Col>
          <Col xs={24} sm={8}>
            <Card size="small">
              <Title level={5}>增量升级</Title>
              <Paragraph>
                可以逐步将老系统拆分为微应用， 实现系统的增量升级和重构。
              </Paragraph>
            </Card>
          </Col>
        </Row>

        <Divider />

        <div style={{ textAlign: 'center', padding: '20px 0' }}>
          <Title level={4}>开始体验微前端</Title>
          <Space size="large">
            <Button
              type="primary"
              size="large"
              onClick={() => handleNavigate('/react-app')}
            >
              体验 React 微应用
            </Button>
            <Button size="large" onClick={() => handleNavigate('/vue-app')}>
              体验 Vue 微应用
            </Button>
          </Space>
        </div>
      </div>

      {/* 微应用容器 */}
      <div
        id="react-app-viewport"
        style={{
          minHeight: '400px',
          background: '#fafafa',
          border: '1px dashed #d9d9d9',
          borderRadius: '6px',
          margin: '24px 0',
          padding: '20px',
        }}
      />
      <div
        id="vue-app-viewport"
        style={{
          minHeight: '400px',
          background: '#fafafa',
          border: '1px dashed #d9d9d9',
          borderRadius: '6px',
          margin: '24px 0',
          padding: '20px',
        }}
      />
    </PageContainer>
  );
}
