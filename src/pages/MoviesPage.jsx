import React, { useEffect, useState } from "react";
import client from "../../Contentful";
import MovieCard from "../components/MovieCard";
import { Container, Box, Typography, Grid, Paper,TextField } from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";


function MoviesPage() {
  const [movies, setMovies] = useState([]);
  const [searchTerm,setSearchTerm]=useState("")

  useEffect(() => {
    client
      .getEntries({ content_type: "movieList" })
      .then((res) => setMovies(res.items))
      .catch(console.error);
  }, []);

   // Filter movies by search term (title or genre)
  const filteredMovies = movies.filter((movie) => {
    const { title, genre } = movie.fields;
    return (
      title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      genre.toLowerCase().includes(searchTerm.toLowerCase())
    );
  });
  return (
    <Container maxWidth="100%" sx={{ mt: 3 }}>
      <Paper
        elevation={3}
        sx={{
          p: 2,
          borderRadius: 2,
          background: "linear-gradient(to right, #f3e7e9, #e3eeff)",
          border: "1px solid #ccc",
        }}
      >
        {/* Title */}
         <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            pb: 1,
            mb: 2,
            borderBottom: "1px solid #ccc",
          }}
        >
          <Typography
            variant="h4"
            sx={{
              fontFamily: "Arial, sans-serif",
            }}
          >
           Movies List
          </Typography>

          {/* Search Input */}
          <TextField
            variant="outlined"
            size="small"
            placeholder="Search by name or genre..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            sx={{ width: 250 }}
            InputProps={{
              startAdornment:<SearchIcon/>
            }}
          />
        </Box>

        {/* Movie Grid */}
          <Box sx={{ mt: 2 }}>
          <Grid container spacing={3}>
            {filteredMovies.length > 0 ? (
              filteredMovies.map((movie) => (
                <Grid item xs={12} sm={6} md={3} key={movie.sys.id}>
                  <MovieCard id={movie.sys.id} movie={movie.fields} />
                </Grid>
              ))
            ) : (
              <Typography
                variant="h6"
                align="center"
                sx={{ width: "100%", mt: 4, color: "#777" }}
              >
                No movies found.
              </Typography>
            )}
          </Grid>
        </Box>
      </Paper>
    </Container>
  );
}

export default MoviesPage;
