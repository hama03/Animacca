import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Animecca | アニメの聖地を見つけよう",
  description:
    "アニメのシーンと現実の場所を、話数・タイムコード・写真でつなぐ聖地巡礼アプリです。",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja">
      <body className="antialiased">{children}</body>
    </html>
  );
}
