import React from 'react';
import { MailOutlined } from '@ant-design/icons';
import type { MenuProps } from 'antd';
import { Menu } from 'antd';

type MenuItem = Required<MenuProps>['items'][number];


// Боковое меню и его конфиги
const items: MenuItem[] = [
 {
    key: "sub1",
    label: "Личный кабинет",
    icon: <MailOutlined />,
  },
  {
    type: "divider",
  },

  {
    key: "grp",
    label: "Функции",
    type: "group",
    children: [
      { key: "13", label: "Функция 1" },
      { key: "14", label: "Функция 2" },
    ],
  },
];

const Sidebar: React.FC = () => {
  const onClick: MenuProps['onClick'] = (e) => {
    console.log('click ', e);
  };

  return (
    <div style={{
      position: 'fixed',  
      top: 0,
      left: 0,
      height: '100vh',    
      zIndex: 1000,      
      backgroundColor: '#fff', 
      boxShadow: '2px 0 8px 0 rgba(29,35,41,.05)' 
    }}>
      <Menu
        onClick={onClick}
        style={{ 
          width: 256,
          height: '100%', 
          borderRight: 'none' 
        }}
        defaultSelectedKeys={['1']}
        defaultOpenKeys={['sub1']}
        mode="inline"
        items={items}
      />
    </div>
  );
};

export default Sidebar;