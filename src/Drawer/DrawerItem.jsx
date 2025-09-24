import React from "react";
import { Link } from "react-router-dom";

export default function DrawerItem({ items, onClose }) {
  return (
    <Menu
      mode="inline"
      theme="dark"
      onClick={onClose}
      items={items.map((item) => ({
        key: item.key,
        icon: item.icon,
        label: <Link to={item.path}>{item.label}</Link>,
      }))}
    />
  );
}
