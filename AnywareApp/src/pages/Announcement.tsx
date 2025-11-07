import React, { useEffect, useState } from "react";
import {
  Box,
  Typography,
} from "@mui/material";
import { useSelector } from "react-redux";
import { getData } from "../custom/useGetData";
import AnnouncementCard from "../component/AnnouncementCard";
// import { getData } from "../api/getData";

export default function Announcement() {
  const [announcements, setAnnouncements] = useState([]);
  type RootState = { setStateMode: boolean };
  const mode = useSelector((state: RootState) => state.setStateMode);
  useEffect(() => {
    const fetchAnnouncements = async () => {
      const annRes = await getData("api/v1/announcement");
      if (Array.isArray(annRes?.data)) {
        setAnnouncements(annRes.data.reverse().slice(0, 2));
      }
    };
    fetchAnnouncements();
  }, []);

  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        gap: 3,
        mt: 2,
        p: 2,
      }}
    >
      <Typography
        variant="h5"
        sx={{
          fontWeight: "bold",
          mb: 2,
          color: mode ? "#fff" : "#222",
        }}
      >
        Latest Announcements
      </Typography>
        <AnnouncementCard announcement={announcements}/>
      {/* {announcements.map((ann, index) => (
        <Fade in={true} timeout={600 + index * 300} key={ann._id}>
          <Card
            sx={{
              backgroundColor: mode ? "#1e1e1e" : "#fff",
              color: mode ? "#e0e0e0" : "#333",
              borderRadius: "16px",
              boxShadow: mode
                ? "0 2px 10px rgba(255,255,255,0.1)"
                : "0 2px 10px rgba(0,0,0,0.1)",
              transition: "transform 0.2s ease, box-shadow 0.2s ease",
              "&:hover": {
                transform: "translateY(-4px)",
                boxShadow: mode
                  ? "0 4px 16px rgba(255,255,255,0.2)"
                  : "0 4px 16px rgba(0,0,0,0.15)",
              },
            }}
          >
            <CardContent>
              <Typography variant="h6" sx={{ fontWeight: "bold", mb: 1 }}>
                {ann.title}
              </Typography>
              <Typography variant="body2" sx={{ mb: 2 }}>
                {ann.description}
              </Typography>

              <Divider sx={{ my: 1, opacity: 0.2 }} />

              <Box
                sx={{
                  display: "flex",
                  justifyContent: "space-between",
                  fontSize: "0.85rem",
                  opacity: 0.7,
                }}
              >
              
              </Box>
            </CardContent>
          </Card>
        </Fade>
      ))} */}
    </Box>
  );
}
