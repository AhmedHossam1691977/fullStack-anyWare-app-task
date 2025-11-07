import React, { useEffect } from "react";
import { Outlet } from "react-router-dom";
import Box from "@mui/material/Box";
import Sidebar from "../component/sidebar";
import { useSelector } from "react-redux";
import AppBarDash from "../component/AppBarDash";

const Layout: React.FC = () => {
  const drawerWidth = 230;

  type RootState = { setStateMode: boolean };
  const data = useSelector((state: RootState) => state.setStateMode);

  useEffect(() => {
    document.body.style.backgroundColor = data ? "#121212" : "#f5f5f5";
    document.body.style.color = data ? "white" : "black";
  }, [data]);





  return (
    <>
      <Sidebar />

<AppBarDash />
      <Box
        sx={{
          marginLeft: { md: `${drawerWidth}px` },
          mt: 0,
          p: 3,
          minHeight: "100vh",
          backgroundColor: data ? "#121212" : "#f5f5f5",
        }}
      >
        <Outlet />
      </Box>
    </>
  );
};

export default Layout;
