import type {Metadata} from 'next';
import './globals.css';
import {Providers} from './providers';

export const metadata: Metadata = {
  title: '다감 — 부록 · 운영형태',
  description: '웰니스 학습라운지 다감 본운영 매뉴얼(부록 1 ~ 5)과 운영형태 1 ~ 4안',
};

export default function RootLayout({children}: LayoutProps<'/'>) {
  return (
    <html lang="ko" data-theme="light" style={{colorScheme: "light"}}>
      <head>
        <link
          rel="stylesheet"
          href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable-dynamic-subset.min.css"
        />
      </head>
      <body className="grain min-h-screen">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
