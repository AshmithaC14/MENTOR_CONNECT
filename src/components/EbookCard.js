// // src/EbooksPage.js
// import React from 'react';
// import { Container, Grid, Typography, Breadcrumbs, Link, Card, CardMedia, CardContent, Box } from '@mui/material';

// const ebookData = [
//   {
//     image: '/path/to/image1.jpg',
//     title: 'Govt & Deemed Colleges & Hospitals Branch-Wise Clinical Details',
//     price: 2000,
//   },
//   {
//     image: '/path/to/image2.jpg',
//     title: 'NEET PG 2024 AIQ-50% ALL IN ONE E-BOOK',
//     price: 1500,
//   },
//   {
//     image: '/path/to/image3.jpg',
//     title: 'NEET PG 2024 Deemed University Counselling E-BOOK',
//     price: 2000,
//   },
//   {
//     image: '/path/to/image4.jpg',
//     title: 'NEET PG 2024 Deemed University - NRI E-BOOK',
//     price: 1500,
//   },
//   // Add more e-book items here
// ];

// const EbooksPage = () => (
//   <Container>
//     {/* Header */}
//     <Typography variant="h4" align="center" gutterBottom sx={{ mt: 3, fontWeight: 'bold' }}>
//       E-Books
//     </Typography>
    
//     {/* Breadcrumbs */}
//     <Breadcrumbs separator=" / " aria-label="breadcrumb" sx={{ display: 'flex', justifyContent: 'center', mb: 4 }}>
//       <Link color="inherit" href="/">
//         Home
//       </Link>
//       <Typography color="text.primary">E-Books</Typography>
//     </Breadcrumbs>

//     {/* E-Books Grid */}
//     <Grid container spacing={3} justifyContent="center">
//       {ebookData.map((ebook, index) => (
//         <Grid item xs={12} sm={6} md={4} lg={3} key={index}>
//           <Card sx={{ maxWidth: 250, boxShadow: 3 }}>
//             <CardMedia component="img" image={ebook.image} alt={ebook.title} height="200" />
//             <CardContent>
//               <Typography variant="subtitle1" align="center" gutterBottom>
//                 {ebook.title}
//               </Typography>
//               <Box textAlign="center">
//                 <Typography variant="h6" color="text.secondary">
//                   ₹ {ebook.price}
//                 </Typography>
//               </Box>
//             </CardContent>
//           </Card>
//         </Grid>
//       ))}
//     </Grid>
//   </Container>
// );

// export default EbooksPage;
// src/EbooksPage.js
import React from 'react';
import { Container, Grid, Typography, Breadcrumbs, Link, Card, CardMedia, CardContent, Box } from '@mui/material';

