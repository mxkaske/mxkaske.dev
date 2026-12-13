import { Outlet } from "@hamur/adapter-react";
import { BasicLayout } from "../_components/basic-layout";

export default function Layout() {
  return (
    <BasicLayout>
      <Outlet />
    </BasicLayout>
  );
}
