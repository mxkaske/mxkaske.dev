import { useHead } from "@hamur/adapter-react";
import { applyTheme } from "../../components/theme/apply-theme";
import "../styles/globals.css";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  useHead({ script: [{ innerHTML: applyTheme }] });

  return <>{children}</>;
}
