import React from "react";
import { Box, Grid, Typography, Paper, IconButton } from "@mui/material";
import instagram from "../../assets/insta.svg";
import whatsapp from "../../assets/whatsapp.svg";

export default function Footer() {
  return (
    <Box
      sx={{
        margin: "0 auto",
        padding: "80px 40px",
      }}
    >
      <Typography
        variant="h4"
        gutterBottom
        sx={{
          fontFamily: "Montserrat, sans-serif", 
          fontWeight: 600,                      
          fontSize: "clamp(30px, 6vw, 64px)",
          textAlign: "left",
          marginBottom: 5,
        }}
      >
        Contact
      </Typography>
      <Grid container spacing={4}>
        <Grid item xs={12} sm={8} md={8}>
          <Paper
            elevation={0}
            sx={{
              padding: 4,
              display: "flex",
              flexDirection: "column",
              textAlign: "left",
              alignItems: "flex-start",
              justifyContent: "center",
              height: "150px",
              backgroundColor: "#F1F3F4",
              borderRadius: "12px",
            }}
          >
            <Typography
              sx={{
                fontFamily: "Montserrat, sans-serif",
                fontWeight: 600,
                fontSize: 20,
                color: "#8B8B8B",
              }}
            >
              Phone
            </Typography>
            <Typography
              sx={{
                fontFamily: "Montserrat, sans-serif",
                fontWeight: 600,
                fontSize: "clamp(18px, 3.5vw, 40px)",
                color: "#282828",
              }}
            >
              +49 130 1488 11 11
            </Typography>
          </Paper>
        </Grid>
        <Grid item xs={12} sm={4} md={4}>
          <Paper
            elevation={0}
            sx={{
              padding: 4,
              display: "flex",
              flexDirection: "column",
              alignItems: "flex-start",
              justifyContent: "center",
              height: "150px",
              backgroundColor: "#F1F3F4",
              borderRadius: "12px",
              textAlign: "left",
            }}
          >
            <Box
              sx={{
                display: "flex",
                flexDirection: "column",
                alignItems: "left",
                margin: 0,
              }}
            >
              <Typography
                sx={{
                  fontFamily: "Montserrat, sans-serif",
                  fontWeight: 600,
                  fontSize: 20,
                  color: "#8B8B8B",
                }}
              >
                Socials
              </Typography>
              <Box sx={{ display: "flex", alignItems: "center" }}>
                <IconButton sx={{ paddingLeft: 0, "&:hover": { backgroundColor: "transparent" } }}>
                  <a href="https://www.instagram.com">
                    <img src={instagram} alt="logo" style={{ height: "38px" }} />
                  </a>
                </IconButton>
                <IconButton sx={{ "&:hover": { backgroundColor: "transparent" } }}>
                  <a href="https://www.whatsapp.com">
                    <img src={whatsapp} alt="logo" style={{ height: "38px" }} />
                  </a>
                </IconButton>
              </Box>
            </Box>
          </Paper>
        </Grid>
        <Grid item xs={12} sm={8} md={8}>
          <Paper
            elevation={0}
            sx={{
              padding: 4,
              display: "flex",
              flexDirection: "column",
              textAlign: "left",
              alignItems: "flex-start",
              justifyContent: "center",
              backgroundColor: "#F1F3F4",
              borderRadius: "12px",
              height: "190px",
            }}
          >
            <Typography
              sx={{
                fontFamily: "Montserrat, sans-serif",
                fontWeight: 600,
                fontSize: 20,
                color: "#8B8B8B",
              }}
            >
              Address
            </Typography>
            <Typography
              sx={{
                fontFamily: "Montserrat, sans-serif",
                fontWeight: 600,
                fontSize: "clamp(18px, 3.5vw, 40px)",
                width: "85%",
                color: "#282828",
              }}
            >
              Wallstraße 9-13, 10179 Berlin, Deutschland
            </Typography>
          </Paper>
        </Grid>
        <Grid item xs={12} sm={4} md={4}>
          <Paper
            elevation={0}
            sx={{
              padding: 4,
              display: "flex",
              flexDirection: "column",
              textAlign: "left",
              alignItems: "flex-start",
              justifyContent: "center",
              backgroundColor: "#F1F3F4",
              borderRadius: "12px",
              height: "190px",
            }}
          >
            <Typography
              sx={{
                fontFamily: "Montserrat, sans-serif",
                fontWeight: 600,
                fontSize: 20,
                color: "#8B8B8B",
              }}
            >
              Working Hours
            </Typography>
            <Typography
              sx={{
                fontFamily: "Montserrat, sans-serif",
                fontWeight: 600,
                fontSize: "clamp(18px, 3.5vw, 40px)",
                color: "#282828",
              }}
            >
              24 hours a day
            </Typography>
          </Paper>
        </Grid>
        <Grid item xs={12}>
          <Box />
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d8051.073343247963!2d6.7715815!3d51.2283046!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x47b8c97c8a4e5c9d%3A0x4e9c8f6b8c8f6b8c!2sAltstadt%2C%2040213%20D%C3%BCsseldorf%2C%20Germany!5e0!3m2!1sen!2sus!4v1641229612815!5m2!1sen!2sus"
            width="100%"
            height="350"
            style={{ border: 0, borderRadius: "12px" }}
            allowFullScreen=""
            loading="lazy"
            title="Google Maps Location"
          ></iframe>
        </Grid>
      </Grid>
    </Box>
  );
}
