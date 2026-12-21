import '@ant-design/v5-patch-for-react-19';
import React from 'react';
import { AntdRegistry } from '@ant-design/nextjs-registry';
import { ConfigProvider, theme } from 'antd';
import { Navbar } from '../components/Navbar';
import { FooterWrapper } from '../components/FooterWrapper';
import { getSession } from '@/lib/auth';
import './globals.css';

export const metadata = {
  title: 'PortalDev — Comunidade do curso',
  description: 'Rede Dev, fórum, material, plano de curso e cronograma para alunos, ex-alunos e professores.',
  robots: { index: false, follow: false },
};

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const session = await getSession();
  const user = session?.user || null;
  return (
    <html lang="pt-BR" className="dark">
      <head>
        <link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@300;400;500;600;700;800&family=Space+Grotesk:wght@300;400;500;600;700&display=swap" rel="stylesheet" />
        <link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap" rel="stylesheet" />
      </head>
      <body>
        <AntdRegistry>
          <ConfigProvider theme={{ algorithm: theme.darkAlgorithm, token: { colorPrimary: '#8257E5', colorBgBase: '#121214', colorBgContainer: '#202024', colorBorder: '#29292E', colorText: '#E1E1E6', colorTextSecondary: '#A8A8B3', colorSuccess: '#04D361', colorError: '#E83F5B' } }}>
            <div className="min-h-screen flex flex-col">
              <Navbar user={user} />
              <div className="flex-grow pb-20 md:pb-0">{children}</div>
              <FooterWrapper />
            </div>
          </ConfigProvider>
        </AntdRegistry>
      </body>
    </html>
  );
}
