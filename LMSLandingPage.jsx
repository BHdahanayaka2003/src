import React, { useEffect } from 'react';
import styled, { createGlobalStyle } from 'styled-components';
import { motion, AnimatePresence, useAnimation } from 'framer-motion';
import { MdKeyboardArrowRight } from 'react-icons/md';
import { Typewriter } from 'react-simple-typewriter';
import Particles from 'react-tsparticles';
import { loadFull } from 'tsparticles';
import { useInView } from 'react-intersection-observer';
import { useNavigate } from 'react-router-dom'; // Import useNavigate hook

// Ensure these paths are correct relative to this file
import backgroundImage from './assets/background.jpg';
import logoImage from './assets/logo.png';

// --- Global Styles ---
const GlobalStyle = createGlobalStyle`
  :root {
    --primary-color: #ffd700; /* Gold-like yellow */
    --secondary-color: #ffeb3b; /* Brighter yellow */
    --accent-color: #fbc02d; /* Darker yellow accent */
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
    overflow: hidden; /* Prevent any scrolling */
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
    background-color: #0a0a0a; /* Fallback background color */
  }

  /* Optional: Smooth scrolling for any internal links if you add them later */
  html {
    scroll-behavior: smooth;
  }
`;

// --- Particle Options for Creative Background Enhancement ---
const particleOptions = {
  particles: {
    number: { value: 50, density: { enable: true, value_area: 800 } },
    color: { value: '#ffd700' }, // Tie to theme
    shape: { type: 'circle' },
    opacity: { value: 0.5, random: true },
    size: { value: 3, random: true },
    line_linked: { enable: true, distance: 150, color: '#ffeb3b', opacity: 0.4, width: 1 },
    move: { enable: true, speed: 2, direction: 'none', random: true, straight: false, out_mode: 'out', bounce: false },
  },
  interactivity: {
    detect_on: 'canvas',
    events: { onhover: { enable: true, mode: 'repulse' }, onclick: { enable: true, mode: 'push' }, resize: true },
    modes: { repulse: { distance: 100, duration: 0.4 }, push: { particles_nb: 4 } },
  },
  retina_detect: true,
};

// --- Styled Components (Enhanced with CSS Variables and Transitions) ---

const LandingPageContainer = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 100vh;
  width: 100vw;
  background-image: url(${backgroundImage});
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;
  color: #ffffff;
  overflow: hidden; /* Crucial for no scrolling */
  position: relative; /* For pseudo-elements and particles */

  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: linear-gradient(135deg, rgba(0, 0, 0, 0.7) 0%, rgba(0, 0, 0, 0.5) 100%);
    /* Dark overlay for better text contrast and frosted glass effect */
    z-index: 1;
  }
`;

const ParticleWrapper = styled.div`
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  z-index: 0; /* Behind content but above background */
`;

const ContentWrapper = styled(motion.div)`
  position: relative; /* To bring content above the overlay */
  z-index: 2;
  display: flex;
  flex-direction: row;
  background-color: var(--background-dark); /* Using CSS variable */
  backdrop-filter: blur(15px) saturate(200%); /* Enhanced blur and saturation */
  -webkit-backdrop-filter: blur(15px) saturate(200%);
  border-radius: 25px; /* More rounded */
  border: 1px solid var(--border-light);
  padding: 60px; /* Increased padding */
  max-width: 1400px; /* Wider */
  width: 90%;
  box-shadow: 0 25px 60px var(--shadow-dark); /* Stronger, deeper shadow */
  gap: 70px; /* More spacing */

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
    text-align: center; /* Center text for column layout */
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
  padding-right: 50px; /* Spacing */

  @media (max-width: 992px) {
    padding-right: 0;
    margin-bottom: 30px;
  }
`;

const LogoContainer = styled(motion.div)`
  width: 300px; /* Larger logo container */
  height: 300px;
  border-radius: 50%;
  background: linear-gradient(135deg, #1e3a8a 0%, #0c4a6e 100%); /* Deep blue gradient */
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
    border: 2px solid rgba(255, 255, 255, 0.2); /* Inner subtle border */
    box-sizing: border-box;
  }

  @media (max-width: 576px) {
    width: 220px;
    height: 220px;
  }
`;

const LogoImage = styled(motion.img)`
  width: 80%; /* Slightly larger logo within container */
  height: auto;
  filter: drop-shadow(0 8px 15px rgba(0, 0, 0, 0.4)); /* Enhanced drop shadow */
  user-select: none; /* Prevent selection */
  pointer-events: none; /* Prevent unwanted events */
