import { useState } from "react";

export default function Box({ children }) {
    return (
    <div style={{ border: "3px solid #000", padding: "16px", marginBottom: "16px" }}>       {children}
    </div>);
}
