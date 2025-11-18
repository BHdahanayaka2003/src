import React, { useEffect, useState } from 'react';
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
// Make sure useNavigate is imported
import { useNavigate } from 'react-router-dom';

// Shared assets (ensure these paths are correct relative to your component)
import backgroundImage from './assets/background.jpg'; // Assuming the brain background
import logoImage from './assets/logo.png'; // Your Academix logo

// --- [ No changes to GlobalStyle, keyframes, or most styled-components below ] ---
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

const AdminLoginContainer = styled.div`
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
    background: linear-gradient(135deg, rgba(0, 0, 0, 0.75) 0%, rgba(0, 0, 0, 0.6) 100%);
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

const FormCard = styled(motion.form)`
  position: relative;
  z-index: 2;
  background-color: var(--card-background-gray);
  backdrop-filter: blur(10px);
  border-radius: 20px;
  padding: 0;
  width: 450px;
  max-width: 90%;
  box-shadow: 0 15px 50px var(--shadow-dark);
  display: flex;
  flex-direction: column;
  align-items: center;
  overflow: hidden;
`;

const Title = styled(motion.h2)`
  font-size: 1.8em;
  font-weight: 600;
  color: var(--text-light);
  margin: 0;
  background-color: var(--title-background-gray);
  padding: 15px 20px;
  border-top-left-radius: 20px;
  border-top-right-radius: 20px;
  text-align: center;
  width: 100%;
  box-sizing: border-box;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
`;

const ContentWrapper = styled.div`
  padding: 40px;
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
  width: 120px;
  height: 120px;
  border-radius: 50%;
  background: linear-gradient(135deg, var(--admin-blue) 0%, #0c4a6e 100%);
  display: flex;
  justify-content: center;
  align-items: center;
  margin-bottom: 30px;
  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.7);
`;

const LogoImage = styled(motion.img)`
  width: 70%;
  height: auto;
`;

const InputWrapper = styled.div`
  width: 100%;
  margin-bottom: 20px;
`;

const Input = styled.input`
  width: 100%;
  padding: 14px 20px;
  border-radius: 25px;
  border: 1px solid rgba(255, 255, 255, 0.3);
  background-color: rgba(255, 255, 255, 0.95);
  color: var(--text-dark);
  font-size: 1.05em;
  outline: none;
  transition: all 0.3s ease-in-out;
  box-sizing: border-box;

  &:focus {
    box-shadow: 0 0 12px var(--admin-glow), 0 0 5px rgba(255, 255, 255, 0.5) inset;
    border-color: var(--admin-glow);
  }

  &::placeholder {
    color: rgba(33, 33, 33, 0.7);
  }
`;

const LoginButton = styled(motion.button)`
  width: 100%;
  padding: 15px;
  background-color: var(--primary-color);
  color: var(--text-dark);
  border: none;
  border-radius: 25px;
  font-size: 1.3em;
  font-weight: 700;
  cursor: pointer;
  margin-top: 15px;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 12px;
  transition: all 0.3s ease;

  &:hover {
    filter: brightness(1.1);
    box-shadow: 0 10px 25px var(--shadow-light), 0 0 20px var(--primary-color);
  }

  svg {
    font-size: 1.6em;
  }
`;

const ErrorMessage = styled.p`
  color: #ef4444;
  font-size: 0.9em;
  margin-top: 5px;
  text-align: left;
  width: 100%;
  padding-left: 10px;
  box-sizing: border-box;
`;

const schema = z.object({
  username: z.string().min(1, { message: 'Username is required' }).max(50, { message: 'Username too long' }),
  password: z.string().min(6, { message: 'Password must be at least 6 characters' }).max(100, { message: 'Password too long' }),
});

const cardVariants = {
  hidden: { opacity: 0, y: -50, scale: 0.8 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 1.0,
      ease: [0.4, 0.0, 0.2, 1],
      staggerChildren: 0.2,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
};

const logoVariants = {
  hidden: { opacity: 0, scale: 0.5, rotate: -90 },
  visible: { opacity: 1, scale: 1, rotate: 0, transition: { duration: 0.8, delay: 0.3, type: 'spring', stiffness: 100 } },
  hover: { scale: 1.08, boxShadow: '0 0 25px rgba(255,255,255,0.4)', transition: { duration: 0.3 } },
};

const buttonVariants = {
  hover: { scale: 1.05, boxShadow: '0 10px 25px var(--shadow-light), 0 0 20px var(--primary-color)' },
  tap: { scale: 0.95 },
};

// --- [ START OF CHANGES ] ---

const AdminLoginPage = () => {
  // You already imported this, which is correct. Now we just need to use it.
  const navigate = useNavigate();
  const controls = useAnimation();
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.2 });
  const [loginError, setLoginError] = useState('');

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

  // UPDATED onSubmit function
  const onSubmit = (data) => {
    // This is where the magic happens.
    // We check the credentials as before.
    if (data.username === 'admin' && data.password === 'password') {
      console.log('Admin Login Successful!');
      setLoginError(''); // Clear any previous errors

      // *** THE ONLY LINE YOU NEED TO ADD ***
      // On success, navigate to the admin dashboard page.
      navigate('/admin-dashboard');

    } else {
      // If credentials are wrong, show an error message.
      setLoginError('Invalid username or password.');
    }
  };

  // --- [ END OF CHANGES ] ---

  return (
    <>
      <GlobalStyle />
      <AdminLoginContainer>
        <ParticleWrapper>
          {/* Note: The particles options prop was missing, added it back for functionality */}
          <Particles id="tsparticles" init={particlesInit} options={{
            background: {
              color: {
                value: 'transparent',
              },
            },
            fpsLimit: 60,
            interactivity: {
              events: {
                onHover: {
                  enable: true,
                  mode: 'repulse',
                },
                resize: true,
              },
              modes: {
                repulse: {
                  distance: 100,
                  duration: 0.4,
                },
              },
            },
            particles: {
              color: {
                value: '#ffffff',
              },
              links: {
                color: '#ffffff',
                distance: 150,
                enable: true,
                opacity: 0.2,
                width: 1,
              },
              collisions: {
                enable: true,
              },
              move: {
                direction: 'none',
                enable: true,
                outModes: {
                  default: 'bounce',
                },
                random: false,
                speed: 1,
                straight: false,
              },
              number: {
                density: {
                  enable: true,
                  area: 800,
                },
                value: 80,
              },
              opacity: {
                value: 0.2,
              },
              shape: {
                type: 'circle',
              },
              size: {
                value: { min: 1, max: 5 },
              },
            },
            detectRetina: true,
          }} />
        </ParticleWrapper>
        <FormCard
          ref={ref}
          variants={cardVariants}
          initial="hidden"
          animate={controls}
          onSubmit={handleSubmit(onSubmit)} // Make sure this is calling our updated function
        >
          <Title variants={itemVariants}>
            <Typewriter
              words={['Admin Login', 'Secure Access']}
              loop={0}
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
            
            {loginError && <ErrorMessage style={{ textAlign: 'center', width: '100%', marginTop: '10px' }}>{loginError}</ErrorMessage>}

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
      </AdminLoginContainer>
    </>
  );
};

export default AdminLoginPage;