`;

const RightPanel = styled(motion.div)`
  flex: 2;
  display: flex;
  flex-direction: column;
  justify-content: center;

  @media (max-width: 992px) {
    align-items: center; /* Center items for column layout */
  }
`;

const TaglineList = styled.ul`
  list-style: none;
  padding: 0;
  margin-bottom: 60px; /* More space */

  li {
    font-size: 1.8em; /* Larger, more impactful */
    font-weight: 300; /* Lighter weight for modern look */
    margin-bottom: 25px;
    display: flex;
    align-items: flex-start;
    line-height: 1.5; /* Increased line height for readability */
    color: var(--text-light); /* Using CSS variable */
    position: relative;
    padding-left: 1.8em; /* Space for custom bullet */

    &::before {
      content: '⚡'; /* Modern lightning bolt or a custom icon */
      font-family: 'Segoe UI Symbol', 'Apple Color Emoji', 'Segoe UI Emoji', 'Noto Color Emoji', sans-serif; /* Ensure emoji rendering */
      color: var(--primary-color); /* Gold-like yellow for bullet points */
      display: inline-block;
      position: absolute;
      left: 0;
      top: 0.1em; /* Adjust vertical alignment */
      font-size: 0.8em; /* Smaller relative to text */
      line-height: 1;
    }

    &:first-child {
      font-size: 2.8em; /* Significantly larger main tagline */
      font-weight: 700; /* Boldest for emphasis */
      color: #ffffff; /* Pure white for main tagline */
      margin-bottom: 35px;
      padding-left: 1.5em; /* Adjust for larger text */
      
      &::before {
        content: '🌟'; /* Star emoji for main tagline */
        font-size: 0.7em; /* Relative to its own text size */
        color: var(--secondary-color); /* Brighter yellow for main bullet */
        top: 0.15em;
      }
    }
  }

  @media (max-width: 1200px) {
    li {
      font-size: 1.6em;
      &:first-child {
        font-size: 2.4em;
      }
    }
  }

  @media (max-width: 992px) {
    margin-bottom: 50px;
    li {
      font-size: 1.4em;
      padding-left: 1.5em;
      &::before {
        left: unset; /* Reset absolute positioning for centering */
        position: relative; /* Make it relative for centering */
        display: block; /* Take full width */
        margin: 0 auto 5px auto; /* Center bullet above text */
        top: 0;
      }
      &:first-child {
        font-size: 2em;
        margin-bottom: 30px;
        padding-left: 1.2em;
        &::before {
          margin: 0 auto 8px auto;
        }
      }
    }
  }
  @media (max-width: 576px) {
    margin-bottom: 40px;
    li {
      font-size: 1.2em;
      margin-bottom: 15px;
      padding-left: 1.2em;
      &:first-child {
        font-size: 1.7em;
        margin-bottom: 25px;
      }
    }
  }
`;

const TypewriterWrapper = styled.li`
  font-size: 1.8em; /* Match li size */
  font-weight: 300;
  color: var(--text-light);
  position: relative;
  padding-left: 1.8em;
  margin-bottom: 25px;

  &::before {
    content: '⚡';
    font-family: 'Segoe UI Symbol', 'Apple Color Emoji', 'Segoe UI Emoji', 'Noto Color Emoji', sans-serif;
    color: var(--primary-color);
    display: inline-block;
    position: absolute;
    left: 0;
    top: 0.1em;
    font-size: 0.8em;
    line-height: 1;
  }

  @media (max-width: 992px) {
    padding-left: 1.5em;
    &::before {
      position: relative;
      display: block;
      margin: 0 auto 5px auto;
    }
  }
`;

const LoginButton = styled(motion.button)`
  display: inline-flex; /* Use inline-flex to center better with auto margins */
  justify-content: center;
  align-items: center;
  width: 240px; /* Wider button */
  height: 70px; /* Taller button */
  background: linear-gradient(45deg, var(--secondary-color), var(--accent-color));
  color: var(--text-dark);
  border: none;
  border-radius: 40px; /* Even more rounded, pill shape */
  font-size: 1.8em; /* Larger font */
  font-weight: 700;
  cursor: pointer;
  box-shadow: 0 10px 25px var(--shadow-light); /* Brighter, more prominent shadow */
  letter-spacing: 0.08em; /* More spaced out letters */
  text-transform: uppercase;
  
  svg {
    margin-left: 18px; /* More space for arrow */
    font-size: 2.2em; /* Larger arrow */
  }

  @media (max-width: 992px) {
    width: 220px;
    height: 65px;
    font-size: 1.6em;
    margin: 0 auto; /* Center button when in column layout */
  }
  @media (max-width: 576px) {
    width: 200px;
    height: 60px;
    font-size: 1.4em;
    letter-spacing: 0.05em;
  }
