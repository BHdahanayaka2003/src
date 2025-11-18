import React, { useEffect } from 'react';
import styled, { keyframes, createGlobalStyle } from 'styled-components';
import { motion, useAnimation } from 'framer-motion';
import { Typewriter } from 'react-simple-typewriter';
import Particles from 'react-tsparticles';
import { loadFull } from 'tsparticles';
import { useInView } from 'react-intersection-observer';
import { FaUserShield, FaChalkboardTeacher, FaUserGraduate } from 'react-icons/fa';
import { useNavigate } from 'react-router-dom'; // Import useNavigate

// Shared assets from previous page
import backgroundImage from './assets/background.jpg';
import logoImage from './assets/logo.png';

// Global Styles (matched to previous)
const GlobalStyle = createGlobalStyle`
  :root {
    --primary-color: #ffd700;
    --secondary-color: #ffeb3b;
    --accent-color: #fbc02d;
    --text-light: #e0e0e0;
    --text-dark: #212121;
    --background-dark: rgba(0, 0, 0, 0.6);
    --border-light: rgba(255, 255, 255, 0.15);
    --shadow-dark: rgba(0, 0, 0, 0.8);
    --shadow-light: rgba(255, 235, 59, 0.5);
  }

  body {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
    font-family: 'Poppins', sans-serif;
    overflow: hidden;
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
    background-color: #0a0a0a;
  }

  html {
    scroll-behavior: smooth;
  }
`;

// Particle Options (enhanced for happiness: more interactive, star shapes for 'knowledge' theme)
const particleOptions = {
  particles: {
    number: { value: 80, density: { enable: true, value_area: 800 } },
    color: { value: ['#ffd700', '#ffeb3b', '#fbc02d'] }, // Multi-color for vibrancy
    shape: { type: ['circle', 'star'] },
    opacity: { value: 0.6, random: true },
    size: { value: 4, random: true },
    line_linked: { enable: true, distance: 120, color: '#ffeb3b', opacity: 0.3, width: 1 },
    move: { enable: true, speed: 3, direction: 'none', random: true, straight: false, out_mode: 'bounce', bounce: true },
  },
  interactivity: {
    detect_on: 'canvas',
    events: { onhover: { enable: true, mode: 'grab' }, onclick: { enable: true, mode: 'push' }, resize: true },
    modes: { grab: { distance: 140, line_linked: { opacity: 0.7 } }, push: { particles_nb: 6 } },
  },
  retina_detect: true,
};

// Keyframes for advanced animations
const buttonPulsate = keyframes`
  0% { transform: scale(1); box-shadow: 0 10px 25px var(--shadow-light); }
  50% { transform: scale(1.05); box-shadow: 0 15px 35px var(--shadow-light); }
  100% { transform: scale(1); box-shadow: 0 10px 25px var(--shadow-light); }
`;

const glow = keyframes`
  0% { text-shadow: 0 0 5px var(--secondary-color); }
  50% { text-shadow: 0 0 15px var(--secondary-color); }
  100% { text-shadow: 0 0 5px var(--secondary-color); }
`;

// Styled Components (matched style, advanced with parallax-like effects via motion)
const LoginHubContainer = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 100vh;
  width: 100vw;
  background-image: url(${backgroundImage});
  background-size: cover;
  background-position: center;
  color: #ffffff;
  overflow: hidden;
  position: relative;

  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: linear-gradient(135deg, rgba(0, 0, 0, 0.7) 0%, rgba(0, 0, 0, 0.5) 100%);
    z-index: 1;
  }
`;

const ParticleWrapper = styled.div`
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  z-index: 0;
`;

const ContentWrapper = styled(motion.div)`
  position: relative;
  z-index: 2;
  display: flex;
  flex-direction: row;
  background-color: var(--background-dark);
  backdrop-filter: blur(15px) saturate(200%);
  -webkit-backdrop-filter: blur(15px) saturate(200%);
  border-radius: 25px;
  border: 1px solid var(--border-light);
  padding: 60px;
  max-width: 1400px;
  width: 90%;
  box-shadow: 0 25px 60px var(--shadow-dark);
  gap: 70px;

  @media (max-width: 1200px) {
    max-width: 95%;
    padding: 50px;
    gap: 50px;
  }

  @media (max-width: 992px) {
    flex-direction: column;
    padding: 40px;
    width: 95%;
    gap: 40px;
    text-align: center;
  }

  @media (max-width: 576px) {
    padding: 30px 20px;
    border-radius: 20px;
    gap: 30px;
  }
`;

const LeftPanel = styled(motion.div)`
  flex: 1;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  padding-right: 50px;

  @media (max-width: 992px) {
    padding-right: 0;
    margin-bottom: 30px;
  }
`;

const LogoContainer = styled(motion.div)`
  width: 300px;
  height: 300px;
  border-radius: 50%;
  background: linear-gradient(135deg, #1e3a8a 0%, #0c4a6e 100%);
  display: flex;
  justify-content: center;
  align-items: center;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.6), inset 0 0 20px rgba(255, 255, 255, 0.15);
  overflow: hidden;
  position: relative;

  &::before {
    content: '';
    position: absolute;
    top: 5%;
    left: 5%;
    width: 90%;
    height: 90%;
    border-radius: 50%;
    border: 2px solid rgba(255, 255, 255, 0.2);
  }

  @media (max-width: 576px) {
    width: 220px;
    height: 220px;
  }
