import { Outlet } from "@hamur/adapter-react";
import { BasicLayout } from "../../../_components/basic-layout";

export default function BaseLayout() {
  return (
    <BasicLayout>
      <Outlet />
    </BasicLayout>
  );
}