`;

// --- Animation Variants (Using Framer Motion for Advanced Control) ---
const containerVariants = {
  hidden: { opacity: 0, scale: 0.98, y: 30 },
  visible: { opacity: 1, scale: 1, y: 0, transition: { duration: 1, ease: [0.2, 0.8, 0.2, 1] } },
};

const leftPanelVariants = {
  hidden: { opacity: 0, x: -50 },
  visible: { opacity: 1, x: 0, transition: { duration: 1, ease: 'easeOut', delay: 0.3 } },
};

const logoVariants = {
  hidden: { opacity: 0, rotateY: 90, scale: 0.8 },
  visible: { opacity: 1, rotateY: 0, scale: 1, transition: { duration: 1, ease: [0.2, 0.8, 0.2, 1], delay: 0.5 } },
  hover: { scale: 1.07, rotate: 7, boxShadow: '0 15px 40px rgba(0, 0, 0, 0.8)', transition: { duration: 0.4, ease: [0.2, 0.8, 0.2, 1] } },
};

const logoImageVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1 },
};

const rightPanelVariants = {
  hidden: { opacity: 0, x: 50 },
  visible: { opacity: 1, x: 0, transition: { duration: 1, ease: 'easeOut', delay: 0.4 } },
};

const buttonVariants = {
  hidden: { scale: 1 },
  visible: { scale: 1 },
  hover: { scale: 1.03, y: -8, boxShadow: '0 18px 40px rgba(255, 235, 59, 0.7)', background: 'linear-gradient(45deg, #ffe033, #f9a825)', transition: { duration: 0.4, ease: [0.2, 0.8, 0.2, 1] } },
  tap: { scale: 0.98, y: -2, boxShadow: '0 5px 15px rgba(255, 235, 59, 0.3)' },
};

const buttonArrowVariants = {
  hover: { x: 8, transition: { duration: 0.3, ease: 'easeInOut' } },
};

const LMSLandingPage = () => {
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

  const handleLoginClick = () => {
    navigate('/login'); // Navigate to the /login path
  };

  return (
    <>
      <GlobalStyle />
      <LandingPageContainer>
        <ParticleWrapper>
          <Particles id="tsparticles" init={particlesInit} options={particleOptions} />
        </ParticleWrapper>
        <ContentWrapper
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={controls}
        >
          <LeftPanel variants={leftPanelVariants} initial="hidden" animate={controls}>
            <LogoContainer
              variants={logoVariants}
              initial="hidden"
              animate={controls}
              whileHover="hover"
            >
              <LogoImage
                src={logoImage}
                alt="Academix Logo"
                variants={logoImageVariants}
                initial="hidden"
                animate={controls}
              />
            </LogoContainer>
          </LeftPanel>
          <RightPanel variants={rightPanelVariants} initial="hidden" animate={controls}>
            <TaglineList>
              <AnimatePresence>
                <motion.li
                  key="main-tagline"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.6 }}
                >
                  Elevate Your Learning Journey.
                </motion.li>
              </AnimatePresence>
              <TypewriterWrapper>
                <Typewriter
                  words={['Unlock Knowledge, Master Skills.', 'Your Path to Academic Excellence Starts Here.', 'Innovate, Learn, Succeed.']}
                  loop={0} // Infinite loop
                  cursor
                  cursorStyle="_"
                  typeSpeed={70}
                  deleteSpeed={50}
                  delaySpeed={2000}
                />
              </TypewriterWrapper>
            </TaglineList>
            <LoginButton
              onClick={handleLoginClick} // Call the new handler
              variants={buttonVariants}
              initial="hidden"
              animate="visible"
              whileHover="hover"
              whileTap="tap"
            >
              Login
              <motion.span variants={buttonArrowVariants}>
                <MdKeyboardArrowRight />
              </motion.span>
            </LoginButton>
          </RightPanel>
        </ContentWrapper>
      </LandingPageContainer>
    </>
  );
};

export default LMSLandingPage;