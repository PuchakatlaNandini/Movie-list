import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import client from "../../Contentful";
import {
    Container,
    Typography,
    Box,
    Paper,
    Button,
    CircularProgress,
} from "@mui/material";
import StarIcon from '@mui/icons-material/Star';
import StarBorderIcon from '@mui/icons-material/StarBorder';
import { blue } from "@mui/material/colors";

function MovieDetails() {
    const { id } = useParams();
    const [movie, setMovie] = useState(null);
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();

    useEffect(() => {
        client
            .getEntry(id)
            .then((res) => {
                setMovie(res.fields);
                setLoading(false);
            })
            .catch(console.error);
    }, [id]);

    if (loading || !movie) {
        return (
            <Box display="flex" justifyContent="center" alignItems="center" minHeight="60vh">
                <CircularProgress />
            </Box>
        );
    }

    const { title, poster, rating, description, trailerLink } = movie;

    const descText =
        typeof description === "string"
            ? description
            : description?.content?.[0]?.content?.[0]?.value || "";

    const handleNavigate = () => {
        navigate("/");
    };

    const numericRating = parseFloat(rating) || 0

    const formattedDate = new Date(movie.releaseDate).toLocaleDateString("en-US");


    return (
        <Container maxWidth="100%" sx={{
            backgroundImage: `url(${poster.fields.file.url})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
            minHeight: "100vh",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            p: 1,
        }}
        >
            <Paper
                elevation={6}
                sx={{
                    maxWidth: 900,
                    p: 2,
                    pl: 10,
                    borderRadius: 3,
                    backgroundColor: "rgba(255, 255, 255, 0.7)",
                    backdropFilter: "blur(8px)",
                    
                }}
            >
                {/* Title */}
                <Typography variant="h4" component="h1" sx={{ fontWeight: "bold" }}>
                    {title}
                </Typography>

                {/* Poster */}
                {poster && (
                    <Box
                        component="img"
                        src={poster.fields.file.url}
                        alt={title}
                        sx={{
                            width: "50%",
                            borderRadius: 2,
                            objectFit: "cover",
                            mb: 2,
                        }}
                    />
                )}

                {/*Release Date */}
                <Typography variant="h6">
                    <span style={{ color: "#1976d2", fontWeight: "bold" }}>Release Date:</span>{" "}
                    <span style={{ color: "#000" }}>{formattedDate}</span>
                </Typography>

                {/* Genre*/}
                <Typography variant="h6">
                    <span style={{ color: "#1976d2", fontWeight: "bold" }}>Genre:</span>{" "}
                    <span style={{ color: "#000" }}>{movie.genre || "N/A"}</span>
                </Typography>

                {/* Description */}
                <Typography variant="h6" sx={{ textAlign: "left", maxWidth: "75%" }}>
                    <span style={{ color: "#1976d2", fontWeight: "bold" }}>Synopsis:</span>{" "}
                    <span style={{ color: "#000" }}>{descText}</span>
                </Typography>
                {/*Director*/}
                <Typography variant="h6">
                    <span style={{ color: "#1976d2", fontWeight: "bold" }}>Director:</span>{" "}
                    <span style={{ color: "#000" }}>{movie.director || "Unknown"}</span>
                </Typography>

                {/* Rating */}
                <Box display="flex" alignItems="center" gap={0.5}>
                    {[...Array(5)].map((_, i) =>
                        i < numericRating ? (
                            <StarIcon key={i} sx={{ color: "#fbc02d" }} />
                        ) : (
                            <StarBorderIcon key={i} sx={{ color: "#fbc02d" }} />
                        )
                    )}
                    <Typography variant="body1" sx={{ ml: 1, color: "#000" }}>
                        {numericRating}/5
                    </Typography>
                </Box>


                {/* Watch Trailer Button */}
                {trailerLink && (
                    <Box sx={{ mt: 2 }}>
                        <Button
                            variant="contained"
                            color="secondary"
                            onClick={() => window.open(trailerLink, "_blank")}
                        >
                            🎬 Watch Trailer
                        </Button>
                    </Box>
                )}
                {/* Back Button */}
                <Box sx={{ mt: 2 }}>
                    <Button variant="contained" color="primary" onClick={handleNavigate}>
                        Back to Home
                    </Button>
                </Box>
            </Paper>
        </Container>
    );
}

export default MovieDetails;
