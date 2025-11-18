import React, { useState, useEffect, useCallback, useMemo, createContext, useContext } from 'react';
import styled, { ThemeProvider as StyledThemeProvider, keyframes } from 'styled-components';
import { keyframes as emotionKeyframes } from '@emotion/react';
import {
  AppBar, Toolbar, Typography, Drawer, List, ListItem, ListItemButton,
  ListItemIcon, ListItemText, CssBaseline, Card, CardContent, Grid, Box,
  TextField, Button, Snackbar, Alert, Chip, Avatar, CircularProgress,
  LinearProgress, Divider, Autocomplete, IconButton,
  Tooltip as MuiTooltip, Badge, Paper, Switch,
  FormControlLabel, Accordion, AccordionSummary, AccordionDetails, InputAdornment,
  Stepper, Step, StepLabel, Container,
} from '@mui/material';
import { createTheme, ThemeProvider as MuiThemeProvider } from '@mui/material/styles';
import {
  Dashboard as DashboardIcon, VideoLibrary as VideoLibraryIcon, PersonAdd as PersonAddIcon,
  AdminPanelSettings as AdminPanelSettingsIcon, Schedule as ScheduleIcon, Book as BookIcon,
  Grading as GradingIcon, AccountCircle as AccountCircleIcon, Group as GroupIcon,
  CloudUpload as CloudUploadIcon, Visibility as VisibilityIcon, Edit as EditIcon,
  Delete as DeleteIcon, Search as SearchIcon, FilterList as FilterListIcon,
  TrendingUp as TrendingUpIcon, School as SchoolIcon, Work as WorkIcon,
  Phone as PhoneIcon, Email as EmailIcon, LocationOn as LocationOnIcon,
  CalendarToday as CalendarTodayIcon, Psychology as PsychologyIcon, AutoAwesome as AutoAwesomeIcon,
  Analytics as AnalyticsIcon, Refresh as RefreshIcon, ExpandMore as ExpandMoreIcon,
  Lock as LockIcon, VpnKey as VpnKeyIcon, ContentCopy as ContentCopyIcon,
  VisibilityOff as VisibilityOffIcon, Autorenew as AutorenewIcon,
  NavigateNext as NavigateNextIcon, NavigateBefore as NavigateBeforeIcon,
  CheckCircle as CheckCircleIcon, Business as BusinessIcon, Brightness4 as Brightness4Icon, 
  Brightness7 as Brightness7Icon,
} from '@mui/icons-material';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, 
  ResponsiveContainer, PieChart, Pie, Cell, LineChart, Line, Area, AreaChart,
} from 'recharts';
import axios from 'axios';
import logoImage from './assets/logo.png';

// ==========================================
// CONFIGURATION & CONSTANTS
// ==========================================

const API_BASE_URL = 'http://localhost:5000/api';
const DRAWER_WIDTH = 280;

const SPECIALIZATIONS = [
  'Computer Science', 'Information Technology', 'Software Engineering', 'Data Science',
  'Artificial Intelligence', 'Machine Learning', 'Cybersecurity', 'Web Development',
  'Mobile Development', 'Database Management', 'Network Administration', 'DevOps'
];

const ACADEMIC_YEARS = ['1st Year', '2nd Year', '3rd Year', '4th Year', 'Postgraduate'];
const BLOOD_TYPES = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'];
const RELATIONSHIPS = ['Father', 'Mother', 'Guardian', 'Sibling', 'Grandparent', 'Other'];

// ==========================================
// THEME CONFIGURATION
// ==========================================

// --- Light Theme (Default) ---
const muiTheme = createTheme({
  palette: {
    mode: 'light',
    primary: { main: '#2563eb', light: '#60a5fa', dark: '#1e40af' },
    secondary: { main: '#dc004e' },
    success: { main: '#10b981' },
    warning: { main: '#f59e0b' },
    error: { main: '#ef4444' },
    background: { default: '#f8fafc', paper: '#ffffff' },
    text: { primary: '#1e293b', secondary: '#64748b' }
  },
  typography: {
    fontFamily: '"Inter", "Segoe UI", "Roboto", sans-serif',
    h4: { fontWeight: 700, letterSpacing: '-0.5px' },
    h5: { fontWeight: 600 },
    h6: { fontWeight: 600 },
  },
  components: {
    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: 16,
          boxShadow: '0 4px 20px rgba(0,0,0,0.08)',
          transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
          '&:hover': {
            transform: 'translateY(-2px)',
            boxShadow: '0 12px 40px rgba(0,0,0,0.12)',
          },
        },
      },
    },
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 10,
          textTransform: 'none',
          fontWeight: 600,
          padding: '10px 24px',
        },
      },
    },
  },
});

// --- Dark Theme (New) ---
const darkMuiTheme = createTheme({
  palette: {
    mode: 'dark',
    primary: { main: '#60a5fa', light: '#93c5fd', dark: '#3b82f6' },
    secondary: { main: '#f472b6' },
    success: { main: '#34d399' },
    warning: { main: '#fde047' },
    error: { main: '#f87171' },
    background: { default: '#1e293b', paper: '#334155' },
    text: { primary: '#f8fafc', secondary: '#94a3b8' }
  },
  typography: muiTheme.typography,
  components: {
    ...muiTheme.components,
    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: 16,
          boxShadow: '0 4px 20px rgba(0,0,0,0.3)',
          background: '#334155',
          transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
          '&:hover': {
            transform: 'translateY(-2px)',
            boxShadow: '0 12px 40px rgba(0,0,0,0.4)',
          },
        },
      },
    },
    // Dark mode specific adjustments
    MuiPaper: {
        styleOverrides: {
            root: { background: '#334155' }
        }
    }
  },
});

// ==========================================
// THEME CONTEXT (Advanced State Pattern)
// ==========================================

const ThemeContext = createContext({
    isDark: false,
    toggleTheme: () => {},
});

const useThemeToggle = () => useContext(ThemeContext);

const ThemeContextProvider = ({ children }) => {
    const [isDark, setIsDark] = useState(false);

    const toggleTheme = useCallback(() => {
        setIsDark(prev => !prev);
    }, []);

    const currentTheme = useMemo(() => isDark ? darkMuiTheme : muiTheme, [isDark]);

    return (
        <ThemeContext.Provider value={{ isDark, toggleTheme }}>
            <MuiThemeProvider theme={currentTheme}>
                <StyledThemeProvider theme={currentTheme}>
                    <CssBaseline />
                    {children}
                </StyledThemeProvider>
            </MuiThemeProvider>
        </ThemeContext.Provider>
    );
};

// ==========================================
// ANIMATIONS
// ==========================================

const fadeIn = keyframes`
  from { opacity: 0; transform: translateY(20px); }
  to { opacity: 1; transform: translateY(0); }
`;

const slideIn = keyframes`
  from { opacity: 0; transform: translateX(-30px); }
  to { opacity: 1; transform: translateX(0); }
`;

const fadeInEmotion = emotionKeyframes`
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`;

const slideInEmotion = emotionKeyframes`
  from {
    opacity: 0;
    transform: translateX(-30px);
  }
  to {
    opacity: 1;
    transform: translateX(0);
  }
`;

// ==========================================
// STYLED COMPONENTS
// ==========================================

const Root = styled.div`
  display: flex;
  min-height: 100vh;
  background: ${props => props.theme.palette.background.default};
`;

const MainContent = styled.main`
  flex-grow: 1;
  padding: 24px;
  min-height: 100vh;
  margin-left: ${DRAWER_WIDTH}px;
  animation: ${fadeIn} 0.5s ease-out;
  background: ${props => props.theme.palette.background.default}; /* Dynamic background */
  
  @media (max-width: 960px) {
    margin-left: 0;
  }
`;

const AppBarStyled = styled(AppBar)`
  background: linear-gradient(135deg, ${props => props.theme.palette.primary.dark} 0%, ${props => props.theme.palette.primary.main} 100%) !important;
  box-shadow: 0 4px 20px rgba(0,0,0,0.3) !important;
  z-index: ${props => props.theme.zIndex.drawer + 1} !important;
`;

const DrawerStyled = styled(Drawer)`
  width: ${DRAWER_WIDTH}px;
  flex-shrink: 0;

  & .MuiDrawer-paper {
    width: ${DRAWER_WIDTH}px;
    box-sizing: border-box;
    background: ${props => props.theme.palette.background.paper};
    border-right: 1px solid ${props => props.theme.palette.divider};
    margin-top: 64px;
    height: calc(100vh - 64px);
    box-shadow: 2px 0 10px rgba(0,0,0,0.1);
  }
`;

const StatCard = styled(Card)`
  background: ${props => props.gradient || 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'};
  color: white;
  position: relative;
  overflow: hidden;
  
  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: rgba(255,255,255,0.1);
    opacity: 0;
    transition: opacity 0.3s ease;
  }
  
  &:hover::before {
    opacity: 1;
  }
`;

const GlassCard = styled(Card)`
  background: ${props => props.theme.palette.mode === 'dark' 
    ? 'rgba(55, 65, 81, 0.95)' // Darker, less transparent background
    : 'rgba(255, 255, 255, 0.95)'
  };
  backdrop-filter: blur(20px);
  border: 1px solid ${props => props.theme.palette.mode === 'dark' 
    ? 'rgba(148, 163, 184, 0.1)' 
    : 'rgba(255, 255, 255, 0.3)'
  };
  box-shadow: 0 8px 32px rgba(0,0,0,0.1);
`;

