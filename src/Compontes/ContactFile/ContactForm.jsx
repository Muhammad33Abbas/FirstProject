import { Box, Container, TextField, Typography } from "@mui/material";
import React from "react";

const ContactForm = () => {
  return (
    <>
    <Box sx={{display:'flex', alignItems:'center', justifyContent:"center", flexDirection:'column', padding:'30px'}}>
      <Typography variant="h3">Contact Us</Typography>
      <Typography variant="body2">
        For tour enquiries or any questions, please use the form below and we
        will get back to you.
      </Typography>
      </Box>

          <Container sx={{ paddingBottom:"30px",display:"flex", alignItems:"center", justifyContent:'center'}}>
      
      <Box
        sx={{
          // display: "flex",
          // alignItems: "start",
          
          // justifyContent: "center",
        
          // flexDirection: "column",
         
          // height:"500px",
          // width:'500px',
          // border:'1px solid black'
           width: "100%",
          maxWidth: 600,
          bgcolor: "#fafafa",
          p: 4,
          borderRadius: 2,
          boxShadow: 3,
          
        }}
      >
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            paddingBottom:"10px"
        
          }}
          
        >
          <TextField
            type="text"
            label="First Name"
            variant="outlined"
            // placeholder='First Name'
            
          />

          <TextField type="text" label="last Name" />
        </Box>
        <TextField sx={{  paddingBottom:"10px"}} type="text" label="Email" fullWidth  />

        <TextField  sx={{  paddingBottom:"10px"}} type="text" label="Subject" fullWidth />
        <TextField  sx={{  paddingBottom:"10px"}} type="text" label="Leave us a Message"  fullWidth />
      </Box>
    </Container>
    </>
  );
};

export default ContactForm;
// import { Box, Container, Grid, TextField, Typography, Button } from "@mui/material";
// import React from "react";

// const ContactForm = () => {
//   return (
//     <Container
//       sx={{
//         py: 6,
//         display: "flex",
//         flexDirection: "column",
//         alignItems: "center",
//         textAlign: "center",
//       }}
//     >
//       {/* Header Section */}
//       <Typography variant="h3" sx={{ fontWeight: 600, mb: 1 }}>
//         Contact Us
//       </Typography>
//       <Typography
//         variant="body1"
//         sx={{
//           mb: 4,
//           maxWidth: "600px",
//           color: "text.secondary",
//         }}
//       >
//         For tour enquiries or any questions, please use the form below and we
//         will get back to you.
//       </Typography>

//       {/* Form Section */}
//       <Box
//         component="form"
//         noValidate
//         autoComplete="off"
//         sx={{
//           width: "100%",
//           maxWidth: 600,
//           bgcolor: "#fafafa",
//           p: 4,
//           borderRadius: 2,
//           boxShadow: 3,
//         }}
//       >
//         <Grid container spacing={2}>
//           {/* First Name */}
//           <Grid item xs={12} sm={6}>
//             <TextField
//               fullWidth
//               label="First Name"
//               variant="outlined"
//               required
//             />
//           </Grid>

//           {/* Last Name */}
//           <Grid item xs={12} sm={6}>
//             <TextField
//               fullWidth
//               label="Last Name"
//               variant="outlined"
//               required
//             />
//           </Grid>

//           {/* Email */}
//           <Grid item xs={12} md={12}>
//             <TextField
//             //   fullWidth
//               label="Email"
//               type="email"
//               variant="outlined"
//               required
//             />
//           </Grid>

//           {/* Subject */}
//           <Grid item xs={12}>
//             <TextField
//               fullWidth
//               label="Subject"
//               variant="outlined"
//             />
//           </Grid>

//           {/* Message */}
//           <Grid item xs={12}>
//             <TextField
//               fullWidth
//               label="Leave us a Message"
//               variant="outlined"
//               multiline
//               rows={4}
//             />
//           </Grid>

//           {/* Submit Button */}
//           <Grid item xs={12}>
//             <Button
//               type="submit"
//               variant="contained"
//               color="primary"
//               fullWidth
//               sx={{
//                 py: 1.2,
//                 fontWeight: 600,
//                 textTransform: "none",
//                 fontSize: "1rem",
//                 "&:hover": {
//                   bgcolor: "black",
//                 },
//               }}
//             >
//               Send Message
//             </Button>
//           </Grid>
//         </Grid>
//       </Box>
//     </Container>
//   );
// };

// export default ContactForm;