`;

const LogoImage = styled(motion.img)`
  width: 80%;
  height: auto;
  filter: drop-shadow(0 8px 15px rgba(0, 0, 0, 0.4));
  user-select: none;
  pointer-events: none;
`;

const RightPanel = styled(motion.div)`
  flex: 2;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: flex-start;

  @media (max-width: 992px) {
    align-items: center;
  }
`;

const WelcomeMessage = styled(motion.h1)`
  font-size: 2.8em;
  font-weight: 700;
  color: #ffffff;
  margin-bottom: 40px;
  animation: ${glow} 2s infinite ease-in-out;
  text-align: left;

  @media (max-width: 992px) {
    font-size: 2.2em;
    text-align: center;
  }

  @media (max-width: 576px) {
    font-size: 1.8em;
  }
`;

const RoleButton = styled(motion.button)`
  display: flex;
  align-items: center;
  width: 300px;
  height: 70px;
  background: linear-gradient(45deg, #1e3a8a, #0c4a6e);
  color: #ffffff;
  border: none;
  border-radius: 40px;
  font-size: 1.8em;
  font-weight: 700;
  cursor: pointer;
  margin-bottom: 20px;
  padding: 0 30px;
  box-shadow: 0 10px 25px rgba(0, 0, 0, 0.4);
  animation: ${buttonPulsate} 2s infinite ease-in-out;
  text-transform: uppercase;
  gap: 15px;

  svg {
    font-size: 1.5em;
    color: var(--secondary-color);
  }

  &:last-child {
    margin-bottom: 0;
  }

  @media (max-width: 992px) {
    width: 250px;
    height: 65px;
    font-size: 1.6em;
  }

  @media (max-width: 576px) {
    width: 220px;
    height: 60px;
    font-size: 1.4em;
  }
`;

// Animation Variants (advanced with stagger for buttons)
const containerVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 1, staggerChildren: 0.2 } },
};

const childVariants = {
  hidden: { opacity: 0, x: 50 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.8 } },
};

const logoVariants = {
  hidden: { opacity: 0, rotateY: 90, scale: 0.8 },
  visible: { opacity: 1, rotateY: 0, scale: 1, transition: { duration: 1, delay: 0.5 } },
  hover: { scale: 1.07, rotate: 5, transition: { duration: 0.4 } },
};

const buttonVariants = {
  hover: { scale: 1.05, background: 'linear-gradient(45deg, #2563eb, #1d4ed8)', boxShadow: '0 15px 35px rgba(37, 99, 235, 0.5)', transition: { duration: 0.3 } },
  tap: { scale: 0.95 },
};

const LoginHub = () => {
  const controls = useAnimation();
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });
  const navigate = useNavigate(); // Initialize useNavigate

  useEffect(() => {
    if (inView) {
      controls.start('visible');
    }
  }, [controls, inView]);

  const particlesInit = async (main) => {
    await loadFull(main);
  };

  const handleRoleSelect = (role) => {
    console.log(`Selected role: ${role}`);
    if (role === 'Admin') {
      navigate('/admin-login'); // Navigate to the admin login page
    } 
    else if (role === 'Lecturer') {
      navigate('/lecture-login'); // Navigate to the lecturer login page
    }
    else {
     navigate('/student-login') // For other roles, keep alert for now
      // In a real app, you'd navigate to other role-specific login/dashboards
      // e.g., navigate(`/${role.toLowerCase()}-login`);
    }
  };

  return (
    <>
      <GlobalStyle />
      <LoginHubContainer>
        <ParticleWrapper>
          <Particles id="tsparticles" init={particlesInit} options={particleOptions} />
        </ParticleWrapper>
        <ContentWrapper
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={controls}
        >
          <LeftPanel variants={childVariants}>
            <LogoContainer
              variants={logoVariants}
              whileHover="hover"
            >
              <LogoImage src={logoImage} alt="Academix Logo" />
            </LogoContainer>
          </LeftPanel>
          <RightPanel variants={childVariants}>
            <WelcomeMessage variants={childVariants}>
              <Typewriter
                words={['Welcome to Academix!', 'Choose Your Role', 'Start Your Journey Today!']}
                loop={1}
                cursor
                cursorStyle="_"
                typeSpeed={70}
                deleteSpeed={50}
                delaySpeed={2000}
              />
            </WelcomeMessage>
            <RoleButton
              onClick={() => handleRoleSelect('Admin')}
              variants={buttonVariants}
              whileHover="hover"
              whileTap="tap"
            >
              <FaUserShield /> Admin
            </RoleButton>
            <RoleButton
              onClick={() => handleRoleSelect('Lecturer')}
              variants={buttonVariants}
              whileHover="hover"
              whileTap="tap"
            >
              <FaChalkboardTeacher /> Lecturer
            </RoleButton>
            <RoleButton
              onClick={() => handleRoleSelect('Student')}
              variants={buttonVariants}
              whileHover="hover"
              whileTap="tap"
            >
              <FaUserGraduate /> Student
            </RoleButton>
          </RightPanel>
        </ContentWrapper>
      </LoginHubContainer>
    </>
  );
};

export default LoginHub;