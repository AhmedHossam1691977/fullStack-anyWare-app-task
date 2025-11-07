import {
  Box,
  Typography,
  Card,
  Button,
  Grid,
} from "@mui/material";
import { getData } from "../custom/useGetData";
import { useEffect, useState } from "react";

import AnnouncementCard from "../component/AnnouncementCard";
import QuizCards from '../component/QuizCards';
import { useSelector } from "react-redux";


export default function Dashboard() {
  const [quizData, setQuizData] = useState<any[]>([]);
  const [announcement, setAnnouncement] = useState<any[]>([]);

    type RootState = { setStateMode: boolean };
  const data = useSelector((state: RootState) => state.setStateMode);

  useEffect(() => {
    const fetchData = async () => {
      const res = await getData("api/v1/quiz");
      let quizzes = [];

      if (res?.data) {
        quizzes = res.data;
      } else if (Array.isArray(res)) {
        quizzes = res;
      }

      const lastTwo = quizzes.slice(-2).reverse();
      setQuizData(lastTwo);
const annRes = await getData("api/v1/announcement");

if (Array.isArray(annRes)) {
  const lastTwo = annRes.slice(-3).reverse(); 
  setAnnouncement(lastTwo);
} else if (annRes?.data) {
  const lastTwo = annRes.data.slice(-3).reverse(); 
  setAnnouncement(lastTwo);
}

    };

    fetchData();
  }, []);

  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h5" sx={{ fontWeight: "bold", mb: 2 }}>
        EXAMS TIME
      </Typography>

      <Card
        sx={{
          background:data?"linear-gradient(90deg, #02131cff, #00b4d8)": "linear-gradient(90deg, #0077b6, #00b4d8)",
          color: "white",
          borderRadius: "16px",
          mb: 4,
          p: 3,
        }}
      >
        <Typography variant="h6" sx={{ fontWeight: "bold" }}>
          Here we are. Are you ready to fight? 💪
        </Typography>
        <Typography variant="body1" sx={{ mt: 1, opacity: 0.9 }}>
          Don’t worry, we prepared some tips to be ready for your exams.
        </Typography>
        <Typography variant="body2" sx={{ fontStyle: "italic", mt: 1 }}>
          "Nothing happens until something moves" – Albert Einstein
        </Typography>
        <Button
          variant="contained"
          sx={{
            mt: 2,
            backgroundColor: "white",
            color: "#0077b6",
            textTransform: "none",
            "&:hover": { backgroundColor: "#f0f0f0" },
          }}
        >
          View exams tips
        </Button>
      </Card>

      <Grid container spacing={3}>
        <Grid item xs={12} md={8}>
          <Typography
            variant="h6"
            sx={{ fontWeight: "bold", mb: 2, color: "#0077b6" }}
          >
            Announcements
          </Typography>
          <AnnouncementCard announcement={announcement}/>
        </Grid>

        <Grid item xs={12} md={4}>
          <Typography
            variant="h6"
            sx={{ fontWeight: "bold", mb: 2, color: "#0077b6" }}
          >
            What’s due
          </Typography>
          
        <QuizCards quizData={quizData}/>
        </Grid>
      </Grid>
    </Box>
  );
}
