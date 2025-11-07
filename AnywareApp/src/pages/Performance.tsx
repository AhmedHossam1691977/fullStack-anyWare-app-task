
import {
  Grid,
  Card,
  CardContent,
  Typography,
  LinearProgress,
  Box,
} from "@mui/material";
import TrendingUpIcon from "@mui/icons-material/TrendingUp";
import EmojiEventsIcon from "@mui/icons-material/EmojiEvents";
import AssignmentTurnedInIcon from "@mui/icons-material/AssignmentTurnedIn";
import AccessTimeIcon from "@mui/icons-material/AccessTime";

export default function Performance() {
  const performanceData = [
    {
      title: "Average Grade",
      value: "87%",
      progress: 87,
      icon: <TrendingUpIcon sx={{ fontSize: 36, color: "#1976d2" }} />,
    },
    {
      title: "Quizzes Completed",
      value: "14 / 16",
      progress: 88,
      icon: <AssignmentTurnedInIcon sx={{ fontSize: 36, color: "#388e3c" }} />,
    },
    {
      title: "Attendance Rate",
      value: "93%",
      progress: 93,
      icon: <AccessTimeIcon sx={{ fontSize: 36, color: "#f57c00" }} />,
    },
    {
      title: "Achievements",
      value: "5 Badges",
      progress: 100,
      icon: <EmojiEventsIcon sx={{ fontSize: 36, color: "#9c27b0" }} />,
    },
  ];

  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h4" fontWeight="bold" gutterBottom>
        📈 Performance Overview
      </Typography>

      <Grid container spacing={3}>
        {performanceData.map((item, index) => (
          <Grid item xs={12} sm={6} md={3} key={index}>
            <Card
              sx={{
                p: 2,
                borderRadius: "16px",
                boxShadow: 3,
                transition: "0.3s",
                "&:hover": { boxShadow: 6, transform: "translateY(-4px)" },
              }}
            >
              <CardContent>
                <Box
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    mb: 1,
                  }}
                >
                  {item.icon}
                  <Typography
                    variant="h6"
                    fontWeight="bold"
                    color="text.primary"
                  >
                    {item.value}
                  </Typography>
                </Box>
                <Typography
                  variant="body2"
                  color="text.secondary"
                  sx={{ mb: 1 }}
                >
                  {item.title}
                </Typography>
                <LinearProgress
                  variant="determinate"
                  value={item.progress}
                  sx={{
                    height: 8,
                    borderRadius: 5,
                    backgroundColor: "#e0e0e0",
                  }}
                />
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
}
