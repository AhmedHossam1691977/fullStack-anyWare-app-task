import { useEffect, useState } from "react";
import { Box, Grid, Typography } from "@mui/material";
import { getData } from "../custom/useGetData";
import QuizCardStyle from "../component/QuizCardStyle";

export default function Quiz() {
  const [quizzes, setQuizzes] = useState<any[]>([]);

  useEffect(() => {
    const fetchData = async () => {
      const res = await getData("api/v1/quiz");
      if (res?.data) setQuizzes(res.data);
      else if (Array.isArray(res)) setQuizzes(res);
    };

    fetchData();
  }, []);

  return (
    <Box sx={{ p: 4, minHeight: "100vh" }}>
      <Typography variant="h4" sx={{ fontWeight: "bold", color: "#0077b6", mb: 3 }}>
        All Quizzes 📘
      </Typography>

      {quizzes.length > 0 ? (
        <Grid container spacing={3}>
          {quizzes
            .slice() 
            .reverse()
            .map((item) => (
              <QuizCardStyle item={item} />
            ))}
        </Grid>
      ) : (
        <Typography color="text.secondary">No quizzes found.</Typography>
      )}
    </Box>
  );
}
