
import {
  Box,
  Typography,
  Table,
  TableHead,
  TableBody,
  TableRow,
  TableCell,
  Paper,
} from "@mui/material";
import { useSelector } from "react-redux";

export default function Schedule() {
  const mode = useSelector((state: any) => state.setStateMode);

  // 🎓 Fake Data
  const scheduleData = [
    {
      id: 1,
      course: "Computer Networks",
      day: "Sunday",
      time: "9:00 AM - 11:00 AM",
      room: "Lab 3",
      instructor: "Dr. Ahmed Khaled",
    },
    {
      id: 2,
      course: "Database Systems",
      day: "Monday",
      time: "10:00 AM - 12:00 PM",
      room: "Room 201",
      instructor: "Prof. Hossam El-Din",
    },
    {
      id: 3,
      course: "Web Development",
      day: "Tuesday",
      time: "12:00 PM - 2:00 PM",
      room: "Room 105",
      instructor: "Eng. Salma Hassan",
    },
    {
      id: 4,
      course: "Operating Systems",
      day: "Wednesday",
      time: "8:00 AM - 10:00 AM",
      room: "Lab 2",
      instructor: "Dr. Omar Nabil",
    },
    {
      id: 5,
      course: "AI & Machine Learning",
      day: "Thursday",
      time: "11:00 AM - 1:00 PM",
      room: "Room 303",
      instructor: "Dr. Nour El-Deen",
    },
  ];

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
        sx={{ mb: 3, fontWeight: "bold", color: mode ? "#fff" : "#222" }}
      >
        Weekly Schedule
      </Typography>

      <Paper
        sx={{
          width: "100%",
          overflow: "hidden",
          backgroundColor: mode ? "#1e1e1e" : "#fff",
          borderRadius: "12px",
        }}
      >
        <Table>
          <TableHead>
            <TableRow
              sx={{
                backgroundColor: mode ? "#2c2c2c" : "#f0f0f0",
              }}
            >
              <TableCell sx={{ fontWeight: "bold", color: mode ? "#fff" : "#000" }}>Course</TableCell>
              <TableCell sx={{ fontWeight: "bold", color: mode ? "#fff" : "#000" }}>Day</TableCell>
              <TableCell sx={{ fontWeight: "bold", color: mode ? "#fff" : "#000" }}>Time</TableCell>
              <TableCell sx={{ fontWeight: "bold", color: mode ? "#fff" : "#000" }}>Room</TableCell>
              <TableCell sx={{ fontWeight: "bold", color: mode ? "#fff" : "#000" }}>Instructor</TableCell>
            </TableRow>
          </TableHead>

          <TableBody>
            {scheduleData.map((row) => (
              <TableRow
                key={row.id}
                sx={{
                  "&:hover": {
                    backgroundColor: mode ? "#2a2a2a" : "#f9f9f9",
                    transition: "0.2s",
                  },
                }}
              >
                <TableCell>{row.course}</TableCell>
                <TableCell>{row.day}</TableCell>
                <TableCell>{row.time}</TableCell>
                <TableCell>{row.room}</TableCell>
                <TableCell>{row.instructor}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Paper>
    </Box>
  );
}
