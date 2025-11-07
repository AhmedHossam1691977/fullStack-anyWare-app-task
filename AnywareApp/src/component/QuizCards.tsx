import { Box, Button, Card, Typography } from "@mui/material";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import QuizCardStyle from "./QuizCardStyle";


export interface Quiz {
  _id: string;
  title: string;
  subject: string;
  totalMarks: number;
  state: string;
  dueDate?: string;
}


interface QuizCardsProps {
  quizData?: Quiz[];
}

export default function QuizCards({ quizData = [] }: QuizCardsProps) {
  const navigate = useNavigate();
    console.log(quizData);
    
        type RootState = { setStateMode: boolean };
  const data = useSelector((state: RootState) => state.setStateMode);





  return (
    <>
      {quizData.length > 0 ? (
        <>
          {quizData.map((item) => (
            <Card
              key={item._id}
              sx={{
                mb: 2,
                borderRadius: "12px",
                backgroundColor:data? "black": "white",
                boxShadow: "0 2px 10px rgba(239, 231, 231, 0.05)",
              }}
            >
            <QuizCardStyle  item={item}/>
            </Card>
          ))}

          <Box sx={{ textAlign: "center", mt: 2 }}>
            <Button
              onClick={() => navigate("/quiz")}
              variant="outlined"
              sx={{
                textTransform: "none",
                borderColor: "#00b4d8",
                color: "#00b4d8",
                "&:hover": {
                  backgroundColor: "#e0f7fa",
                  borderColor: "#00b4d8",
                },
              }}
            >
              View More
            </Button>
          </Box>
        </>
      ) : (
        <Typography color="text.secondary">No quizzes available</Typography>
      )}
    </>
  );
}
