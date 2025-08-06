// pages/index.tsx
"use client";

import { Layout, Menu, Typography, Button, Space, Row, Col } from "antd";
import { DashboardOutlined, HomeOutlined } from "@ant-design/icons";
import Link from "next/link";

const { Header, Content, Footer } = Layout;
const { Title, Paragraph, Text } = Typography;

export default function Home() {
  const menuItems = [
    {
      key: "home",
      icon: <HomeOutlined />,
      label: <Link href="/">Home</Link>,
    },
    {
      key: "dashboard",
      icon: <DashboardOutlined />,
      label: <Link href="/app/page.jsx">Dashboard</Link>,
    },
  ];

  return (
    <Layout style={{ minHeight: "100vh" }}>
      <Header>
        <Menu
          theme="dark"
          mode="horizontal"
          defaultSelectedKeys={["home"]}
          items={menuItems}
        />
      </Header>

      <Content style={{ padding: "80px 20px" }}>
        <Row justify="center" align="middle">
          <Col xs={24} sm={20} md={16} lg={12} xl={10}>
            <div style={{ textAlign: "center" }}>
              <Title>Welcome to the Student Portal</Title>
              <Paragraph type="secondary">
                A modern dashboard to view your academic progress, profile, and more.
              </Paragraph>

              <Space direction="vertical" size="middle">
                <Text>Access your information quickly and easily.</Text>
                <Link href="/dashboard">
                  <Button type="primary" size="large" icon={<DashboardOutlined />}>
                    Go to Dashboard
                  </Button>
                </Link>
              </Space>
            </div>
          </Col>
        </Row>
      </Content>

      <Footer style={{ textAlign: "center" }}>
        © 2025 Student Portal by Wirya Atmaja Gunawan
      </Footer>
    </Layout>
  );
}
