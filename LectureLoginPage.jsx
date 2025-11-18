import React, { useEffect } from 'react';
import styled, { keyframes, createGlobalStyle } from 'styled-components';
import { motion, useAnimation } from 'framer-motion';
import { Typewriter } from 'react-simple-typewriter';
import Particles from 'react-tsparticles';
import { loadFull } from 'tsparticles';
import { useInView } from 'react-intersection-observer';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { FaUserLock } from 'react-icons/fa';

// Shared assets (ensure these paths are correct relative to your component)
import backgroundImage from './assets/background.jpg'; // Assuming the brain background
import logoImage from './assets/logo.png'; // Your Academix logo

// Global Styles (consistent)
const GlobalStyle = createGlobalStyle`
  :root {
    // Original colors, adjust as needed for better contrast or theme
    --primary-color: #ffd700;       // Bright Yellow for Login button
    --secondary-color: #ffeb3b;     // Lighter Yellow
    --accent-color: #fbc02d;        // Darker Yellow
    --text-light: #e0e0e0;          // Light text for general use
    --text-dark: #212121;           // Dark text for inputs
    --background-dark: rgba(0, 0, 0, 0.6); // Dark overlay
    --border-light: rgba(255, 255, 255, 0.15); // Light border
    --shadow-dark: rgba(0, 0, 0, 0.8);      // Dark shadows
    --shadow-light: rgba(255, 235, 59, 0.5); // Yellowish light shadows for buttons
    --admin-blue: #1e3a8a;          // Deep blue, could be used for text or accents
    --admin-glow: #3b82f6;          // Vibrant blue for glowing effects (matches brain)
    --card-background-gray: rgba(128, 128, 128, 0.7); // More opaque gray for card as in Figma
    --title-background-gray: rgba(128, 128, 128, 0.8); // Slightly darker for the title bar
  }

  body {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
    font-family: 'Poppins', sans-serif;
    overflow: hidden; // Keep overflow hidden to prevent scrollbars from particles
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
    background-color: #0a0a0a; // Very dark background
  }

  html {
    scroll-behavior: smooth;
  }
`;

// Particle Options (themed blue, neural network-like connections for eye-catching admin 'brain' simulation)
const particleOptions = {
  particles: {
    number: { value: 100, density: { enable: true, value_area: 800 } },
    color: { value: ['#3b82f6', '#1d4ed8', '#93c5fd'] }, // Blue tones matching brain in image, added a lighter blue
    shape: {
      type: 'polygon', // Changed to polygon to resemble network nodes
      polygon: {
        nb_sides: 6, // Hexagonal shapes often used in tech visuals
      },
    },
    opacity: {
      value: 0.6, // Slightly higher opacity for more visibility
      random: true,
      anim: { enable: true, speed: 1, opacity_min: 0.1, sync: false }, // Subtle blinking
    },
    size: {
      value: 4, // Slightly larger particles
      random: true,
      anim: { enable: true, speed: 4, size_min: 0.1, sync: false }, // Subtle size variation
    },
    line_linked: {
      enable: true,
      distance: 180, // Longer lines to show more connections
      color: '#3b82f6',
      opacity: 0.5,
      width: 1.5, // Slightly thicker lines
    },
    move: {
      enable: true,
      speed: 3, // Slightly faster movement
      direction: 'none',
      random: true,
      straight: false,
      out_mode: 'out',
      bounce: false,
    },
  },
  interactivity: {
    detect_on: 'canvas',
    events: {
      onhover: { enable: true, mode: 'grab' }, // 'grab' mode for interactive connections
      onclick: { enable: true, mode: 'push' },
      resize: true,
    },
    modes: {
      grab: { distance: 160, line_linked: { opacity: 1 } },
      push: { particles_nb: 4 },
    },
  },
  retina_detect: true,
};

// Keyframes for animations (enhanced glow for admin security feel)
const glow = keyframes`
  0% { box-shadow: 0 0 10px var(--admin-glow), 0 0 20px var(--admin-glow) inset; }
  50% { box-shadow: 0 0 25px var(--admin-glow), 0 0 35px var(--admin-glow) inset; }
  100% { box-shadow: 0 0 10px var(--admin-glow), 0 0 20px var(--admin-glow) inset; }
`;

