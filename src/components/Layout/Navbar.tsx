/**
 * Navbar.tsx
 * Barra de navegación superior
 * 
 * Características:
 * - Logo y título de la aplicación
 * - Enlaces de navegación
 * - Botón de reinicio
 * - (Futuro) Botón de autenticación
 */

import React from 'react';
import {
  AppBar,
  Toolbar,
  Typography,
  Box,
  Button,
  IconButton,
  Tooltip,
  Container
} from '@mui/material';
import { useTheme } from '@mui/material/styles';
import { 
  Functions, 
  Home, 
  Description, 
  Info,
  Refresh
} from '@mui/icons-material';

interface NavbarProps {
  onReset?: () => void;
}

const Navbar: React.FC<NavbarProps> = ({ onReset }) => {
  const theme = useTheme();

  return (
    <AppBar 
      position="static" 
      elevation={0}
      sx={{
        background: 'rgba(0,0,0,0.7)',
        borderBottom: '1px solid rgba(255,255,255,0.08)',
        backdropFilter: 'blur(12px)',
      }}
    >
      <Container maxWidth="lg">
        <Toolbar sx={{ px: 0 }}>
          {/* Logo y título */}
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, flex: 1 }}>
            {/* Logo con gradiente */}
            <Box
              sx={{
                width: 40,
                height: 40,
                borderRadius: '8px',
                background: 'linear-gradient(135deg, #3b82f6 0%, #06b6d4 100%)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                boxShadow: '0 10px 30px rgba(6,182,212,0.35)',
              }}
            >
              <Functions sx={{ color: '#000', fontSize: '1.5rem' }} />
            </Box>

            {/* Texto del título */}
            <Box>
              <Typography 
                variant="h6" 
                sx={{ 
                  fontWeight: 700,
                  color: theme.palette.text.primary,
                  letterSpacing: '-0.5px'
                }}
              >
                Cálculo Multivariado
              </Typography>
              <Typography 
                variant="caption" 
                sx={{ 
                  color: theme.palette.text.secondary,
                  fontSize: '0.75rem'
                }}
              >
                Análisis Simbólico y Optimización
              </Typography>
            </Box>
          </Box>

          {/* Enlaces de navegación */}
          <Box sx={{ display: { xs: 'none', md: 'flex' }, gap: 1 }}>
            <Button
              startIcon={<Home />}
              sx={{
                color: theme.palette.text.secondary,
                textTransform: 'none',
                '&:hover': {
                  color: theme.palette.primary.main,
                  backgroundColor: 'rgba(59, 130, 246, 0.08)',
                },
              }}
            >
              Inicio
            </Button>
            
            <Button
              startIcon={<Description />}
              sx={{
                color: theme.palette.text.secondary,
                textTransform: 'none',
                '&:hover': {
                  color: theme.palette.primary.main,
                  backgroundColor: 'rgba(59, 130, 246, 0.08)',
                },
              }}
            >
              Docs
            </Button>
            
            <Button
              startIcon={<Info />}
              sx={{
                color: theme.palette.text.secondary,
                textTransform: 'none',
                '&:hover': {
                  color: theme.palette.primary.main,
                  backgroundColor: 'rgba(59, 130, 246, 0.08)',
                },
              }}
            >
              Sobre el proyecto
            </Button>
          </Box>

          {/* Botón de reinicio */}
          {onReset && (
            <Tooltip title="Reiniciar aplicación">
              <IconButton
                onClick={onReset}
                sx={{
                  ml: 2,
                  color: theme.palette.text.secondary,
                  '&:hover': {
                    color: theme.palette.primary.main,
                    backgroundColor: 'rgba(59, 130, 246, 0.08)',
                  },
                }}
              >
                <Refresh />
              </IconButton>
            </Tooltip>
          )}

          {/* TODO: Botón de autenticación (futuro) */}
          {/*
          <Button
            variant="outlined"
            sx={{
              ml: 2,
              borderColor: 'primary.main',
              color: 'primary.main',
              textTransform: 'none',
              '&:hover': {
                borderColor: 'primary.light',
                backgroundColor: 'rgba(108, 99, 255, 0.1)',
              },
            }}
          >
            Iniciar sesión
          </Button>
          */}
        </Toolbar>
      </Container>
    </AppBar>
  );
};

export default Navbar;
