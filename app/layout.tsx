import '@ant-design/v5-patch-for-react-19';
import React from 'react';
import { AntdRegistry } from '@ant-design/nextjs-registry';
import { ConfigProvider, theme } from 'antd';
import { Navbar } from '../components/Navbar';
import { FooterWrapper } from '../components/FooterWrapper';
import { getSession } from '@/lib/auth';
import './globals.css';

export const metadata = {
  title: 'DevHub - Dev Portal',
  description: 'Portal de conteúdo premium para desenvolvedores',
};

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const session = await getSession();
  const user = session?.user || null;

  return (
    <html lang="en" className="dark">
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@300;400;500;600;700;800&family=Space+Grotesk:wght@300;400;500;600;700&display=swap"
          rel="stylesheet"
        />
        <link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap"
          rel="stylesheet" />
      </head>
      <body>
        <AntdRegistry>
          <ConfigProvider theme={{ algorithm: theme.darkAlgorithm, token: { colorPrimary: '#BD93F9' } }}>
            <div className="min-h-screen flex flex-col transition-colors duration-300">
              <Navbar user={user} />
              <div className="flex-grow">
                {children}
              </div>
              <FooterWrapper />
            </div>
          </ConfigProvider>
        </AntdRegistry>
      </body>
    </html>
  );
}
