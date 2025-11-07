import { Avatar, Box, Card, CardContent, Typography } from "@mui/material";
import { useSelector } from "react-redux";

interface CreatedBy {
  userName?: string;
}

export interface Announcement {
  createdBy?: CreatedBy;
  createdAt?: string;
  title?: string;
  description?: string;
}

interface AnnouncementCardProps {
  announcement?: Announcement[];
}

export default function AnnouncementCard({ announcement = [] }: AnnouncementCardProps) {


          type RootState = { setStateMode: boolean };
  const data = useSelector((state: RootState) => state.setStateMode);


  const cardStyle = {
    borderRadius: "12px",
    fontWeight: "bold" ,
    color:data? "white":"black",
    display: "block"
  };



  return (
    <>
      {Array.isArray(announcement) && announcement.length > 0 ? (
        announcement.map((a, i) => (
          <Card
            key={i}
            sx={{
              mb: 2,
              borderRadius: "12px",
              backgroundColor:data? "black": "white",
              boxShadow: "0 2px 10px rgba(0,0,0,0.05)",
            }}
          >
            <CardContent sx={{ display: "flex", gap: 2 }}>
              <Avatar>{a?.createdBy?.userName?.[0]?.toUpperCase() || "A"}</Avatar>
              <Box>
                <Typography variant="subtitle1" sx={cardStyle}>
                  {a.createdBy?.userName || "Unknown"}
                </Typography>
                <Typography
                  variant="caption"
                  color="text.secondary"
                  sx={cardStyle}
                >
                  {a.createdAt
                    ? new Date(a.createdAt).toLocaleString()
                    : "No date"}
                </Typography>
                <Typography variant="body1" sx={cardStyle}>
                  {a.title || "Untitled"}
                </Typography>
                <Typography variant="body2"  sx={cardStyle}>
                  {a.description || "No description available"}
                </Typography>
              </Box>
            </CardContent>
          </Card>
        ))
      ) : (
        <Typography  sx={cardStyle}>
          No announcements available
        </Typography>
      )}
    </>
  );
}