const LogoContainer = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 8px 16px;
  background: rgba(255, 255, 255, 0.15);
  border-radius: 12px;
  backdrop-filter: blur(10px);
  transition: all 0.3s ease;
  cursor: pointer;
  
  &:hover {
    background: rgba(255, 255, 255, 0.2);
    transform: scale(1.02);
  }
`;

const DashboardHero = styled(Box)`
  background: linear-gradient(135deg, ${props => props.theme.palette.primary.dark} 0%, ${props => props.theme.palette.primary.main} 100%);
  color: white;
  padding: 40px;
  border-radius: 20px;
  margin-bottom: 40px;
  position: relative;
  overflow: hidden;
  box-shadow: 0 10px 30px ${props => props.theme.palette.mode === 'dark' ? 'rgba(96, 165, 250, 0.3)' : 'rgba(37, 99, 235, 0.5)'};
  animation: ${fadeIn} 1s ease-out;

  &::before {
    content: '';
    position: absolute;
    top: -50px;
    right: -50px;
    width: 200px;
    height: 200px;
    background: rgba(255, 255, 255, 0.1);
    border-radius: 50%;
    transform: rotate(45deg);
  }
`;

// ==========================================
// LOGO COMPONENT
// ==========================================

const AcademixLogo = () => (
  <img
    src={logoImage}
    alt="Academix Logo"
    style={{
      width: 40,
      height: 40,
      borderRadius: 8,
      boxShadow: '0 2px 8px rgba(0,0,0,0.08)',
      objectFit: 'contain',
      background: '#fff'
    }}
  />
);

// ==========================================
// UTILITY FUNCTIONS
// ==========================================

const toBase64 = file => new Promise((resolve, reject) => {
  const reader = new FileReader();
  reader.readAsDataURL(file);
  reader.onload = () => resolve(reader.result);
  reader.onerror = error => reject(error);
});

// ==========================================
// CUSTOM HOOKS
// ==========================================

// --- useDebounce Hook (New Advanced Technique) ---
const useDebounce = (value, delay) => {
  const [debouncedValue, setDebouncedValue] = useState(value);

  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);

    // Cleanup function to clear the timeout
    return () => {
      clearTimeout(handler);
    };
  }, [value, delay]);

  return debouncedValue;
};


const useData = (refreshTrigger) => {
  const [data, setData] = useState({
    lecturers: [],
    students: [],
    courses: [],
    loading: true,
    error: null,
  });

  useEffect(() => {
    const fetchData = async () => {
      setData(prev => ({ ...prev, loading: true, error: null }));
      try {
        const [lecturersRes, studentsRes, coursesRes] = await Promise.all([
          axios.get(`${API_BASE_URL}/lecturers`),
          axios.get(`${API_BASE_URL}/students`),
          axios.get(`${API_BASE_URL}/courses`)
        ]);

        // Simulate a 'createdAt' field for the ActivityFeed, as it might not exist in a simple mockup API
        const lecturersWithDate = lecturersRes.data.map((l, i) => ({
          ...l, 
          createdAt: new Date(Date.now() - (i * 3600000)).toISOString() // Mock recent dates
        }));
        
        setData({
          lecturers: lecturersWithDate,
          students: studentsRes.data,
          courses: coursesRes.data,
          loading: false,
          error: null,
        });
      } catch (error) {
        console.error("Error fetching data: ", error);
        setData({
          lecturers: [],
          students: [],
          courses: [],
          loading: false,
          error: error.message || 'Could not fetch data from the server.',
        });
      }
    };

    fetchData();
  }, [refreshTrigger]);

  return data;
};

// ==========================================
// REUSABLE COMPONENTS
// ==========================================

const PasswordGenerator = ({ password, onPasswordChange, onRegenerate }) => {
  const [showPassword, setShowPassword] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(password);
  };

  return (
    <TextField
      fullWidth
      label="Generated Password"
      value={password}
      onChange={(e) => onPasswordChange(e.target.value)}
      type={showPassword ? 'text' : 'password'}
      InputProps={{
        startAdornment: <InputAdornment position="start"><VpnKeyIcon color="primary" /></InputAdornment>,
        endAdornment: (
          <InputAdornment position="end">
            <MuiTooltip title="Regenerate">
              <IconButton onClick={onRegenerate} size="small">
                <AutorenewIcon />
              </IconButton>
            </MuiTooltip>
            <MuiTooltip title="Copy">
              <IconButton onClick={handleCopy} size="small">
                <ContentCopyIcon />
              </IconButton>
            </MuiTooltip>
            <MuiTooltip title={showPassword ? "Hide" : "Show"}>
              <IconButton onClick={() => setShowPassword(!showPassword)} size="small">
                {showPassword ? <VisibilityOffIcon /> : <VisibilityIcon />}
              </IconButton>
            </MuiTooltip>
          </InputAdornment>
        ),
      }}
    />
  );
};

const SectionHeader = ({ icon, title, subtitle }) => (
  <Box sx={{ mb: 3, mt: 4 }}>
    <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
      {icon}
      <Typography variant="h6" sx={{ ml: 1, fontWeight: 600 }}>
        {title}
      </Typography>
    </Box>
    {subtitle && (
      <Typography variant="body2" color="text.secondary" sx={{ ml: 5 }}>
        {subtitle}
      </Typography>
    )}
    <Divider sx={{ mt: 2 }} />
  </Box>
);

// ==========================================
// LECTURER FORM COMPONENT (RESTRUCTURED)
// ==========================================

const AddLecturerForm = ({ onLecturerAdded }) => {
  const [activeStep, setActiveStep] = useState(0);
  const [formData, setFormData] = useState({
    firstName: '', 
    lastName: '', 
    email: '', 
    phone: '', 
    nationalId: '',
    university: '', 
    workExperience: [], 
    education: [], 
    specializations: [], 
    profileImageUrl: null, 
    isActive: true, 
    password: '',
  });

  const [uniInput, setUniInput] = useState(''); // State for Autocomplete text input
  const debouncedUniInput = useDebounce(uniInput, 500); // Apply useDebounce (New)

  const [workExp, setWorkExp] = useState({ 
    company: '', position: '', startDate: '', endDate: '', description: '' 
  });
  const [education, setEducation] = useState({ 
    institution: '', degree: '', field: '', startDate: '', endDate: '', gpa: '' 
  });
  const [loading, setLoading] = useState(false);
  const [uniOptions, setUniOptions] = useState([]);
  const [uniLoading, setUniLoading] = useState(false);

  const steps = ['Basic Info', 'Professional', 'Experience', 'Review'];

  const generatePassword = useCallback(() => {
    const { firstName, lastName } = formData;
    if (firstName && lastName) {
      const year = new Date().getFullYear();
      const newPassword = `${firstName.toLowerCase().trim()}.${lastName.toLowerCase().trim()}@${year}`;
      setFormData(prev => ({ ...prev, password: newPassword }));
    }
  }, [formData.firstName, formData.lastName]);

  useEffect(() => {
    generatePassword();
  }, [formData.firstName, formData.lastName, generatePassword]);

  const handleInputChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const fetchUniversities = useCallback(async (searchTerm) => {
    if (searchTerm.length < 3) {
      setUniOptions([]);
      return;
    }
    setUniLoading(true);
    try {
      // Using the external API for a real-world feel
      const response = await axios.get(`http://universities.hipolabs.com/search?name=${searchTerm}`);
      const uniqueNames = [...new Set(response.data.map(item => item.name))];
      setUniOptions(uniqueNames);
    } catch (error) {
      console.error("Failed to fetch universities:", error);
    } finally {
      setUniLoading(false);
    }
  }, []);

  // Effect to call API when debounced input changes (Advanced Technique)
  useEffect(() => {
    if (debouncedUniInput) {
      fetchUniversities(debouncedUniInput);
    } else {
      setUniOptions([]);
    }
  }, [debouncedUniInput, fetchUniversities]);


  const handleImageUpload = async (event) => {
    const file = event.target.files[0];
    if (file) {
      if (file.size > 2 * 1024 * 1024) {
        onLecturerAdded({
          severity: 'warning',
          message: 'Image is too large. Please choose a file smaller than 2MB.',
        });
        return;
      }
      try {
        const base64 = await toBase64(file);
        setFormData(prev => ({ ...prev, profileImageUrl: base64 }));
      } catch (error) {
        onLecturerAdded({ severity: 'error', message: 'Could not process the image file.' });
      }
    }
  };

  const addWorkExperience = () => {
    if (workExp.company && workExp.position) {
      setFormData(prev => ({
        ...prev,
        workExperience: [...prev.workExperience, { ...workExp, id: Date.now() }]
      }));
      setWorkExp({ company: '', position: '', startDate: '', endDate: '', description: '' });
    }
  };

  const addEducation = () => {
    if (education.institution && education.degree) {
      setFormData(prev => ({
        ...prev,
        education: [...prev.education, { ...education, id: Date.now() }]
      }));
      setEducation({ institution: '', degree: '', field: '', startDate: '', endDate: '', gpa: '' });
    }
  };

  const removeWorkExperience = (id) => {
    setFormData(prev => ({
      ...prev,
      workExperience: prev.workExperience.filter(exp => exp.id !== id)
    }));
  };

  const removeEducation = (id) => {
    setFormData(prev => ({
      ...prev,
      education: prev.education.filter(edu => edu.id !== id)
    }));
  };

  const handleNext = () => {
    // Basic Step 0 Validation
    if (activeStep === 0) {
      if (!formData.firstName || !formData.lastName || !formData.email || !formData.password) {
        onLecturerAdded({ severity: 'warning', message: 'Please fill in all required fields in Basic Info.' });
        return;
      }
    }
    setActiveStep((prevActiveStep) => prevActiveStep + 1);
  };

  const handleBack = () => {
    setActiveStep((prevActiveStep) => prevActiveStep - 1);
  };

  const handleSubmit = async () => {
    if (!formData.password) {
      onLecturerAdded({ severity: 'warning', message: 'Password is required.' });
      return;
    }

    setLoading(true);
    try {
      const lecturerData = {
        ...formData,
        fullName: `${formData.firstName} ${formData.lastName}`,
        lecturerId: 'LEC' + Date.now().toString().slice(-6),
        createdAt: new Date().toISOString(), // Add creation date for Activity Feed
      };

      const response = await axios.post(`${API_BASE_URL}/lecturers`, lecturerData);

      setFormData({
        firstName: '', lastName: '', email: '', phone: '', nationalId: '',
        university: '', workExperience: [], education: [], 
        specializations: [], profileImageUrl: null, isActive: true, password: '',
      });
      setUniInput('');
      setActiveStep(0);

      onLecturerAdded({
        severity: 'success',
        message: response.data.message || 'Lecturer added successfully!',
      });
    } catch (error) {
      const errorMessage = error.response?.data?.message || `Failed to add lecturer: ${error.message}`;
      onLecturerAdded({ severity: 'error', message: errorMessage });
    } finally {
      setLoading(false);
    }
  };

  const renderStepContent = (step) => {
    switch (step) {
      case 0:
        return (
          <Grid container spacing={3}>
            <Grid item xs={12}>
              <Box sx={{ display: 'flex', justifyContent: 'center', mb: 4 }}>
                <Box sx={{ position: 'relative' }}>
                  <Avatar 
                    src={formData.profileImageUrl} 
                    sx={{ width: 120, height: 120, border: '4px solid #2563eb' }}
                  >
                    <AccountCircleIcon sx={{ fontSize: 60 }} />
                  </Avatar>
                  <IconButton 
                    component="label" 
                    sx={{ 
                      position: 'absolute', 
                      bottom: 0, 
                      right: 0, 
                      bgcolor: 'primary.main', 
                      color: 'white', 
                      '&:hover': { bgcolor: 'primary.dark' }
                    }}
                  >
                    <CloudUploadIcon />
                    <input type="file" hidden accept="image/*" onChange={handleImageUpload} />
                  </IconButton>
                </Box>
              </Box>
            </Grid>

            <Grid item xs={12} md={6}>
              <TextField 
                required 
                fullWidth 
                label="First Name" 
                value={formData.firstName} 
                onChange={(e) => handleInputChange('firstName', e.target.value)}
              />
            </Grid>

            <Grid item xs={12} md={6}>
              <TextField 
                required 
                fullWidth 
                label="Last Name" 
                value={formData.lastName} 
                onChange={(e) => handleInputChange('lastName', e.target.value)} 
              />
            </Grid>

            <Grid item xs={12} md={6}>
              <TextField 
                required 
                fullWidth 
                type="email" 
                label="Email Address" 
                value={formData.email} 
                onChange={(e) => handleInputChange('email', e.target.value)} 
                InputProps={{ startAdornment: <EmailIcon sx={{ mr: 1, color: 'primary.main' }} /> }} 
              />
            </Grid>

            <Grid item xs={12} md={6}>
              <PasswordGenerator 
                password={formData.password}
                onPasswordChange={(p) => handleInputChange('password', p)}
                onRegenerate={generatePassword}
              />
            </Grid>

            <Grid item xs={12} md={6}>
              <TextField 
                fullWidth 
                label="Phone Number" 
                value={formData.phone} 
                onChange={(e) => handleInputChange('phone', e.target.value)} 
                InputProps={{ startAdornment: <PhoneIcon sx={{ mr: 1, color: 'primary.main' }} /> }}
              />
            </Grid>

            <Grid item xs={12} md={6}>
              <TextField 
                fullWidth 
                label="National ID" 
                value={formData.nationalId} 
                onChange={(e) => handleInputChange('nationalId', e.target.value)} 
              />
            </Grid>
          </Grid>
        );

      case 1:
        return (
          <Grid container spacing={3}>
            <Grid item xs={12}>
              <Autocomplete
                freeSolo
                options={uniOptions}
                loading={uniLoading}
                value={formData.university}
                // Use uniInput for text input to decouple it from form data during typing/debouncing
                inputValue={uniInput} 
                onInputChange={(event, newInputValue) => {
                  setUniInput(newInputValue); // Triggers useDebounce
                }}
                onChange={(event, newValue) => {
                  handleInputChange('university', newValue); // Update final form data
                  setUniInput(newValue || ''); // Ensure input text matches selected value
                }}
                renderInput={(params) => (
                  <TextField 
                    {...params} 
                    label="University Affiliation"
                    placeholder="Type to search universities..."
                    helperText="Start typing to search from 9000+ universities worldwide (Debounced Search)"
                    InputProps={{
                      ...params.InputProps,
                      startAdornment: <BusinessIcon sx={{ mr: 1, color: 'primary.main' }} />,
                      endAdornment: (
                        <>
                          {uniLoading ? <CircularProgress color="primary" size={20} /> : null}
                          {params.InputProps.endAdornment}
                        </>
                      ),
                    }}
                  />
                )}
                slotProps={{
                  popper: {
                    sx: {
                      zIndex: 9999,
                      '& .MuiAutocomplete-listbox': {
                        maxHeight: '400px',
                        '& .MuiAutocomplete-option': {
                          padding: '12px 16px',
                          fontSize: '0.95rem',
                        }
                      }
                    }
                  }
                }}
                PaperComponent={({ children, ...other }) => (
                  <Paper 
                    {...other} 
                    elevation={8} 
                    sx={{ 
                      mt: 1,
                      borderRadius: 2,
                      maxHeight: '400px !important',
                    }}
                  >
                    {children}
                  </Paper>
                )}
              />
            </Grid>

            <Grid item xs={12}>
              <Autocomplete 
                multiple 
                options={SPECIALIZATIONS} 
                value={formData.specializations} 
                onChange={(event, newValue) => handleInputChange('specializations', newValue)} 
                renderTags={(value, getTagProps) => 
                  value.map((option, index) => (
                    <Chip 
                      variant="outlined" 
                      label={option} 
                      color="primary"
                      {...getTagProps({ index })} 
                    />
                  ))
                } 
                renderInput={(params) => (
                  <TextField 
                    {...params} 
                    label="Areas of Specialization" 
                    placeholder="Select specializations"
                    helperText="Select all areas where the lecturer has expertise"
                  />
                )}
              />
            </Grid>

            <Grid item xs={12}>
              <FormControlLabel 
                control={
                  <Switch 
                    checked={formData.isActive} 
                    onChange={(e) => handleInputChange('isActive', e.target.checked)}
                    color="primary"
                  />
                } 
                label="Set Profile as Active" 
              />
            </Grid>
          </Grid>
        );

      case 2:
        return (
          <Grid container spacing={3}>
            <Grid item xs={12}>
              <Accordion defaultExpanded>
                <AccordionSummary expandIcon={<ExpandMoreIcon />}>
                  <Typography variant="h6" sx={{ display: 'flex', alignItems: 'center' }}>
                    <WorkIcon sx={{ mr: 1, color: 'primary.main' }} /> 
                    Work Experience ({formData.workExperience.length})
                  </Typography>
                </AccordionSummary>
                <AccordionDetails>
                  <Grid container spacing={2}>
                    <Grid item xs={12} md={6}>
                      <TextField 
                        fullWidth 
                        label="Company" 
                        value={workExp.company} 
                        onChange={(e) => setWorkExp(prev => ({...prev, company: e.target.value}))}
                      />
                    </Grid>
                    <Grid item xs={12} md={6}>
                      <TextField 
                        fullWidth 
                        label="Position" 
                        value={workExp.position} 
                        onChange={(e) => setWorkExp(prev => ({...prev, position: e.target.value}))}
                      />
                    </Grid>
                    <Grid item xs={12} md={4}>
                      <TextField 
                        fullWidth 
                        type="date" 
                        label="Start Date" 
                        InputLabelProps={{ shrink: true }} 
                        value={workExp.startDate} 
                        onChange={(e) => setWorkExp(prev => ({...prev, startDate: e.target.value}))}
                      />
                    </Grid>
                    <Grid item xs={12} md={4}>
                      <TextField 
                        fullWidth 
                        type="date" 
                        label="End Date" 
                        InputLabelProps={{ shrink: true }} 
                        value={workExp.endDate} 
                        onChange={(e) => setWorkExp(prev => ({...prev, endDate: e.target.value}))}
                      />
                    </Grid>
                    <Grid item xs={12} md={4}>
                      <Button 
                        variant="contained" 
                        onClick={addWorkExperience} 
                        fullWidth
                        sx={{ height: '56px' }}
                      >
                        Add Experience
                      </Button>
                    </Grid>
                    <Grid item xs={12}>
                      <TextField 
                        fullWidth 
                        multiline 
                        rows={2} 
                        label="Description" 
                        value={workExp.description} 
                        onChange={(e) => setWorkExp(prev => ({...prev, description: e.target.value}))}
                      />
                    </Grid>
                  </Grid>
                  {formData.workExperience.map((exp) => (
                    <Paper key={exp.id} elevation={2} sx={{ p: 2, mt: 2 }}>
                      <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                        <Box>
                          <Typography variant="subtitle1" fontWeight="bold">
                            {exp.position} at {exp.company}
                          </Typography>
                          <Typography variant="body2" color="text.secondary">
                            {exp.startDate} - {exp.endDate}
                          </Typography>
                        </Box>
                        <IconButton color="error" onClick={() => removeWorkExperience(exp.id)}>
                          <DeleteIcon />
                        </IconButton>
                      </Box>
                    </Paper>
                  ))}
                </AccordionDetails>
              </Accordion>
            </Grid>

            <Grid item xs={12}>
              <Accordion>
                <AccordionSummary expandIcon={<ExpandMoreIcon />}>
                  <Typography variant="h6" sx={{ display: 'flex', alignItems: 'center' }}>
                    <SchoolIcon sx={{ mr: 1, color: 'primary.main' }} /> 
                    Education ({formData.education.length})
                  </Typography>
                </AccordionSummary>
                <AccordionDetails>
                  <Grid container spacing={2}>
                    <Grid item xs={12} md={6}>
                      <TextField 
                        fullWidth 
                        label="Institution" 
                        value={education.institution} 
                        onChange={(e) => setEducation(prev => ({...prev, institution: e.target.value}))}
                      />
                    </Grid>
                    <Grid item xs={12} md={6}>
                      <TextField 
                        fullWidth 
                        label="Degree" 
                        value={education.degree} 
                        onChange={(e) => setEducation(prev => ({...prev, degree: e.target.value}))}
                      />
                    </Grid>
                    <Grid item xs={12} md={4}>
                      <TextField 
                        fullWidth 
                        label="Field of Study" 
                        value={education.field} 
                        onChange={(e) => setEducation(prev => ({...prev, field: e.target.value}))}
                      />
                    </Grid>
                    <Grid item xs={12} md={4}>
                      <TextField 
                        fullWidth 
                        type="date" 
                        label="Start" 
                        InputLabelProps={{ shrink: true }} 
                        value={education.startDate} 
                        onChange={(e) => setEducation(prev => ({...prev, startDate: e.target.value}))}
                      />
                    </Grid>
                    <Grid item xs={12} md={4}>
                      <TextField 
                        fullWidth 
                        type="date" 
                        label="End" 
                        InputLabelProps={{ shrink: true }} 
                        value={education.endDate} 
                        onChange={(e) => setEducation(prev => ({...prev, endDate: e.target.value}))}
                      />
                    </Grid>
                    <Grid item xs={12} md={8}>
                      <TextField 
                        fullWidth 
                        label="GPA/Grade" 
                        value={education.gpa} 
                        onChange={(e) => setEducation(prev => ({...prev, gpa: e.target.value}))}
                      />
                    </Grid>
                    <Grid item xs={12} md={4}>
                      <Button 
                        variant="contained" 
                        onClick={addEducation} 
                        fullWidth
                        sx={{ height: '56px' }}
                      >
                        Add Education
                      </Button>
                    </Grid>
                  </Grid>
                  {formData.education.map((edu) => (
                    <Paper key={edu.id} elevation={2} sx={{ p: 2, mt: 2 }}>
                      <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                        <Box>
                          <Typography variant="subtitle1" fontWeight="bold">
                            {edu.degree} in {edu.field}
                          </Typography>
                          <Typography variant="body2" color="text.secondary">
                            {edu.institution} | GPA: {edu.gpa}
                          </Typography>
                        </Box>
                        <IconButton color="error" onClick={() => removeEducation(edu.id)}>
                          <DeleteIcon />
                        </IconButton>
                      </Box>
                    </Paper>
                  ))}
                </AccordionDetails>
              </Accordion>
            </Grid>
          </Grid>
        );

      case 3:
        return (
          <Grid container spacing={3}>
            <Grid item xs={12}>
              <Alert severity="info" sx={{ mb: 3 }}>
                Please review the information before submitting
              </Alert>
            </Grid>
            <Grid item xs={12} md={6}>
              <Paper elevation={2} sx={{ p: 3 }}>
                <Typography variant="h6" gutterBottom color="primary">Personal Information</Typography>
                <Box sx={{ mt: 2 }}>
                  <Typography><strong>Name:</strong> {formData.firstName} {formData.lastName}</Typography>
                  <Typography><strong>Email:</strong> {formData.email}</Typography>
                  <Typography><strong>Phone:</strong> {formData.phone || 'N/A'}</Typography>
                  <Typography><strong>National ID:</strong> {formData.nationalId || 'N/A'}</Typography>
                </Box>
              </Paper>
            </Grid>
            <Grid item xs={12} md={6}>
              <Paper elevation={2} sx={{ p: 3 }}>
                <Typography variant="h6" gutterBottom color="primary">Professional Info</Typography>
                <Box sx={{ mt: 2 }}>
                  <Typography><strong>University:</strong> {formData.university || 'N/A'}</Typography>
                  <Typography><strong>Specializations:</strong> {formData.specializations.length || 0}</Typography>
                  <Typography><strong>Work Experience:</strong> {formData.workExperience.length} entries</Typography>
                  <Typography><strong>Education:</strong> {formData.education.length} entries</Typography>
                </Box>
              </Paper>
            </Grid>
          </Grid>
        );

      default:
        return null;
    }
  };

  return (
    <GlassCard>
      <CardContent sx={{ p: 4 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', mb: 4 }}>
          <AutoAwesomeIcon sx={{ mr: 2, color: 'primary.main', fontSize: '2.5rem' }} />
          <Typography variant="h4" sx={{ 
            fontWeight: 700, 
            background: 'linear-gradient(45deg, #2563eb, #60a5fa)', 
            WebkitBackgroundClip: 'text', 
            WebkitTextFillColor: 'transparent' 
          }}>
            Add Lecturer Profile
          </Typography>
        </Box>

        <Stepper activeStep={activeStep} sx={{ mb: 4 }}>
          {steps.map((label) => (
            <Step key={label}>
              <StepLabel>{label}</StepLabel>
            </Step>
          ))}
        </Stepper>

        <Box sx={{ minHeight: '400px' }}>
          {renderStepContent(activeStep)}
        </Box>

        <Box sx={{ display: 'flex', justifyContent: 'space-between', mt: 4 }}>
          <Button
            disabled={activeStep === 0}
            onClick={handleBack}
            startIcon={<NavigateBeforeIcon />}
            variant="outlined"
          >
            Back
          </Button>
          <Box sx={{ display: 'flex', gap: 2 }}>
            {activeStep === steps.length - 1 ? (
              <Button
                variant="contained"
                onClick={handleSubmit}
                disabled={loading}
                startIcon={loading ? <CircularProgress size={20} color="inherit" /> : <CheckCircleIcon />}
              >
                {loading ? 'Submitting...' : 'Submit'}
              </Button>
            ) : (
              <Button
                variant="contained"
                onClick={handleNext}
                endIcon={<NavigateNextIcon />}
              >
                Next
              </Button>
            )}
          </Box>
        </Box>
      </CardContent>
    </GlassCard>
  );
};

// ==========================================
// STUDENT FORM (SIMPLIFIED)
// ==========================================

const AddStudentForm = ({ onStudentAdded }) => {
  const [formData, setFormData] = useState({
    firstName: '', lastName: '', email: '', phone: '', nationalId: '',
    dateOfBirth: '', profileImageUrl: null, isActive: true, password: '',
  });

  const [loading, setLoading] = useState(false);

  const generatePassword = useCallback(() => {
    const { firstName, lastName, nationalId } = formData;
    if (firstName && lastName) {
      const idSuffix = nationalId ? nationalId.slice(-4) : '2024';
      const newPassword = `${firstName.toLowerCase().charAt(0)}${lastName.toLowerCase()}${idSuffix}`;
      setFormData(prev => ({ ...prev, password: newPassword }));
    }
  }, [formData.firstName, formData.lastName, formData.nationalId]);

  useEffect(() => {
    generatePassword();
  }, [formData.firstName, formData.lastName, formData.nationalId, generatePassword]);

  const handleInputChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleImageUpload = async (event) => {
    const file = event.target.files[0];
    if (file) {
      if (file.size > 2 * 1024 * 1024) {
        onStudentAdded({ severity: 'warning', message: 'Image too large (max 2MB).' });
        return;
      }
      try {
        const base64 = await toBase64(file);
        setFormData(prev => ({ ...prev, profileImageUrl: base64 }));
      } catch (error) {
        onStudentAdded({ severity: 'error', message: 'Could not process image.' });
      }
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!formData.firstName || !formData.lastName || !formData.email || !formData.password) {
      onStudentAdded({ severity: 'warning', message: 'Please fill in all required fields.' });
      return;
    }

    setLoading(true);
    try {
      const studentData = {
        ...formData,
        fullName: `${formData.firstName} ${formData.lastName}`,
        studentId: 'STU' + Date.now().toString().slice(-6),
        createdAt: new Date().toISOString(), // Add creation date for Activity Feed
      };

      const response = await axios.post(`${API_BASE_URL}/students`, studentData);

      setFormData({
        firstName: '', lastName: '', email: '', phone: '', nationalId: '',
        dateOfBirth: '', profileImageUrl: null, isActive: true, password: '',
      });

      onStudentAdded({
        severity: 'success',
        message: response.data.message || 'Student added successfully!',
      });
    } catch (error) {
      const errorMessage = error.response?.data?.message || `Failed to add student: ${error.message}`;
      onStudentAdded({ severity: 'error', message: errorMessage });
    } finally {
      setLoading(false);
    }
  };

  return (
    <GlassCard>
      <CardContent sx={{ p: 4 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', mb: 4 }}>
          <PersonAddIcon sx={{ mr: 2, color: 'primary.main', fontSize: '2.5rem' }} />
          <Typography variant="h4" sx={{ 
            fontWeight: 700, 
            background: 'linear-gradient(45deg, #2563eb, #60a5fa)', 
            WebkitBackgroundClip: 'text', 
            WebkitTextFillColor: 'transparent' 
          }}>
            Add Student Profile
          </Typography>
        </Box>

        <Box component="form" onSubmit={handleSubmit}>
          <Box sx={{ display: 'flex', justifyContent: 'center', mb: 4 }}>
            <Box sx={{ position: 'relative' }}>
              <Avatar
                src={formData.profileImageUrl}
                sx={{ width: 120, height: 120, border: '4px solid #2563eb' }}
              >
                <PersonAddIcon sx={{ fontSize: 60 }} />
              </Avatar>
              <IconButton 
                component="label" 
                sx={{ 
                  position: 'absolute', 
                  bottom: 0, 
                  right: 0, 
                  bgcolor: 'primary.main', 
                  color: 'white', 
                  '&:hover': { bgcolor: 'primary.dark' }
                }}
              >
                <CloudUploadIcon />
                <input type="file" hidden accept="image/*" onChange={handleImageUpload} />
              </IconButton>
            </Box>
          </Box>

          <Grid container spacing={3}>
            <Grid item xs={12} md={6}>
              <TextField 
                required 
                fullWidth 
                label="First Name" 
                value={formData.firstName} 
                onChange={(e) => handleInputChange('firstName', e.target.value)} 
              />
            </Grid>

            <Grid item xs={12} md={6}>
              <TextField 
                required 
                fullWidth 
                label="Last Name" 
                value={formData.lastName} 
                onChange={(e) => handleInputChange('lastName', e.target.value)} 
              />
            </Grid>

            <Grid item xs={12} md={6}>
              <TextField 
                required 
                fullWidth 
                type="email" 
                label="Email" 
                value={formData.email} 
                onChange={(e) => handleInputChange('email', e.target.value)} 
                InputProps={{ startAdornment: <EmailIcon sx={{ mr: 1, color: 'primary.main' }} /> }} 
              />
            </Grid>

            <Grid item xs={12} md={6}>
              <PasswordGenerator 
                password={formData.password}
                onPasswordChange={(p) => handleInputChange('password', p)}
                onRegenerate={generatePassword}
              />
            </Grid>

            <Grid item xs={12} md={6}>
              <TextField
                fullWidth
                label="Phone"
                value={formData.phone}
                onChange={(e) => handleInputChange('phone', e.target.value)}
                InputProps={{ startAdornment: <PhoneIcon sx={{ mr: 1, color: 'primary.main' }} /> }}
              />
            </Grid>

            <Grid item xs={12} md={6}>
              <TextField
                fullWidth
                label="National ID"
                value={formData.nationalId}
                onChange={(e) => handleInputChange('nationalId', e.target.value)}
              />
            </Grid>

            <Grid item xs={12} md={6}>
              <TextField
                fullWidth
                type="date"
                label="Date of Birth"
                InputLabelProps={{ shrink: true }}
                value={formData.dateOfBirth}
                onChange={(e) => handleInputChange('dateOfBirth', e.target.value)}
                InputProps={{ startAdornment: <CalendarTodayIcon sx={{ mr: 1, color: 'primary.main' }} /> }}
              />
            </Grid>

            <Grid item xs={12}>
              <FormControlLabel 
                control={
                  <Switch 
                    checked={formData.isActive} 
                    onChange={(e) => handleInputChange('isActive', e.target.checked)}
                    color="primary"
                  />
                } 
                label="Set Profile as Active" 
              />
            </Grid>

            <Grid item xs={12}>
              <Box sx={{ display: 'flex', justifyContent: 'center', mt: 2 }}>
                <Button 
                  type="submit" 
                  variant="contained" 
                  size="large" 
                  disabled={loading} 
                  sx={{ px: 6, py: 1.5 }}
                >
                  {loading ? <><CircularProgress size={20} color="inherit" sx={{ mr: 1 }} /> Processing...</> : 'Add Student'}
                </Button>
              </Box>
            </Grid>
          </Grid>
        </Box>
      </CardContent>
    </GlassCard>
  );
};

// ==========================================
// ADVANCED ANALYTICS COMPONENTS
// ==========================================

// Enhanced Metric Card with Sparkline
const MetricCard = ({ title, value, change, changeType, icon, gradient, sparklineData }) => {
  const isPositive = changeType === 'increase';
  
  return (
    <StatCard gradient={gradient}>
      <CardContent sx={{ position: 'relative', height: '100%' }}>
        <Box sx={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 2 }}>
            <Box sx={{ flex: 1 }}>
              <Typography variant="body2" sx={{ opacity: 0.9, mb: 1, fontSize: '0.875rem', fontWeight: 500 }}>
                {title}
              </Typography>
              <Typography variant="h3" sx={{ fontWeight: 'bold', mb: 1, fontSize: '2.5rem' }}>
                {value.toLocaleString()}
              </Typography>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <Chip 
                  label={`${isPositive ? '+' : ''}${change}%`}
                  size="small"
                  icon={isPositive ? <TrendingUpIcon /> : <TrendingUpIcon sx={{ transform: 'rotate(180deg)' }} />}
                  sx={{ 
                    bgcolor: 'rgba(255,255,255,0.25)', 
                    color: 'white',
                    fontWeight: 600,
                    height: 24
                  }} 
                />
                <Typography variant="caption" sx={{ opacity: 0.8, fontSize: '0.75rem' }}>
                  vs last month
                </Typography>
              </Box>
            </Box>
            <Box sx={{ 
              bgcolor: 'rgba(255,255,255,0.2)', 
              borderRadius: 3, 
              p: 1.5,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}>
              {icon}
            </Box>
          </Box>
          
          {sparklineData && sparklineData.length > 0 && (
            <Box sx={{ mt: 'auto', height: 50 }}>
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={sparklineData}>
                  <defs>
                    <linearGradient id={`spark-${title}`} x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#ffffff" stopOpacity={0.6}/>
                      <stop offset="95%" stopColor="#ffffff" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <Area 
                    type="monotone" 
                    dataKey="value" 
                    stroke="#ffffff" 
                    strokeWidth={2}
                    fillOpacity={1} 
                    fill={`url(#spark-${title})`}
                    dot={false}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </Box>
          )}
        </Box>
      </CardContent>
    </StatCard>
  );
};

// Interactive Growth Chart with Enhanced Features
const GrowthChart = ({ data, title }) => {
  const [activeView, setActiveView] = useState('all');
  const { isDark } = useThemeToggle();

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      return (
        <Paper elevation={4} sx={{ p: 2, borderRadius: 2, minWidth: 200 }}>
          <Typography variant="subtitle2" fontWeight={600} gutterBottom>
            {label}
          </Typography>
          {payload.map((entry, index) => (
            <Box key={index} sx={{ display: 'flex', justifyContent: 'space-between', mt: 1 }}>
              <Typography variant="body2" color={entry.color} fontWeight={500}>
                {entry.name}:
              </Typography>
              <Typography variant="body2" fontWeight={600} sx={{ ml: 2 }}>
                {entry.value}
              </Typography>
            </Box>
          ))}
          <Divider sx={{ my: 1 }} />
          <Typography variant="caption" color="text.secondary">
            Total: {payload.reduce((sum, entry) => sum + entry.value, 0)}
          </Typography>
        </Paper>
      );
    }
    return null;
  };

  return (
    <GlassCard>
      <CardContent sx={{ p: 3 }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
          <Box sx={{ display: 'flex', alignItems: 'center' }}>
            <Box sx={{ 
              bgcolor: 'primary.main', 
              borderRadius: 2, 
              p: 1, 
              display: 'flex',
              mr: 2
            }}>
              <TrendingUpIcon sx={{ color: 'white' }} />
            </Box>
            <Box>
              <Typography variant="h6" fontWeight={600}>
                {title}
              </Typography>
              <Typography variant="caption" color="text.secondary">
                Year-to-date performance metrics
              </Typography>
            </Box>
          </Box>
          <Box sx={{ display: 'flex', gap: 1 }}>
            {['all', 'students', 'lecturers'].map((view) => (
              <Button
                key={view}
                size="small"
                variant={activeView === view ? 'contained' : 'outlined'}
                onClick={() => setActiveView(view)}
                sx={{ textTransform: 'capitalize', minWidth: 80 }}
              >
                {view}
              </Button>
            ))}
          </Box>
        </Box>

        <ResponsiveContainer width="100%" height={450}>
          <AreaChart data={data} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
            <defs>
              <linearGradient id="colorStudents" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#3b82f6" stopOpacity={isDark ? 0.6 : 0.8}/>
                <stop offset="95%" stopColor="#3b82f6" stopOpacity={isDark ? 0.1 : 0.1}/>
              </linearGradient>
              <linearGradient id="colorLecturers" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#10b981" stopOpacity={isDark ? 0.6 : 0.8}/>
                <stop offset="95%" stopColor="#10b981" stopOpacity={isDark ? 0.1 : 0.1}/>
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke={isDark ? '#475569' : '#e0e0e0'} vertical={false} />
            <XAxis 
              dataKey="name" 
              tick={{ fontSize: 13, fill: isDark ? '#94a3b8' : '#64748b' }}
              tickLine={false}
              axisLine={{ stroke: isDark ? '#475569' : '#e0e0e0' }}
            />
            <YAxis 
              tick={{ fontSize: 13, fill: isDark ? '#94a3b8' : '#64748b' }}
              tickLine={false}
              axisLine={{ stroke: isDark ? '#475569' : '#e0e0e0' }}
            />
            <Tooltip content={<CustomTooltip />} />
            <Legend 
              wrapperStyle={{ paddingTop: 20 }}
              iconType="circle"
            />
            {(activeView === 'all' || activeView === 'students') && (
              <Area 
                type="monotone" 
                dataKey="students" 
                stroke="#3b82f6" 
                strokeWidth={3}
                fillOpacity={1} 
                fill="url(#colorStudents)" 
                activeDot={{ r: 8, strokeWidth: 2, stroke: isDark ? '#374151' : '#fff' }}
                animationDuration={800}
              />
            )}
            {(activeView === 'all' || activeView === 'lecturers') && (
              <Area 
                type="monotone" 
                dataKey="lecturers" 
                stroke="#10b981" 
                strokeWidth={3}
                fillOpacity={1} 
                fill="url(#colorLecturers)" 
                activeDot={{ r: 8, strokeWidth: 2, stroke: isDark ? '#374151' : '#fff' }}
                animationDuration={800}
              />
            )}
          </AreaChart>
        </ResponsiveContainer>
      </CardContent>
    </GlassCard>
  );
};

// Enhanced Distribution Donut Chart
const DistributionChart = ({ data, title }) => {
  const [activeIndex, setActiveIndex] = useState(null);
  
  const total = data.reduce((sum, item) => sum + item.value, 0);

  const CustomLabel = ({ cx, cy, midAngle, innerRadius, outerRadius, percent, index }) => {
    const radius = innerRadius + (outerRadius - innerRadius) * 0.5;
    const x = cx + radius * Math.cos(-midAngle * Math.PI / 180);
    const y = cy + radius * Math.sin(-midAngle * Math.PI / 180);

    return (
      <text 
        x={x} 
        y={y} 
        fill="white" 
        textAnchor={x > cx ? 'start' : 'end'} 
        dominantBaseline="central"
        style={{ 
          fontSize: '14px', 
          fontWeight: 600,
          filter: 'drop-shadow(0px 1px 2px rgba(0,0,0,0.3))'
        }}
      >
        {`${(percent * 100).toFixed(0)}%`}
      </text>
    );
  };

  return (
    <GlassCard>
      <CardContent sx={{ p: 3 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
          <Box sx={{ 
            bgcolor: 'primary.main', 
            borderRadius: 2, 
            p: 1, 
            display: 'flex',
            mr: 2
          }}>
            <AnalyticsIcon sx={{ color: 'white' }} />
          </Box>
          <Box>
            <Typography variant="h6" fontWeight={600}>
              {title}
            </Typography>
            <Typography variant="caption" color="text.secondary">
              Current system composition
            </Typography>
          </Box>
        </Box>

        <ResponsiveContainer width="100%" height={400}>
          <PieChart>
            <Pie
              data={data}
              cx="50%"
              cy="50%"
              innerRadius={100}
              outerRadius={160}
              paddingAngle={3}
              dataKey="value"
              labelLine={false}
              label={CustomLabel}
              onMouseEnter={(_, index) => setActiveIndex(index)}
              onMouseLeave={() => setActiveIndex(null)}
              animationDuration={800}
            >
              {data.map((entry, index) => (
                <Cell 
                  key={`cell-${index}`} 
                  fill={entry.color}
                  style={{
                    filter: activeIndex === index ? 'brightness(1.1)' : 'brightness(1)',
                    transition: 'all 0.3s ease'
                  }}
                />
              ))}
            </Pie>
            <Tooltip 
              content={({ active, payload }) => {
                if (active && payload && payload.length) {
                  const data = payload[0];
                  return (
                    <Paper elevation={4} sx={{ p: 2, borderRadius: 2 }}>
                      <Typography variant="subtitle2" fontWeight={600} gutterBottom>
                        {data.name}
                      </Typography>
                      <Typography variant="h6" color={data.payload.color} fontWeight={600}>
                        {data.value}
                      </Typography>
                      <Typography variant="caption" color="text.secondary">
                        {((data.value / total) * 100).toFixed(1)}% of total
                      </Typography>
                    </Paper>
                  );
                }
                return null;
              }}
            />
          </PieChart>
        </ResponsiveContainer>

        <Box sx={{ mt: 3 }}>
          <Grid container spacing={2}>
            {data.map((item, index) => (
              <Grid item xs={6} key={index}>
                <Paper 
                  elevation={0} 
                  sx={{ 
                    p: 2, 
                    bgcolor: `${item.color}15`,
                    borderLeft: `4px solid ${item.color}`,
                    transition: 'all 0.3s ease',
                    '&:hover': {
                      bgcolor: `${item.color}25`,
                      transform: 'translateX(4px)'
                    }
                  }}
                >
                  <Typography variant="caption" color="text.secondary" fontWeight={500}>
                    {item.name}
                  </Typography>
                  <Typography variant="h6" fontWeight={600} sx={{ color: item.color }}>
                    {item.value}
                  </Typography>
                </Paper>
              </Grid>
            ))}
          </Grid>
        </Box>
      </CardContent>
    </GlassCard>
  );
};

// Enhanced Activity Feed
const ActivityFeed = ({ activities, title }) => {
  return (
    <GlassCard>
      <CardContent sx={{ p: 3 }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
          <Box sx={{ display: 'flex', alignItems: 'center' }}>
            <Box sx={{ 
              bgcolor: 'primary.main', 
              borderRadius: 2, 
              p: 1, 
              display: 'flex',
              mr: 2
            }}>
              <CalendarTodayIcon sx={{ color: 'white' }} />
            </Box>
            <Box>
              <Typography variant="h6" fontWeight={600}>
                {title}
              </Typography>
              <Typography variant="caption" color="text.secondary">
                Last 5 additions to the system
              </Typography>
            </Box>
          </Box>
          <Button size="small" endIcon={<NavigateNextIcon />}>
            View All
          </Button>
        </Box>

        <Box sx={{ mt: 2 }}>
          {activities.map((activity, index) => (
            <Paper
              key={activity._id || index}
              elevation={0}
              sx={{
                p: 2.5,
                mb: 2,
                borderLeft: '4px solid',
                borderLeftColor: 'primary.main',
                transition: 'all 0.3s ease',
                '&:hover': {
                  bgcolor: 'rgba(37, 99, 235, 0.05)',
                  transform: 'translateX(8px)',
                  boxShadow: '0 4px 12px rgba(0,0,0,0.08)'
                }
              }}
            >
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                <Avatar
                  src={activity.profileImageUrl}
                  sx={{ 
                    width: 56, 
                    height: 56,
                    border: '3px solid',
                    borderColor: 'primary.light'
                  }}
                >
                  {activity.firstName?.[0]}{activity.lastName?.[0]}
                </Avatar>
                <Box sx={{ flex: 1 }}>
                  <Typography variant="subtitle1" fontWeight={600} sx={{ mb: 0.5 }}>
                    {activity.fullName || `${activity.firstName} ${activity.lastName}`}
                  </Typography>
                  <Typography variant="body2" color="text.secondary" sx={{ mb: 0.5 }}>
                    {activity.email}
                  </Typography>
                  <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
                    {activity.specializations?.slice(0, 2).map((spec, i) => (
                      <Chip
                        key={i}
                        label={spec}
                        size="small"
                        sx={{ 
                          height: 20, 
                          fontSize: '0.7rem',
                          bgcolor: 'primary.light',
                          color: 'white'
                        }}
                      />
                    ))}
                  </Box>
                </Box>
                <Box sx={{ textAlign: 'right' }}>
                  <Chip 
                    label="New" 
                    size="small" 
                    color="success"
                    icon={<CheckCircleIcon />}
                  />
                  <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mt: 1 }}>
                    {activity.createdAt ? new Date(activity.createdAt).toLocaleDateString() : 'Recently'}
                  </Typography>
                </Box>
              </Box>
            </Paper>
          ))}
        </Box>
      </CardContent>
    </GlassCard>
  );
};

// Comparison Bar Chart Component
const ComparisonChart = ({ data, title }) => {
    const { isDark } = useThemeToggle();
    
  const CustomBarTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      return (
        <Paper elevation={4} sx={{ p: 2, borderRadius: 2 }}>
          <Typography variant="subtitle2" fontWeight={600} gutterBottom>
            {label}
          </Typography>
          {payload.map((entry, index) => (
            <Box key={index} sx={{ display: 'flex', justifyContent: 'space-between', mt: 1, gap: 2 }}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <Box sx={{ 
                  width: 12, 
                  height: 12, 
                  borderRadius: '50%', 
                  bgcolor: entry.color 
                }} />
                <Typography variant="body2" fontWeight={500}>
                  {entry.name}:
                </Typography>
              </Box>
              <Typography variant="body2" fontWeight={600}>
                {entry.value}
              </Typography>
            </Box>
          ))}
        </Paper>
      );
    }
    return null;
  };

  return (
    <GlassCard>
      <CardContent sx={{ p: 3 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
          <Box sx={{ 
            bgcolor: 'primary.main', 
            borderRadius: 2, 
            p: 1, 
            display: 'flex',
            mr: 2
          }}>
            <AnalyticsIcon sx={{ color: 'white' }} />
          </Box>
          <Box>
            <Typography variant="h6" fontWeight={600}>
              {title}
            </Typography>
            <Typography variant="caption" color="text.secondary">
              Comparative analysis across categories
            </Typography>
          </Box>
        </Box>

        <ResponsiveContainer width="100%" height={400}>
          <BarChart data={data} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke={isDark ? '#475569' : '#e0e0e0'} />
            <XAxis 
              dataKey="name" 
              tick={{ fontSize: 13, fill: isDark ? '#94a3b8' : '#64748b' }}
              tickLine={false}
              axisLine={{ stroke: isDark ? '#475569' : '#e0e0e0' }}
            />
            <YAxis 
              tick={{ fontSize: 13, fill: isDark ? '#94a3b8' : '#64748b' }}
              tickLine={false}
              axisLine={{ stroke: isDark ? '#475569' : '#e0e0e0' }}
            />
            <Tooltip content={<CustomBarTooltip />} />
            <Legend 
              wrapperStyle={{ paddingTop: 20 }}
              iconType="circle"
            />
            <Bar 
              dataKey="current" 
              name="Current Quarter"
              fill="#3b82f6" 
              radius={[8, 8, 0, 0]}
              animationDuration={800}
            />
            <Bar 
              dataKey="previous" 
              name="Previous Quarter"
              fill={isDark ? '#94a3b8' : '#94a3b8'} 
              radius={[8, 8, 0, 0]}
              animationDuration={800}
            />
          </BarChart>
        </ResponsiveContainer>
      </CardContent>
    </GlassCard>
  );
};

// Performance Metrics Component
const PerformanceMetrics = ({ metrics }) => {
  return (
    <GlassCard>
      <CardContent sx={{ p: 3 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
          <Box sx={{ 
            bgcolor: 'primary.main', 
            borderRadius: 2, 
            p: 1, 
            display: 'flex',
            mr: 2
          }}>
            <TrendingUpIcon sx={{ color: 'white' }} />
          </Box>
          <Box>
            <Typography variant="h6" fontWeight={600}>
              Performance Indicators
            </Typography>
            <Typography variant="caption" color="text.secondary">
              Key performance metrics at a glance
            </Typography>
          </Box>
        </Box>

        <Grid container spacing={3}>
          {metrics.map((metric, index) => (
            <Grid item xs={12} sm={6} key={index}>
              <Paper
                elevation={0}
                sx={{
                  p: 3,
                  borderRadius: 3,
                  border: '1px solid',
                  borderColor: 'divider',
                  transition: 'all 0.3s ease',
                  '&:hover': {
                    borderColor: 'primary.main',
                    boxShadow: '0 4px 20px rgba(37, 99, 235, 0.15)'
                  }
                }}
              >
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 2 }}>
                  <Typography variant="body2" color="text.secondary" fontWeight={500}>
                    {metric.label}
                  </Typography>
                  <Chip
                    label={metric.status}
                    size="small"
                    color={metric.status === 'Good' ? 'success' : metric.status === 'Fair' ? 'warning' : 'error'}
                    sx={{ height: 20, fontSize: '0.7rem' }}
                  />
                </Box>
                <Typography variant="h4" fontWeight={700} color="primary.main" gutterBottom>
                  {metric.value}%
                </Typography>
                <LinearProgress
                  variant="determinate"
                  value={metric.value}
                  sx={{
                    height: 8,
                    borderRadius: 4,
                    bgcolor: 'grey.200',
                    '& .MuiLinearProgress-bar': {
                      borderRadius: 4,
                      bgcolor: metric.status === 'Good' ? 'success.main' : metric.status === 'Fair' ? 'warning.main' : 'error.main'
                    }
                  }}
                />
                <Typography variant="caption" color="text.secondary" sx={{ mt: 1, display: 'block' }}>
                  Target: {metric.target}%
                </Typography>
              </Paper>
            </Grid>
          ))}
        </Grid>
      </CardContent>
    </GlassCard>
  );
};

// ==========================================
// ENHANCED DASHBOARD CONTENT
// ==========================================

const DashboardContent = ({ onRefresh, lecturers, students, courses, loading, error }) => {
  const { toggleTheme } = useThemeToggle();
  // Calculate statistics with trends
  const statsData = useMemo(() => {
    const activeLecturers = lecturers.filter(l => l.isActive !== false).length;
    const activeStudents = students.filter(s => s.isActive !== false).length;
    const activeCourses = courses.length;
    
    return {
      lecturers: activeLecturers,
      students: activeStudents,
      courses: activeCourses,
      admins: 3,
      lecturerChange: 12,
      studentChange: 8,
      courseChange: 5,
    };
  }, [lecturers, students, courses]);

  // Generate sparkline data for metric cards
  const generateSparklineData = (baseValue, variance = 0.2) => {
    return Array.from({ length: 12 }, (_, i) => ({
      value: Math.floor(baseValue * (0.5 + Math.random() * variance) + i * (baseValue / 20))
    }));
  };

  // Calculate monthly growth data
  const chartData = useMemo(() => {
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    const monthlyData = {};
    
    months.forEach(month => {
      monthlyData[month] = { name: month, lecturers: 0, students: 0 };
    });

    [...lecturers, ...students].forEach(item => {
      if (item.createdAt) {
        const date = new Date(item.createdAt);
        if (date.getFullYear() === new Date().getFullYear()) {
          const monthName = months[date.getMonth()];
          if (monthlyData[monthName]) {
            const type = item.lecturerId ? 'lecturers' : 'students';
            monthlyData[monthName][type]++;
          }
        }
      }
    });

    return Object.values(monthlyData);
  }, [lecturers, students]);

  // Distribution pie chart data
  const pieData = useMemo(() => [
    { name: 'Students', value: statsData.students, color: '#3b82f6' },
    { name: 'Lecturers', value: statsData.lecturers, color: '#10b981' },
    { name: 'Courses', value: statsData.courses, color: '#f59e0b' },
    { name: 'Admins', value: statsData.admins, color: '#ef4444' },
  ], [statsData]);

  // Comparison data for bar chart
  const comparisonData = useMemo(() => [
    { name: 'Q1', current: 45, previous: 38 },
    { name: 'Q2', current: 62, previous: 52 },
    { name: 'Q3', current: 78, previous: 65 },
    { name: 'Q4', current: statsData.students + statsData.lecturers, previous: 85 },
  ], [statsData]);

  // Performance metrics
  const performanceMetrics = [
    { label: 'System Uptime', value: 99.8, target: 99.5, status: 'Good' },
    { label: 'User Satisfaction', value: 94, target: 90, status: 'Good' },
    { label: 'Data Accuracy', value: 87, target: 95, status: 'Fair' },
    { label: 'Response Time', value: 92, target: 90, status: 'Good' },
  ];

  if (loading) {
    return (
      <Box sx={{ py: 8 }}>
        <Grid container spacing={3}>
          {[1, 2, 3, 4].map((item) => (
            <Grid item xs={12} sm={6} md={3} key={item}>
              <Card>
                <CardContent>
                  <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
                    <LinearProgress color="primary" />
                    <Box sx={{ height: 60, bgcolor: 'primary.light', opacity: 0.1, borderRadius: 1 }} />
                    <Box sx={{ height: 20, bgcolor: 'primary.light', opacity: 0.1, borderRadius: 1, width: '60%' }} />
                  </Box>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
        <Box sx={{ textAlign: 'center', mt: 4 }}>
          <CircularProgress size={60} color="primary" />
          <Typography variant="h6" color="text.secondary" sx={{ mt: 2 }}>
            Loading advanced analytics...
          </Typography>
        </Box>
      </Box>
    );
  }
  
  if (error) {
    return (
      <Alert severity="error" sx={{ mt: 3, borderRadius: 3 }}>
        <Typography variant="h6" gutterBottom>Error Loading Dashboard</Typography>
        <Typography variant="body2">{error}</Typography>
        <Button variant="outlined" onClick={onRefresh} sx={{ mt: 2 }}>
          Retry
        </Button>
      </Alert>
    );
  }

  return (
    <Box sx={{ animation: `${fadeInEmotion} 0.5s ease-out` }}>
      {/* --- Dashboard Hero (Creative & Modern Design) --- */}
      <DashboardHero>
        <Grid container spacing={4} alignItems="center">
            <Grid item xs={12} md={8}>
                <Typography variant="h3" sx={{ fontWeight: 800, mb: 1 }}>
                    Welcome to Academix Admin Portal!
                </Typography>
                <Typography variant="h6" sx={{ fontWeight: 300, opacity: 0.9 }}>
                    Your centralized hub for institutional data and management.
                </Typography>
                <Box sx={{ mt: 3, display: 'flex', gap: 2 }}>
                    <Button
                        variant="contained"
                        sx={{ 
                            bgcolor: '#fff', 
                            color: 'primary.main', 
                            '&:hover': { bgcolor: '#eee' },
                            boxShadow: '0 4px 12px rgba(0,0,0,0.2)'
                        }}
                        startIcon={<TrendingUpIcon />}
                        onClick={onRefresh}
                    >
                        Refresh Data
                    </Button>
                    <Button
                        variant="outlined"
                        sx={{ 
                            color: '#fff', 
                            borderColor: '#fff', 
                            '&:hover': { bgcolor: 'rgba(255,255,255,0.1)' }
                        }}
                        startIcon={<Brightness7Icon />}
                        onClick={toggleTheme}
                    >
                        Toggle Theme
                    </Button>
                </Box>
            </Grid>
            <Grid item xs={12} md={4} sx={{ textAlign: 'center' }}>
                <SchoolIcon sx={{ fontSize: 120, opacity: 0.8 }} />
            </Grid>
        </Grid>
      </DashboardHero>


      {/* Enhanced Metric Cards with Sparklines */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid item xs={12} sm={6} lg={3}>
          <MetricCard
            title="Active Lecturers"
            value={statsData.lecturers}
            change={statsData.lecturerChange}
            changeType="increase"
            icon={<VideoLibraryIcon sx={{ fontSize: 40 }} />}
            gradient="linear-gradient(135deg, #667eea 0%, #764ba2 100%)"
            sparklineData={generateSparklineData(statsData.lecturers)}
          />
        </Grid>
        <Grid item xs={12} sm={6} lg={3}>
          <MetricCard
            title="Total Students"
            value={statsData.students}
            change={statsData.studentChange}
            changeType="increase"
            icon={<GroupIcon sx={{ fontSize: 40 }} />}
            gradient="linear-gradient(135deg, #f093fb 0%, #f5576c 100%)"
            sparklineData={generateSparklineData(statsData.students)}
          />
        </Grid>
        <Grid item xs={12} sm={6} lg={3}>
          <MetricCard
            title="Active Courses"
            value={statsData.courses}
            change={statsData.courseChange}
            changeType="increase"
            icon={<BookIcon sx={{ fontSize: 40 }} />}
            gradient="linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)"
            sparklineData={generateSparklineData(statsData.courses)}
          />
        </Grid>
        <Grid item xs={12} sm={6} lg={3}>
          <MetricCard
            title="System Admins"
            value={statsData.admins}
            change={0}
            changeType="stable"
            icon={<AdminPanelSettingsIcon sx={{ fontSize: 40 }} />}
            gradient="linear-gradient(135deg, #fa709a 0%, #fee140 100%)"
            sparklineData={generateSparklineData(3, 0.1)}
          />
        </Grid>
      </Grid>

      {/* Main Charts Section */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid item xs={12} lg={8}>
          <GrowthChart data={chartData} title="Monthly Growth Trends" />
        </Grid>
        <Grid item xs={12} lg={4}>
          <DistributionChart data={pieData} title="User Distribution" />
        </Grid>
      </Grid>

      {/* Secondary Analytics */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid item xs={12} lg={6}>
          <ComparisonChart data={comparisonData} title="Quarterly Comparison" />
        </Grid>
        <Grid item xs={12} lg={6}>
          <PerformanceMetrics metrics={performanceMetrics} />
        </Grid>
      </Grid>

      {/* Recent Activities */}
      <Grid container spacing={3}>
        <Grid item xs={12}>
          <ActivityFeed 
            activities={lecturers.slice(0, 5)} 
            title="Recent Lecturer Additions" 
          />
        </Grid>
      </Grid>
    </Box>
  );
};

// ==========================================
// MAIN ADMIN DASHBOARD
// ==========================================

const AdminDashboard = () => {
  const [currentView, setCurrentView] = useState('dashboard');
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' });
  const [refreshTrigger, setRefreshTrigger] = useState(0);

  const { lecturers, students, courses, loading, error } = useData(refreshTrigger);
  const { isDark, toggleTheme } = useThemeToggle();

  const handleRefresh = () => {
    setRefreshTrigger(prev => prev + 1);
  };

  const handleSnackbarClose = (event, reason) => {
    if (reason === 'clickaway') return;
    setSnackbar({ ...snackbar, open: false });
  };

  const showSuccessAndRefresh = (result) => {
    setSnackbar({ open: true, ...result });
    if (result.severity === 'success') {
      handleRefresh();
      setTimeout(() => setCurrentView('dashboard'), 1500);
    }
  };

  const menuItems = [
    { text: 'Dashboard', icon: <DashboardIcon />, view: 'dashboard', badge: null },
    { text: 'Add Lecturers', icon: <VideoLibraryIcon />, view: 'addLecturer', badge: null },
    { text: 'Add Students', icon: <PersonAddIcon />, view: 'addStudent', badge: null },
    { text: 'Add Admins', icon: <AdminPanelSettingsIcon />, view: 'addAdmin', badge: 'Pro' },
    { text: 'Schedule', icon: <ScheduleIcon />, view: 'schedule', badge: 'Pro' },
    { text: 'Materials', icon: <BookIcon />, view: 'materials', badge: 'Pro' },
    { text: 'Grades', icon: <GradingIcon />, view: 'grades', badge: 'Pro' },
    { text: 'Lecturers', icon: <AccountCircleIcon />, view: 'lecturers', badge: lecturers.length },
    { text: 'Students', icon: <GroupIcon />, view: 'students', badge: students.length },
  ];

  const renderContent = () => {
    switch (currentView) {
      case 'dashboard':
        return (
          <DashboardContent 
            onRefresh={handleRefresh}
            lecturers={lecturers}
            students={students}
            courses={courses}
            loading={loading}
            error={error}
          />
        );
      case 'addLecturer':
        return <AddLecturerForm onLecturerAdded={showSuccessAndRefresh} />;
      case 'addStudent':
        return <AddStudentForm onStudentAdded={showSuccessAndRefresh} />;
      default:
        return (
          <GlassCard>
            <CardContent sx={{ textAlign: 'center', py: 8 }}>
              <AutoAwesomeIcon sx={{ fontSize: 100, color: 'primary.main', mb: 3, opacity: 0.8 }} />
              <Typography variant="h4" gutterBottom fontWeight={700}>
                Coming Soon
              </Typography>
              <Typography variant="body1" color="text.secondary" sx={{ mb: 4 }}>
                This feature is under development
              </Typography>
              <Button 
                variant="contained" 
                onClick={() => setCurrentView('dashboard')}
                size="large"
              >
                Back to Dashboard
              </Button>
            </CardContent>
          </GlassCard>
        );
    }
  };

  return (
    <Root>
        {/* App Bar */}
        <AppBarStyled position="fixed">
          <Toolbar sx={{ py: 1 }}>
            <LogoContainer onClick={() => setCurrentView('dashboard')}>
              <AcademixLogo />
              <Typography 
                variant="h6" 
                sx={{ fontWeight: 700, color: 'white' }}
              >
                Academix
              </Typography>
            </LogoContainer>
            
            <Typography 
              variant="subtitle1" 
              sx={{ ml: 2, flexGrow: 1, opacity: 0.95, fontWeight: 500 }}
            >
              Admin Portal
            </Typography>

            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
              <MuiTooltip title={isDark ? "Switch to Light Mode" : "Switch to Dark Mode"}>
                  <IconButton 
                      onClick={toggleTheme} 
                      color="inherit" 
                      sx={{ bgcolor: 'rgba(255,255,255,0.15)' }}
                  >
                      {isDark ? <Brightness7Icon /> : <Brightness4Icon />}
                  </IconButton>
              </MuiTooltip>
              <Paper 
                elevation={0}
                sx={{ 
                  px: 2, 
                  py: 1, 
                  bgcolor: 'rgba(255,255,255,0.15)',
                  borderRadius: 2
                }}
              >
                <Typography variant="body2" sx={{ opacity: 0.95, color: 'white' }}>
                  {new Date().toLocaleDateString('en-US', { 
                    weekday: 'short', 
                    month: 'short', 
                    day: 'numeric' 
                  })}
                </Typography>
              </Paper>
              <Avatar sx={{ bgcolor: 'rgba(255,255,255,0.2)', width: 44, height: 44 }}>
                <AdminPanelSettingsIcon />
              </Avatar>
            </Box>
          </Toolbar>
        </AppBarStyled>

        {/* Sidebar */}
        <DrawerStyled variant="permanent">
          <Box sx={{ overflow: 'auto', p: 2 }}>
            <List>
              {menuItems.map((item) => (
                <ListItem key={item.text} disablePadding sx={{ mb: 1 }}>
                  <ListItemButton
                    selected={currentView === item.view}
                    onClick={() => setCurrentView(item.view)}
                    sx={{
                      borderRadius: 2,
                      '&.Mui-selected': {
                        background: 'linear-gradient(135deg, #2563eb, #3b82f6)',
                        color: 'white',
                        '& .MuiListItemIcon-root': { color: 'white' },
                      },
                      '&:hover': {
                        background: currentView === item.view 
                          ? 'linear-gradient(135deg, #1e40af, #2563eb)' 
                          : isDark ? 'rgba(96, 165, 250, 0.1)' : 'rgba(37, 99, 235, 0.08)',
                      },
                    }}
                  >
                    <ListItemIcon>
                      <Badge 
                        badgeContent={item.badge} 
                        color={typeof item.badge === 'string' ? 'secondary' : 'primary'}
                      >
                        {item.icon}
                      </Badge>
                    </ListItemIcon>
                    <ListItemText 
                      primary={item.text} 
                      primaryTypographyProps={{ fontWeight: currentView === item.view ? 600 : 500 }} 
                    />
                  </ListItemButton>
                </ListItem>
              ))}
            </List>
          </Box>
        </DrawerStyled>

        {/* Main Content */}
        <MainContent>
          <Container maxWidth="xl" sx={{ mt: 10 }}>
            {renderContent()}
          </Container>
        </MainContent>

      {/* Notifications */}
      <Snackbar
        open={snackbar.open}
        autoHideDuration={6000}
        onClose={handleSnackbarClose}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
      >
        <Alert 
          onClose={handleSnackbarClose} 
          severity={snackbar.severity} 
          sx={{ width: '100%', borderRadius: 3 }}
          variant="filled"
        >
          {snackbar.message}
        </Alert>
      </Snackbar>
    </Root>
  );
};

// Export the main component wrapped in the new Theme Context Provider
const EnhancedAdminDashboard = () => (
    <ThemeContextProvider>
        <AdminDashboard />
    </ThemeContextProvider>
);

export default EnhancedAdminDashboard;