import {
  Avatar,
  Box,
  IconButton,
  InputBase,
  Toolbar,
  Typography,
  AppBar,
} from "@mui/material";
import { useSelector } from "react-redux";
import { styled } from "@mui/material/styles";
import NotificationsIcon from "@mui/icons-material/Notifications";
import MailIcon from "@mui/icons-material/Mail";

export default function AppBarDash() {
  const drawerWidth = 230;

  type RootState = { setStateMode: boolean };
  const data = useSelector((state: RootState) => state.setStateMode);

  const SearchInput = styled(InputBase)(({ theme }) => ({
    color: "inherit",
    "& .MuiInputBase-input": {
      padding: "6px 10px",
      width: "20ch",
      background: "#fff",
      borderRadius: "20px",
      color: "#000",
      [theme.breakpoints.down("sm")]: {
        display: "none",
      },
    },
  }));

  return (
    <AppBar
      position="relative"
      sx={{
        ml: { md: `${drawerWidth}px` },
        width: { md: `calc(100% - ${drawerWidth}px)` },
        backgroundColor: data ? "#000" : "#fff",
        color: data ? "#fff" : "#000",
        boxShadow: "none",
        borderBottom: "1px solid #e0e0e0",
        mt: { xs: "0px", md: 0 },
      }}
    >
      <Toolbar
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <Typography
          variant="h6"
          noWrap
          component="div"
          sx={{ color: data ? "#fff" : "#000" }}
        >
          Welcome, <strong>Ahmed</strong>
        </Typography>

        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            gap: 2,
            color: data ? "#fff" : "#000",
          }}
        >
          <SearchInput placeholder="Search…" />
          <IconButton color="inherit">
            <NotificationsIcon />
          </IconButton>
          <IconButton
            color="inherit"
            sx={{ display: { xs: "none", sm: "inline-flex" } }} 
          >
            <MailIcon />
          </IconButton>
          <Avatar alt="User" src="/static/images/avatar/1.jpg" />
        </Box>
      </Toolbar>
    </AppBar>
  );
}
