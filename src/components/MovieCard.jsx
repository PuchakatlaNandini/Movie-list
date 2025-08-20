import React from "react";
import { Link } from "react-router-dom";
import { Card, CardContent, CardMedia, Typography, Box } from "@mui/material";

const MovieCard = ({ movie, id }) => {
  if (!movie) return null;

  const { title, poster } = movie;

  return (
    <Link
      to={`/movie/${id}`}
      style={{ textDecoration: "none", color: "inherit" }}
    >
      <Card
        sx={{
          width: 260,
          borderRadius: 2,
          boxShadow: 3,
          transition: "transform 0.2s, box-shadow 0.2s",
          "&:hover": {
            transform: "scale(1.05)",
            boxShadow: 6,
          },
        }}
      >
  
        {poster && (
          <CardMedia
            component="img"
            height="180"
            image={poster.fields.file.url}
            alt={title}
            sx={{ objectFit: "cover" }}
          />
        )}

  
        <CardContent>
          <Typography
            variant="h6"
            // component="div"
            textAlign="center"
            fontWeight="bold"
          >
            {title}
          </Typography>
        </CardContent>
      </Card>
    </Link>
  );
};

export default MovieCard;