const buttonPulsate = keyframes`
  0% { transform: scale(1); box-shadow: 0 5px 15px var(--shadow-light); }
  50% { transform: scale(1.03); box-shadow: 0 8px 20px var(--shadow-light), 0 0 15px var(--primary-color); }
  100% { transform: scale(1); box-shadow: 0 5px 15px var(--shadow-light); }
`;

// Styled Components (matched to image: gray card, yellow button, blue theme)
const LectureLoginContainer = styled.div`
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
    background: linear-gradient(135deg, rgba(0, 0, 0, 0.75) 0%, rgba(0, 0, 0, 0.6) 100%); // Slightly darker overlay
    z-index: 1;
  }
`;

const ParticleWrapper = styled.div`
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  z-index: 0; // Behind content, simulates brain glow with particles
`;

const FormCard = styled(motion.form)`
  position: relative;
  z-index: 2;
  background-color: var(--card-background-gray); // More opaque gray from Figma image
  backdrop-filter: blur(10px);
  border-radius: 20px;
  padding: 0; // Padding handled by internal elements to match Figma
  width: 450px; // Wider card to accommodate elements and match image proportions
  max-width: 90%; // Ensure responsiveness
  box-shadow: 0 15px 50px var(--shadow-dark); // Stronger shadow
  display: flex;
  flex-direction: column;
  align-items: center;
  overflow: hidden; // Important for border-radius on child elements
  animation: ${glow} 3s infinite ease-in-out; // Eye-catching glow

  @media (max-width: 768px) {
    width: 80%;
  }

  @media (max-width: 576px) {
    width: 95%;
    max-width: unset; // Remove max-width for small screens
  }
`;

const Title = styled(motion.h2)`
  font-size: 1.8em;
  font-weight: 600;
  color: var(--text-light);
  margin: 0; // Remove default margin
  background-color: var(--title-background-gray); // Gray title bar as in Figma
  padding: 15px 20px; // More padding for a bolder title bar
  border-top-left-radius: 20px; // Match card border radius
  border-top-right-radius: 20px;
  text-align: center;
  width: 100%;
  box-sizing: border-box; // Include padding in width
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px; // Space for potential icon next to text
`;

const ContentWrapper = styled.div`
  padding: 40px; // Apply internal padding here to match Figma's inner content
  width: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  box-sizing: border-box;

  @media (max-width: 576px) {
    padding: 30px;
  }
`;

const LogoContainer = styled(motion.div)`
  width: 120px; // Slightly larger logo
  height: 120px;
  border-radius: 50%;
  background: linear-gradient(135deg, var(--admin-blue) 0%, #0c4a6e 100%);
  display: flex;
  justify-content: center;
  align-items: center;
  margin-bottom: 30px; // More space below logo
  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.7); // Stronger shadow for depth
`;

const LogoImage = styled(motion.img)`
  width: 70%; // Adjust logo size within its container
  height: auto;
`;

const InputWrapper = styled.div`
  width: 100%;
  margin-bottom: 20px; // More space between input fields
`;

const Input = styled.input`
  width: 100%;
  padding: 14px 20px; // More padding and horizontal space
  border-radius: 25px; // More rounded inputs
  border: 1px solid rgba(255, 255, 255, 0.3); // Softer border
  background-color: rgba(255, 255, 255, 0.95); // Almost white for inputs
  color: var(--text-dark);
  font-size: 1.05em; // Slightly larger text
  outline: none;
  transition: all 0.3s ease-in-out;
  box-sizing: border-box; // Include padding in width

  &:focus {
    box-shadow: 0 0 12px var(--admin-glow), 0 0 5px rgba(255, 255, 255, 0.5) inset; // Enhanced focus glow
    border-color: var(--admin-glow);
  }

  &::placeholder {
    color: rgba(33, 33, 33, 0.7); // Softer placeholder color
  }
`;

const LoginButton = styled(motion.button)`
  width: 100%;
  padding: 15px; // More padding for a bigger button
  background-color: var(--primary-color); // Yellow matching image
  color: var(--text-dark);
  border: none;
  border-radius: 25px; // More rounded button
  font-size: 1.3em; // Larger font size for impact
  font-weight: 700; // Bolder text
  cursor: pointer;
  margin-top: 15px; // Space above button
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 12px; // More space for icon
  animation: ${buttonPulsate} 3s infinite ease-in-out; // Slower pulsate for elegance
  transition: all 0.3s ease; // Smooth transitions

  &:hover {
    filter: brightness(1.1); // Slightly brighter on hover
    box-shadow: 0 10px 25px var(--shadow-light), 0 0 20px var(--primary-color); // Enhanced hover shadow
  }

  svg {
    font-size: 1.6em; // Larger icon
  }
`;

