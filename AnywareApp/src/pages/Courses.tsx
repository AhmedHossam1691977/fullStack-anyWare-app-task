
import {
  Box,
  Typography,
  Card,
  CardContent,
  CardActions,
  Button,
  Grid,
  Chip,
} from "@mui/material";
import { useSelector } from "react-redux";

export default function Courses() {
  const mode = useSelector((state: any) => state.setStateMode);

  // 📘 Fake Data
  const courses = [
    {
      id: 1,
      name: "Computer Networks",
      instructor: "Dr. Ahmed Khaled",
      lectures: 12,
      status: "Active",
    },
    {
      id: 2,
      name: "Database Systems",
      instructor: "Prof. Hossam El-Din",
      lectures: 10,
      status: "Upcoming",
    },
    {
      id: 3,
      name: "Web Development",
      instructor: "Eng. Salma Hassan",
      lectures: 14,
      status: "Active",
    },
    {
      id: 4,
      name: "Operating Systems",
      instructor: "Dr. Omar Nabil",
      lectures: 9,
      status: "Completed",
    },
    {
      id: 5,
      name: "AI & Machine Learning",
      instructor: "Dr. Nour El-Deen",
      lectures: 8,
      status: "Active",
    },
  ];

  // 🎨 ألوان الحالة
  const getStatusColor = (status: string) => {
    switch (status) {
      case "Active":
        return "success";
      case "Upcoming":
        return "warning";
      case "Completed":
        return "default";
      default:
        return "primary";
    }
  };

  return (
    <Box
      sx={{
        mt: 2,
        p: 3,
        backgroundColor: mode ? "#121212" : "#fafafa",
        color: mode ? "#fff" : "#000",
        borderRadius: "12px",
        boxShadow: mode
          ? "0 2px 10px rgba(255,255,255,0.1)"
          : "0 2px 10px rgba(0,0,0,0.1)",
      }}
    >
      <Typography
        variant="h5"
        sx={{
          mb: 3,
          fontWeight: "bold",
          color: mode ? "#fff" : "#222",
        }}
      >
        My Courses
      </Typography>

      <Grid container spacing={3}>
        {courses.map((course) => (
          <Grid item xs={12} sm={6} md={4} key={course.id}>
            <Card
              sx={{
                backgroundColor: mode ? "#1e1e1e" : "#fff",
                color: mode ? "#fff" : "#000",
                borderRadius: "16px",
                boxShadow: mode
                  ? "0 2px 10px rgba(255,255,255,0.1)"
                  : "0 2px 10px rgba(0,0,0,0.08)",
                transition: "0.3s",
                "&:hover": {
                  transform: "translateY(-4px)",
                  boxShadow: mode
                    ? "0 4px 12px rgba(255,255,255,0.15)"
                    : "0 4px 12px rgba(0,0,0,0.15)",
                },
              }}
            >
              <CardContent>
                <Typography variant="h6" sx={{ fontWeight: "bold", mb: 1 }}>
                  {course.name}
                </Typography>
                <Typography
                  variant="body2"
                  color={mode ? "#ccc" : "text.secondary"}
                >
                  Instructor: {course.instructor}
                </Typography>
                <Typography
                  variant="body2"
                  color={mode ? "#ccc" : "text.secondary"}
                  sx={{ mt: 1 }}
                >
                  Lectures: {course.lectures}
                </Typography>
                <Chip
                  label={course.status}
                  color={getStatusColor(course.status)}
                  size="small"
                  sx={{ mt: 2 }}
                />
              </CardContent>

              <CardActions sx={{ justifyContent: "flex-end", p: 2 }}>
                <Button
                  variant="contained"
                  sx={{
                    textTransform: "none",
                    backgroundColor: "#00b4d8",
                    "&:hover": { backgroundColor: "#0096c7" },
                  }}
                >
                  View Course
                </Button>
              </CardActions>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
}
