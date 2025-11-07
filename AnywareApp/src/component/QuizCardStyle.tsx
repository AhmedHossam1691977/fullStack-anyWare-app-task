
import { Button, CardContent, Typography } from '@mui/material';
import { useSelector } from 'react-redux';

export default function QuizCardStyle({item}) {
  
          type RootState = { setStateMode: boolean };
  const data = useSelector((state: RootState) => state.setStateMode);

    const cardStyle = {
    borderRadius: "12px",
    fontWeight: "bold" ,
    color:data? "white":"black"
  };

  return <>
  

  <CardContent sx={{backgroundColor:data? "#000000ff" :"#ffffffff"}}>
                <Typography
                  variant="subtitle1"
                  sx={{ fontWeight: "bold", color: "green" }}
                >
                  {item.state}
                </Typography>

                <Typography variant="subtitle1" sx={cardStyle}>
                  {item.title}
                </Typography>

                <Typography variant="body2" sx={cardStyle}>
                  Subject: {item.subject}
                </Typography>

                <Typography variant="body2" sx={cardStyle}>
                  Marks: {item.totalMarks}
                </Typography>

                <Typography variant="caption" sx={cardStyle}>
                  Due:{" "}
                  {item.dueDate
                    ? new Date(item.dueDate).toLocaleString()
                    : "No due date"}
                </Typography>

                <Button
                  fullWidth
                  variant="contained"
                  sx={{
                    mt: 2,
                    textTransform: "none",
                    backgroundColor:data? "#064856ff" :"#00b4d8",
                    "&:hover": { backgroundColor: "#0096c7" },
                  }}
                >
                  Start Quiz
                </Button>
              </CardContent>

  </>
}
