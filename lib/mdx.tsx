// import Pre from "@/components/docs/pre";
// import Image from "@/components/docs/image";
import { Island } from "@hamur/adapter-react";
import ActivityCalendar from "../app/islands/activity-calendar";
import AddressCombobox from "../app/islands/address-combobox";
import FancyArea from "../app/islands/fancy-area";
import FancyBox from "../app/islands/fancy-box";
import FancyMultiSelect from "../app/islands/fancy-multi-select";
import FeedbackPopover from "../app/islands/feedback-popover";
import ServerActionForm from "../app/islands/server-action-form";
import WheelPicker from "../app/islands/wheel-picker";
import { CraftWrapper } from "../components/mdx/craft-wrapper";
import { Link } from "../components/mdx/link";

export const components = {
  // Image: Image,
  // pre: Pre,
  a: Link,
  CraftWrapper,
  FancyArea: () => <Island component={FancyArea} on="visible" />,
  FancyBox: () => <Island component={FancyBox} on="visible" />,
  FancyMultiSelect: () => <Island component={FancyMultiSelect} on="visible" />,
  ServerActionForm: () => <Island component={ServerActionForm} on="visible" />,
  ActivityCalendar: () => <Island component={ActivityCalendar} on="visible" />,
  WheelPicker: () => <Island component={WheelPicker} on="visible" />,
  AddressCombobox: () => <Island component={AddressCombobox} on="visible" />,
  FeedbackPopover: () => <Island component={FeedbackPopover} on="visible" />,
};
