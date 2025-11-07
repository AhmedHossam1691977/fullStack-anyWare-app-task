import { useForm } from "react-hook-form";
import {
  Box,
  TextField,
  Button,
  Typography,
  Container,
  Paper,
} from "@mui/material";
import { useSelector } from "react-redux";

type FormValues = {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
  confirmPassword: string;
};

function Register() {
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm<FormValues>();

  const onSubmit = (data: FormValues) => {
    console.log("Form Data:", data);
  };

  type RootState = { setStateMode: boolean };
  const modeData = useSelector((state: RootState) => state.setStateMode);

  const inputStyle = {
    "& .MuiOutlinedInput-root": {
      "& fieldset": {
        borderColor: modeData ? "#fff" : "#1a1a1a",
      },
      "&:hover fieldset": {
        borderColor: modeData ? "#fff" : "#333",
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
          sx={{ mt: 8, color: modeData ? "#fff" : "#1a1a1a" }}
        >
          Register
        </Typography>

        <form onSubmit={handleSubmit(onSubmit)} noValidate>
          <TextField
            sx={inputStyle}
            fullWidth
            label="First Name"
            margin="normal"
            {...register("firstName", {
              required: "First name is required",
              minLength: { value: 2, message: "Must be at least 2 characters" },
            })}
            error={!!errors.firstName}
            helperText={errors.firstName?.message}
          />

          <TextField
            sx={inputStyle}
            fullWidth
            label="Last Name"
            margin="normal"
            {...register("lastName", {
              required: "Last name is required",
              minLength: { value: 2, message: "Must be at least 2 characters" },
            })}
            error={!!errors.lastName}
            helperText={errors.lastName?.message}
          />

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

          <TextField
            sx={inputStyle}
            fullWidth
            label="Confirm Password"
            type="password"
            margin="normal"
            {...register("confirmPassword", {
              required: "Please confirm your password",
              validate: (value) =>
                value === watch("password") || "Passwords do not match",
            })}
            error={!!errors.confirmPassword}
            helperText={errors.confirmPassword?.message}
          />

          <Box textAlign="center" mt={3}>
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
              Register
            </Button>
          </Box>
        </form>
      </Paper>
    </Container>
  );
}

export default Register;
