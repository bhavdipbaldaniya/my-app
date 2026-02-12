"use client";
import "../styles/globals.css";
import { store } from "./store";
import { Provider } from "react-redux";


export default function RootLayout({ children }) {
  return (
    <Provider store={store}>
      <html lang="en" suppressHydrationWarning>
        <body suppressHydrationWarning>
          {children}
        </body>
      </html>
    </Provider>
  );
}
