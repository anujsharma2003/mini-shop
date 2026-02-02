import React from "react";

const Footer = () => {
  return (
    <div style={{ marginTop: "40px", padding: "15px", textAlign: "center", borderTop: "1px solid gray" }}>
      <p>MiniShop © {new Date().getFullYear()} — All rights reserved</p>
    </div>
  );
};

export default Footer;
