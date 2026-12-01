// private page: keep it out of Google
export const metadata = { title: "Sign in | Hireginie", robots: { index: false, follow: false } };

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