const ErrorMessage = styled.p`
  color: #ef4444;
  font-size: 0.9em;
  margin-top: 5px;
  text-align: left; // Align error message to the left
  width: 100%;
  padding-left: 10px; // Indent slightly
  box-sizing: border-box;
`;

// Form Schema (advanced validation)
const schema = z.object({
  username: z.string().min(1, { message: 'Username is required' }).max(50, { message: 'Username too long' }),
  password: z.string().min(6, { message: 'Password must be at least 6 characters' }).max(100, { message: 'Password too long' }),
});

// Animation Variants
const cardVariants = {
  hidden: { opacity: 0, y: -50, scale: 0.8 }, // Come from top, slightly smaller
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 1.0, // Slower, more impactful animation
      ease: [0.4, 0.0, 0.2, 1], // Custom cubic-bezier for a smooth, natural feel
      staggerChildren: 0.2, // Stagger children animations
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
};

const logoVariants = {
  hidden: { opacity: 0, scale: 0.5, rotate: -90 },
  visible: { opacity: 1, scale: 1, rotate: 0, transition: { duration: 0.8, delay: 0.3, type: 'spring', stiffness: 100 } }, // Spring for bouncy feel
  hover: { scale: 1.08, boxShadow: '0 0 25px rgba(255,255,255,0.4)', transition: { duration: 0.3 } },
};

const buttonVariants = {
  hover: { scale: 1.05, boxShadow: '0 10px 25px var(--shadow-light), 0 0 20px var(--primary-color)' },
  tap: { scale: 0.95 },
};

const LectureLoginPage = () => { // Need to Change name to LectureLoginPage if used for lecture login
  const controls = useAnimation();
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.2 }); // Increased threshold

  const { register, handleSubmit, formState: { errors } } = useForm({
    resolver: zodResolver(schema),
  });

  useEffect(() => {
    if (inView) {
      controls.start('visible');
    }
  }, [controls, inView]);

  const particlesInit = async (main) => {
    await loadFull(main);
  };

  const onSubmit = (data) => {
    console.log('Lecture Login:', data);
    alert('Lecture Login Successful! Welcome to the Control Panel.');
    // In a real application, you would send this data to your backend for authentication
    // and handle success/failure appropriately (e.g., redirect, show error message).
  };

  return (
    <>
      <GlobalStyle />
      <LectureLoginContainer> 
        <ParticleWrapper>
          <Particles id="tsparticles" init={particlesInit} options={particleOptions} />
        </ParticleWrapper>
        <FormCard
          ref={ref}
          variants={cardVariants}
          initial="hidden"
          animate={controls}
          onSubmit={handleSubmit(onSubmit)}
        >
          {/* Title Bar at the very top of the card */}
          <Title variants={itemVariants}>
            <Typewriter
              words={['Lecturer Login', 'Secure Access']}
              loop={0} // Loop only once for the initial display
              cursor
              cursorStyle="_"
              typeSpeed={70}
              deleteSpeed={50}
              delaySpeed={2000}
            />
          </Title>

          <ContentWrapper>
            <LogoContainer variants={logoVariants} whileHover="hover">
              <LogoImage src={logoImage} alt="Academix Logo" />
            </LogoContainer>
            <InputWrapper>
              <Input
                type="text"
                placeholder="Username"
                {...register('username')}
              />
              {errors.username && <ErrorMessage>{errors.username.message}</ErrorMessage>}
            </InputWrapper>
            <InputWrapper>
              <Input
                type="password"
                placeholder="Password"
                {...register('password')}
              />
              {errors.password && <ErrorMessage>{errors.password.message}</ErrorMessage>}
            </InputWrapper>
            <LoginButton
              type="submit"
              variants={buttonVariants}
              whileHover="hover"
              whileTap="tap"
            >
              <FaUserLock /> Login
            </LoginButton>
          </ContentWrapper>
        </FormCard>
      </LectureLoginContainer>
    </>
  );
};

export default LectureLoginPage;