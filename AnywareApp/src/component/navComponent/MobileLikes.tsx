import React from "react";
import { Box, Typography, IconButton } from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";

interface MobileLikesProps {
  isMobile: boolean;
  mobileOpen: boolean;
  setMobileOpen: (value: boolean) => void;
}



const MobileLikesNav: React.FC<MobileLikesProps> = ({ isMobile, mobileOpen, setMobileOpen }) => {
  return (
    <>
      {isMobile && (
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            px: 2,
            py: 1,
            backgroundColor: "#0a4d68",
            color: "white",
          }}
        >
          <IconButton
            color="inherit"
            edge="start"
            onClick={() => setMobileOpen(!mobileOpen)}
          >
            <MenuIcon />
          </IconButton>
          <Typography variant="h6" sx={{ fontWeight: "bold" }}>
            Coligo
          </Typography>
        </Box>
      )}
    </>
  );
};

export default MobileLikesNav;
