import { useForm } from "react-hook-form";
import {
  Box,
  TextField,
  Button,
  Typography,
  Container,
  Paper,
} from "@mui/material";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { login } from "../store/authState";

type FormValues = {
  email: string;
  password: string;
};

function Login() {
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormValues>();

  const onSubmit = (data: FormValues) => {
    console.log("Login Data:", data);
  };

  type RootState = { setStateMode: boolean };
  const modeData = useSelector((state: RootState) => state.setStateMode);

  const inputStyle = {
    "& .MuiOutlinedInput-root": {
      "& fieldset": {
        borderColor: modeData ? "#fff" : "#1a1a1a",
      },
      "&:hover fieldset": {
        borderColor: modeData ? "#ccc" : "#333",
      },
      "&.Mui-focused fieldset": {
        borderColor: modeData ? "#fff" : "#0a4d68",
      },
    },
    input: {
      color: modeData ? "#fff" : "#000",
    },
    label: {
      color: modeData ? "#fff" : "#000",
    },
  };


    const  disp =useDispatch()
  const handleGuestLogin = () => {
    disp(login())
    navigate("/dashboard");
  };

  return (
    <Container maxWidth="sm">
      <Paper
        elevation={3}
        sx={{
          padding: 4,
          mt: 6,
          backgroundColor: modeData ? "#1a1a1a" : "#fff",
        }}
      >
        <Typography
          variant="h4"
          align="center"
          gutterBottom
          sx={{ color: modeData ? "#fff" : "#1a1a1a" }}
        >
          Login
        </Typography>

        <form onSubmit={handleSubmit(onSubmit)} noValidate>
          <TextField
            sx={inputStyle}
            fullWidth
            label="Email"
            type="email"
            margin="normal"
            {...register("email", {
              required: "Email is required",
              pattern: {
                value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                message: "Enter a valid email",
              },
            })}
            error={!!errors.email}
            helperText={errors.email?.message}
          />

          <TextField
            sx={inputStyle}
            fullWidth
            label="Password"
            type="password"
            margin="normal"
            {...register("password", {
              required: "Password is required",
              minLength: {
                value: 6,
                message: "Password must be at least 6 characters",
              },
            })}
            error={!!errors.password}
            helperText={errors.password?.message}
          />

          <Box textAlign="center" mt={3} display="flex" flexDirection="column" gap={2}>
            <Button
              type="submit"
              variant="contained"
              sx={{
                backgroundColor: modeData ? "#0a4d68" : "#1976d2",
                "&:hover": {
                  backgroundColor: modeData ? "#1565c0" : "#115293",
                },
              }}
            >
              Login
            </Button>

            <Button
              onClick={handleGuestLogin}
              variant="outlined"
              sx={{
                borderColor: modeData ? "#fff" : "#1976d2",
                color: modeData ? "#fff" : "#1976d2",
                "&:hover": {
                  borderColor: modeData ? "#ccc" : "#115293",
                  backgroundColor: modeData ? "#333" : "#f4f4f4",
                },
              }}
            >
              Login as Guest
            </Button>
          </Box>
        </form>
      </Paper>
    </Container>
  );
}

export default Login;
