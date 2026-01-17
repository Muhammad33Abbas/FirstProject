import { Box, Typography } from "@mui/material";
import React from "react";
import SleetCard from "./SleetCard";

const sleetNewsData = [
  {
    id: 1,
    title: "How to Experience Winter Hikes ",
    image: "/assets/images/sleetimg1.jpg",
    views: 2450,
    comments: 128,
    likes: 320,
  },
  {
    id: 2,
    title: "Snow AN",
    image: "/assets/images/sleetimg2.jpg",
    views: 3120,
    comments: 89,
    likes: 410,
  },
  {
    id: 3,
    title: "Top Winter Navigation Tip",
    image: "/assets/images/sleetimg3.jpg",
    views: 1980,
    comments: 56,
    likes: 275,
  },
];

const SleetNews = () => {
  return (
    <>
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          flexDirection: "column",
          flexWrap:'wrap'
        }}
      >
        <Typography variant="h2">Sleet News</Typography>
        <Typography sx={{ flexWrap:"wrap", textAlign: "center" }}>
          I'm a paragraph. Click here to add your own text and edit me. It’s
          easy. Just click “Edit Text” or double click me to add your own
          content and make changes to the font.
        </Typography>
      </Box>
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: "17px",
          paddingTop: "45px",
          flexWrap:"wrap"
        }}
      >
        {sleetNewsData.map((item) => (
          <SleetCard
            comments={item.comments}
            image={item.image}
            likes={item.likes}
            title={item.title}
          />
        ))}
        {/* <SleetCard />
        <SleetCard /> */}
      </Box>
    </>
  );
};

export default SleetNews;
