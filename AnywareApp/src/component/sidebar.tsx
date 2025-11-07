import React from "react";
import Drawer from "@mui/material/Drawer";
import Box from "@mui/material/Box";
import { useTheme } from "@mui/material/styles";
import useMediaQuery from "@mui/material/useMediaQuery";
import PcLikes from "./navComponent/PcLikes";
import MobileLikesNav from "./navComponent/MobileLikes";
import DashboardIcon from "@mui/icons-material/Dashboard";
import ScheduleIcon from "@mui/icons-material/Schedule";
import SchoolIcon from "@mui/icons-material/School";
import GradeIcon from "@mui/icons-material/Grade";
import EqualizerIcon from "@mui/icons-material/Equalizer";
import CampaignIcon from "@mui/icons-material/Campaign";
import LoginIcon from "@mui/icons-material/Login";
import ExitToAppIcon from "@mui/icons-material/ExitToApp";
import { useDispatch, useSelector } from "react-redux";
import { logout } from "../store/authState";
import { useNavigate } from "react-router-dom";

const drawerWidth = 230;

const menuItems = [
  { text: "Dashboard", url: "/", icon: <DashboardIcon /> },
  { text: "Schedule", url: "/schedule", icon: <ScheduleIcon /> },
  { text: "Courses", url: "/courses", icon: <SchoolIcon /> },
  { text: "Books", url: "/books", icon: <GradeIcon /> },
  { text: "Performance", url: "/performance", icon: <EqualizerIcon /> },
  { text: "Announcement", url: "/announcement", icon: <CampaignIcon /> },
];

const authItems = [
  { text: "Login", url: "/login", icon: <LoginIcon /> },
  { text: "Register", url: "/register", icon: <ExitToAppIcon /> },
];

const Sidebar: React.FC = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));
  const [mobileOpen, setMobileOpen] = React.useState(false);

  const dispatch = useDispatch();
  const navigate = useNavigate();

  type RootState = {
    setStateMode: boolean;
    setAuth: boolean;
  };

  const darkMode = useSelector((state: RootState) => state.setStateMode);
  const token = useSelector((state: RootState) => state.setAuth);

  const handleLogout = () => {
    dispatch(logout());
    navigate("/"); 
  };

  const authMenu = token
    ? [{ text: "Logout", icon: <ExitToAppIcon />, action: handleLogout }]
    : authItems;

  return (
    <Box
      sx={{
        position: "relative",
        backgroundColor: darkMode ? "black" : "#0a4d68",
        color: "white",
      }}
    >
      <MobileLikesNav
        isMobile={isMobile}
        mobileOpen={mobileOpen}
        setMobileOpen={setMobileOpen}
      />
      <Drawer
        variant={isMobile ? "temporary" : "permanent"}
        open={isMobile ? mobileOpen : true}
        onClose={() => setMobileOpen(false)}
        ModalProps={{ keepMounted: true }}
        sx={{
          "& .MuiDrawer-paper": {
            width: drawerWidth,
            boxSizing: "border-box",
            backgroundColor: darkMode ? "#1a1a1a" : "#0a4d68",
            color: "white",
            border: "none",
          },
        }}
      >
        <PcLikes
          auth={authMenu}
          menuItems={menuItems}
          isMobile={isMobile}
          setMobileOpen={setMobileOpen}
        />
      </Drawer>
    </Box>
  );
};

export default Sidebar;