const ebookData = [
  {
    image: 'https://www.neetmentor.co.in/assets/upload/226c45db48e664f85333f1c996445ad9.jpg',
    title: 'Govt & Deemed Colleges & Hospitals Branch-Wise Clinical Details',
    price: 2000,
  },
  {
    image: 'https://www.neetmentor.co.in/assets/upload/19db70b2cc861cb289ba70445cb2a519.jpg',
    title: 'NEET PG 2024 AIQ-50% ALL IN ONE E-BOOK',
    price: 1500,
  },
  {
    image: 'https://www.neetmentor.co.in/assets/upload/2c774130d0b48fcba6fc6105e6ddcc04.jpg',
    title: 'NEET PG 2024 AIQ-50% ALL IN ONE E-BOOK',
    price: 2000,
  },
  {
    image: 'https://www.neetmentor.co.in/assets/upload/6d30afb88adfc53bc750f1d98acda7d2.jpg',
    title: 'NEET PG 2024 Deemed University - NRI E-BOOK',
    price: 1500,
  },
  {
    image: 'https://www.neetmentor.co.in/assets/upload/1396dc84d1b446f16de76d70a0b15690.jpg',
    title: 'NEET PG 2024 DNB All-In-One E-BOOK',
    price: 1500,
  },
  {
    image: 'https://www.neetmentor.co.in/assets/upload/951b2a78edcbab726c3159478249dd91.jpg',
    title: 'NEET PG 2024 NBE-DIPLOMA Counselling Guidance E-BOOK',
    price: 1000,
  },
  {
    image: 'https://www.neetmentor.co.in/assets/upload/165210c8da7518eb3f153b04485957d6.jpg',
    title: 'NEET PG 2024 ALL OPEN State Private College Counselling',
    price: 1800,
  },
  {
    image: 'https://www.neetmentor.co.in/assets/upload/03c59be4ba2a78816ca7065bad658fe9.jpg',
    title: 'NEET PG 2024 Andhra Pradesh State All IN ONE Counselling Guidance E-Book',
    price: 500,
  },
  {
    image: 'https://www.neetmentor.co.in/assets/upload/fdf458cdc17b1dd38a6193adfc908b50.jpg',
    title: 'NEET PG 2024 Karnataka State All IN ONE Counselling Guidance E-Book',
    price: 750,
  },
  {
    image: 'https://www.neetmentor.co.in/assets/upload/4b81f828c0690547818263a91f10e682.jpg',
    title: 'NEET PG 2024 Madhya Pradesh State All IN ONE Counselling Guidance E-Book',
    price: 500,
  },
  {
    image: 'https://www.neetmentor.co.in/assets/upload/ade2dff07639e39893cb0b1482d6045c.jpg',
    title: 'NEET PG 2024 Maharastra State All IN ONE Counselling Guidance E-Book',
    price: 750,
  },
  {
    image: 'https://www.neetmentor.co.in/assets/upload/2f9349175aaf8a6e681f7b85c12bfddf.jpg',
    title: 'NEET PG 2024 Tamil Nadu State All IN ONE Counselling Guidance E-Book',
    price: 750,
  },
  {
    image: 'https://www.neetmentor.co.in/assets/upload/9dd371030f13cf2ac511ccba65f6c6e4.jpg',
    title: 'NEET PG 2024 Telangana State All IN ONE Counselling Guidance E-Book',
    price: 500,
  },
  {
    image: 'https://www.neetmentor.co.in/assets/upload/9bb95015d5f754b097201888a85ad9a3.jpg',
    title: 'NEET PG 2024 Uttar Pradesh State All IN ONE Counselling Guidance E-Book',
    price: 1000,
  },
  {
    image: 'https://www.neetmentor.co.in/assets/upload/92b135cfe5521dc8903eed9d505a8760.jpg',
    title: 'NEET PG 2024 BIHAR State All IN ONE Counselling Guidance E-Book',
    price: 750,
  },
  {
    image: 'https://www.neetmentor.co.in/assets/upload/91cf52d4bee45be06e10d305acedb7da.jpg',
    title: 'NEET PG 2024 CHHATTISGARH State All IN ONE Counselling Guidance E-Book',
    price: 500,
  },
  {
    image: '/path/to/image17.jpg',
    title: 'NEET PG 2024 GUJARAT State All IN ONE Counselling Guidance E-Book',
    price: 750,
  },
  {
    image: '/path/to/image18.jpg',
    title: 'NEET PG 2024 HARYANA State All IN ONE Counselling Guidance E-Book',
    price: 750,
  },
  {
    image: '/path/to/image19.jpg',
    title: 'NEET PG 2024 KERALA State All IN ONE Counselling Guidance E-Book',
    price: 500,
  },
  {
    image: '/path/to/image20.jpg',
    title: 'NEET PG 2024 PONDICHERRY State All IN ONE Counselling Guidance E-Book',
    price: 750,
  },
  {
    image: '/path/to/image21.jpg',
    title: 'NEET PG 2024 PUNJAB State All IN ONE Counselling Guidance E-Book',
    price: 500,
  },
  {
    image: '/path/to/image22.jpg',
    title: 'NEET PG 2024 UTTARAKHAND State All IN ONE Counselling Guidance E-Book',
    price: 500,
  },
  {
    image: '/path/to/image23.jpg',
    title: 'NEET PG 2024 WEST BENGAL State All IN ONE Counselling Guidance E-Book',
    price: 750,
  },
  {
    image: '/path/to/image24.jpg',
    title: 'CPS COUNSELLING 2023',
    price: 1200,
  },
  // Add more e-book items here
];

const EbooksPage = () => (
  <Container  maxWidth={false} sx={{ p: 3 }}>
    {/* Header */}
    <Typography variant="h4" align="center" gutterBottom sx={{ mt: 3, fontWeight: 'bold' }}>
      E-Books
    </Typography>
    
    {/* Breadcrumbs */}
    <Breadcrumbs separator=" / " aria-label="breadcrumb" sx={{ display: 'flex', justifyContent: 'center', mb: 4 }}>
      <Link color="inherit" href="/">
        Home
      </Link>
      <Typography color="text.primary">E-Books</Typography>
    </Breadcrumbs>

    {/* E-Books Grid */}
    <Grid container spacing={3} justifyContent="center">
      {ebookData.map((ebook, index) => (
        <Grid item xs={12} sm={6} md={4} lg={3} key={index}>
          <Card sx={{ maxWidth: 550, boxShadow: 3 }}>
            <CardMedia component="img" image={ebook.image} alt={ebook.title} height="400" />
            <CardContent>
              <Typography variant="subtitle1" align="center" gutterBottom>
                {ebook.title}
              </Typography>
              <Box textAlign="center">
                <Typography variant="h6" color="text.secondary">
                  ₹ {ebook.price}
                </Typography>
              </Box>
            </CardContent>
          </Card>
        </Grid>
      ))}
    </Grid>
  </Container>
);

export default EbooksPage;