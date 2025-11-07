import React from "react";
import {
  Grid,
  Card,
  CardMedia,
  CardContent,
  Typography,
  Button,
  CardActions,
} from "@mui/material";

export default function Books() {
  const fakeBooks = [
    {
      id: 1,
      title: "JavaScript: The Good Parts",
      author: "Douglas Crockford",
      cover:
        "https://m.media-amazon.com/images/I/71kxa1-0mfL._AC_UF1000,1000_QL80_.jpg",
      description:
        "An in-depth look into the core mechanisms and elegant patterns of JavaScript.",
    },
    {
      id: 2,
      title: "Clean Code",
      author: "Robert C. Martin",
      cover:
        "https://m.media-amazon.com/images/I/41-sN-mzwKL._SX374_BO1,204,203,200_.jpg",
      description:
        "A handbook of agile software craftsmanship and coding best practices.",
    },
    {
      id: 3,
      title: "You Don’t Know JS Yet",
      author: "Kyle Simpson",
      cover:
        "https://m.media-amazon.com/images/I/51bRhyVTVGL._SX331_BO1,204,203,200_.jpg",
      description:
        "A modern deep dive into the JavaScript language mechanics and design.",
    },
  ];

  return (
    <div style={{ padding: "24px" }}>
      <Typography variant="h4" fontWeight="bold" gutterBottom>
        📚 Books
      </Typography>

      <Grid container spacing={3}>
        {fakeBooks.map((book) => (
          <Grid item xs={12} sm={6} md={4} key={book.id}>
            <Card
              sx={{
                borderRadius: "16px",
                boxShadow: 3,
                transition: "0.3s",
                "&:hover": { boxShadow: 6, transform: "translateY(-4px)" },
              }}
            >
              <CardMedia
                component="img"
                height="220"
                image={book.cover}
                alt={book.title}
                sx={{ borderTopLeftRadius: "16px", borderTopRightRadius: "16px" }}
              />
              <CardContent>
                <Typography variant="h6" gutterBottom>
                  {book.title}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  by {book.author}
                </Typography>
                <Typography
                  variant="body2"
                  color="text.primary"
                  sx={{ mt: 1 }}
                >
                  {book.description}
                </Typography>
              </CardContent>
              <CardActions>
                <Button
                  size="small"
                  variant="contained"
                  color="primary"
                  sx={{ ml: 1, mb: 1, borderRadius: "10px" }}
                >
                  View Details
                </Button>
              </CardActions>
            </Card>
          </Grid>
        ))}
      </Grid>
    </div>
  );
}
