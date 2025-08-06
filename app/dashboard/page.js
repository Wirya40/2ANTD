// pages/dashboard.tsx
"use client";

import { useEffect } from "react";
import {
  Layout,
  Menu,
  Typography,
  Card,
  Avatar,
  Space,
  Button,
  message,
} from "antd";
import {
  UserOutlined,
  IdcardOutlined,
  BookOutlined,
  SmileOutlined,
  CheckCircleOutlined,
  DashboardOutlined,
} from "@ant-design/icons";
import Link from "next/link";

const { Header, Content, Footer } = Layout;
const { Title, Text } = Typography;

export default function Dashboard() {
  useEffect(() => {
    message.success("Welcome to your Student Dashboard!", 2);
  }, []);

  

  const menuItems = [
    {
      key: "home",
      label: <Link href="pages">Home</Link>,
    },
    {
      key: "dashboard",
      label: "Dashboard",
      icon: <DashboardOutlined />,
    },
  ];

  return (
    <Layout style={{ minHeight: "100vh" }}>
      <Header style={{ backgroundColor: '#001529', padding: '0 24px' }}>
        <Menu
          theme="dark"
          mode="horizontal"
          defaultSelectedKeys={["dashboard"]}
          items={menuItems}
        />
       
          
          

      
      
      </Header>

      <Content
        style={{
          padding: "50px",
          display: "flex",
          justifyContent: "center",
        }}
      >
        <Card
          style={{ maxWidth: 500, width: "100%" }}
          variant="outlined"
          title={
            <Space>
              <Avatar  
              size={64}
              src="/profil.img.png"
               />
              <Title level={4} style={{ margin: 0 }}>
                Student Overview
              </Title>
            </Space>
          }
        >
          <Space direction="vertical" size="middle" style={{ width: "100%" }}>
            <Text>
              <UserOutlined /> <strong>Full Name:</strong> Wirya Atmaja Gunawan
            </Text>
            <Text>
              <IdcardOutlined /> <strong>Student ID:</strong> 123456789
            </Text>
            <Text>
              <BookOutlined /> <strong>Current Semester:</strong> 5
            </Text>
            <Text>
              <SmileOutlined /> <strong>GPA:</strong> 3.75
            </Text>
            <Text>
              <CheckCircleOutlined /> <strong>Status:</strong> Active
            </Text>

            <Space style={{ marginTop: 20 }}>
              <Button type="primary">View Profile</Button>
              <Button type="default">Log Out</Button>
            </Space>
          </Space>
        </Card>
      </Content>

      <Footer style={{ textAlign: "center" }}>
        © 2025 Student Dashboard
      </Footer>
    </Layout>
  );
}
    