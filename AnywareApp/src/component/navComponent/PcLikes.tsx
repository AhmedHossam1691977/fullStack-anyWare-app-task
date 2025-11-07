import React from "react";
import { Box, List, ListItem, ListItemButton, ListItemIcon, ListItemText, Divider, Typography } from "@mui/material";
import { Link } from "react-router-dom";

import ButtonThem from "./ButtonThem";
import { useSelector } from "react-redux";
interface MenuItem {
  text: string;
  url?: string; 
  icon: React.ReactNode;
  action?: () => void; 
}

interface PcLikesProps {
  menuItems: MenuItem[];
  auth: MenuItem[];
  isMobile: boolean;
  setMobileOpen: (value: boolean) => void;
}

const PcLikes: React.FC<PcLikesProps> = ({ menuItems, auth, isMobile, setMobileOpen }) => {
  const [active, setActive] = React.useState<string>("Dashboard");
  const drawerWidth = 230;
  type RootState = { setStateMode: boolean };
  const data = useSelector((state: RootState) => state.setStateMode);
  
  const renderMenuList = (items: MenuItem[]) => (
    <List>
      {items.map((item) => (
        <ListItem key={item.text} disablePadding>
          <ListItemButton
            component={item.url && !item.action ? Link : "button"}
            to={item.url}
            onClick={() => {
              setActive(item.text);
              if (isMobile) setMobileOpen(false);

      
              if (item.action) item.action();
            }}
            sx={{
              padding: "10px 20px",
              margin: "5px 0",
              borderRadius: "8px",
              backgroundColor:
                active === item.text
                  ? data
                    ? "#333"
                    : "#0E6BA8"
                  : "transparent",
              "&:hover": {
                backgroundColor: data ? "#333" : "#0E6BA8",
              },
            }}
          >
            <ListItemIcon sx={{ color: active === item.text ? "#fff" : "#ddd", minWidth: "35px" }}>
              {item.icon}
            </ListItemIcon>
            <ListItemText
              primary={item.text}
              sx={{ color: active === item.text ? "#fff" : "#ddd" }}
            />
          </ListItemButton>
        </ListItem>
      ))}
    </List>
  );

  const drawerContent = (
    <Box
      sx={{
        width: drawerWidth,
        backgroundColor: data ? "#1a1a1a" : "#0a4d68",
        color: "white",
        height: "100vh",
        display: "flex",
        flexDirection: "column",
        justifyContent: "flex-start",
        py: 2,
      }}
    >
      <Box>
        <Box sx={{ textAlign: "center", fontWeight: "bold", fontSize: 22, mb: 2 }}>
          Coligo
        </Box>

      {/* button them  */}
        <Box sx={{ textAlign: "center", mb: 2 }}>
        <ButtonThem/>
        </Box>

        {renderMenuList(menuItems)}

        <Divider sx={{ my: 2, borderColor: data ? "#555" : "#ccc" }} />
        <Typography sx={{ px: 2, color: "#aaa", fontSize: 12 }}>AUTH</Typography>
        {renderMenuList(auth)}
      </Box>
    </Box>
  );

  return <>{drawerContent}</>;
};

export default PcLikes;
