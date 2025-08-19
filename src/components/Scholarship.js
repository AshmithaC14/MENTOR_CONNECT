import React, { useState } from 'react';
import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  Grid,
  Paper,
  Checkbox,
  FormControlLabel,
  Divider,
  Box,
} from '@mui/material';

const Scholarship = () => {
  const [filters, setFilters] = useState({
    girls: false,
    sc_st: false,
    minority: false,
    disabled: false,
    incomeBased: false,
    meritBased: false,
    singleGirlChild: false,
    engineering: false,
    medical: false,
    management: false,
  });

  const handleFilterChange = (event) => {
    setFilters({ ...filters, [event.target.name]: event.target.checked });
  };

  const applyNow = (url) => {
    window.location.href = url;
  };

  return (
    <Box sx={{ backgroundColor: '#f3f4f6', minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      {/* Header */}
      <AppBar position="static" sx={{ backgroundColor: '#3f51b5' }}>
        <Toolbar>
          <Typography variant="h6" component="div" sx={{ flexGrow: 1, textAlign: 'center', color: '#fff' }}>
            Scholarship Finder
          </Typography>
        </Toolbar>
      </AppBar>

      {/* Main Content */}
      <Grid container spacing={2} padding={3} sx={{ flexGrow: 1 }}>
        {/* Filter Sidebar */}
        <Grid item xs={12} sm={4} md={3}>
          <Paper elevation={3} sx={{ padding: 3, backgroundColor: '#e0f7fa' }}>
            <Typography variant="h6" sx={{ color: '#00796b', fontWeight: 'bold', textAlign: 'center' }}>
              Filter Scholarships
            </Typography>

            <Divider sx={{ my: 2 }} />

            {/* Categories */}
            <Typography variant="subtitle1" sx={{ fontWeight: 'bold', color: '#00796b' }}>
              Categories
            </Typography>
            {['Girls', 'SC/ST', 'Minority', 'Disabled', 'SingleGirlChild', 'College Level', 'SportsTalent', 'International'].map((filter) => (
              <FormControlLabel
                key={filter}
                control={<Checkbox checked={filters[filter]} onChange={handleFilterChange} name={filter} />}
                label={filter.replace('_', ' ').replace(/([A-Z])/g, ' $1')}
                sx={{ color: '#004d40' }}
              />
            ))}

            <Divider sx={{ my: 2 }} />

            {/* Courses */}
            <Typography variant="subtitle1" sx={{ fontWeight: 'bold', color: '#00796b' }}>
              Courses
            </Typography>
            {['engineering', 'medical', 'management', 'Talent', 'Sports'].map((course) => (
              <FormControlLabel
                key={course}
                control={<Checkbox checked={filters[course]} onChange={handleFilterChange} name={course} />}
                label={course.charAt(0).toUpperCase() + course.slice(1)}
                sx={{ color: '#004d40' }}
              />
            ))}

            <Divider sx={{ my: 2 }} />

            {/* Criteria */}
            <Typography variant="subtitle1" sx={{ fontWeight: 'bold', color: '#00796b' }}>
              Criteria
            </Typography>
            {['IncomeBased', 'MeritBased'].map((criteria) => (
              <FormControlLabel
                key={criteria}
                control={<Checkbox checked={filters[criteria]} onChange={handleFilterChange} name={criteria} />}
                label={criteria.replace(/([A-Z])/g, ' $1')}
                sx={{ color: '#004d40' }}
              />
            ))}
          </Paper>
        </Grid>

        {/* Scholarship Details Section */}
        <Grid item xs={12} sm={8} md={9}>
          {/* Existing Scholarship Example */}
          <Paper elevation={3} sx={{ padding: 4, backgroundColor: '#ffffff', mb: 4 }}>
            <Typography variant="h4" sx={{ fontWeight: 'bold', color: '#3f51b5', textAlign: 'center', mb: 2 }}>
              Kotak Kanya Scholarship 2024-25
            </Typography>
            <Divider sx={{ my: 3 }} />
            <Typography variant="body1" sx={{ color: '#4a4a4a', lineHeight: 1.8, mb: 3 }}>
              The <strong>Kotak Kanya Scholarship</strong> supports meritorious girl students from economically disadvantaged backgrounds. Provides financial assistance of INR 1.5 lakh per year for professional courses.
            </Typography>
            <Typography variant="h6" sx={{ fontWeight: 'bold', color: '#00796b', mt: 2, mb: 1 }}>
              Eligibility
            </Typography>
            <Typography variant="body1" sx={{ color: '#4a4a4a', mb: 2 }}>
              Class 12 pass with 75% or more, family income under INR 6,00,000, first-year admission to NAAC/NIRF-accredited institutes.
            </Typography>
            <Box sx={{ textAlign: 'center', mt: 4 }}>
              <Button
                variant="contained"
                color="primary"
                sx={{ backgroundColor: '#f50057', fontWeight: 'bold', padding: '10px 20px' }}
                onClick={() => applyNow('https://www.buddy4study.com')}
              >
                Apply Now
              </Button>
            </Box>
          </Paper>

          {/* Additional Scholarships */}
          {[ 
            {
              title: 'AICTE Pragati Scholarship for Girls',
              description: 'Financial assistance to girl students for diploma and degree programs, encouraging higher education for girls from economically weaker sections.',
              eligibility: 'For female students from economically weaker sections, with a family income of less than INR 8,00,000.',
              url: 'https://www.aicte-india.org/pragati-scholarship',
            },
            {
              title: 'Sitaram Jindal Foundation Scholarship',
              description: 'Supports students from economically weaker backgrounds in various courses from class 11 to post-graduation.',
              eligibility: 'For students with a low family income, pursuing courses in higher secondary to post-graduate levels.',
              url: 'https://www.sitaramjindalfoundation.org/scholarships/',
            },
            {
              title: 'Prime Minister’s Scholarship Scheme',
              description: 'Provides financial assistance to children of ex-servicemen, police forces, and RPF personnel for higher education.',
              eligibility: 'Open to dependent children of Ex/Serving CAPFs, AR, and State Police personnel.',
              url: 'https://www.ksb.gov.in/prime-ministers-scholarship-scheme.htm',
            },
            {
              title: 'INSPIRE Scholarship for Science Students',
              description: 'Scholarship for young students who are interested in scientific research and studies in various science streams.',
              eligibility: 'Available for students enrolled in science and technology programs at undergraduate levels.',
              url: 'http://online-inspire.gov.in/',
            },
            {
              title: 'National Scholarship for Persons with Disabilities',
              description: 'Supports students with disabilities by providing financial assistance for higher education.',
              eligibility: 'Students with disabilities, from recognized institutions, are eligible for this scholarship.',
              url: 'https://scholarships.gov.in/',
            },
          ].map((scholarship, index) => (
            <Paper elevation={3} sx={{ padding: 4, backgroundColor: '#ffffff', mb: 4 }} key={index}>
              <Typography variant="h4" sx={{ fontWeight: 'bold', color: '#3f51b5', textAlign: 'center', mb: 2 }}>
                {scholarship.title}
              </Typography>
              <Divider sx={{ my: 3 }} />
              <Typography variant="body1" sx={{ color: '#4a4a4a', lineHeight: 1.8, mb: 3 }}>
                {scholarship.description}
              </Typography>
              <Typography variant="h6" sx={{ fontWeight: 'bold', color: '#00796b', mt: 2, mb: 1 }}>
                Eligibility
              </Typography>
              <Typography variant="body1" sx={{ color: '#4a4a4a', mb: 2 }}>
                {scholarship.eligibility}
              </Typography>
              <Box sx={{ textAlign: 'center', mt: 4 }}>
                <Button
                  variant="contained"
                  color="primary"
                  sx={{ backgroundColor: '#f50057', fontWeight: 'bold', padding: '10px 20px' }}
                  onClick={() => applyNow(scholarship.url)}
                >
                  Apply Now
                </Button>
              </Box>
            </Paper>
          ))}
        </Grid>
      </Grid>
    </Box>
  );
};

export default Scholarship;