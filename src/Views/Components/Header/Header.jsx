import {
  Box,
  Flex,
  Text,
  Spacer,
  Button,
  Container,
  useColorModeValue,
  HStack,
  Avatar,
  Tooltip,
  Badge,
  useColorMode,
  IconButton
} from '@chakra-ui/react';
import { useState, useEffect } from 'react';
import { BellIcon, SettingsIcon } from '@chakra-ui/icons';
import { FiMoon, FiSun } from 'react-icons/fi';
import { Link as RouterLink } from "react-router-dom";

const Header = ({ userName = "Admin User" }) => {
  const [scrolled, setScrolled] = useState(false);
  const { colorMode, toggleColorMode } = useColorMode();

  const bgColor = useColorModeValue(
    scrolled ? 'white' : 'rgba(255, 255, 255, 0.95)',
    scrolled ? 'gray.800' : 'rgba(26, 32, 44, 0.95)'
  );

  // Enhanced tooltip styling for both light and dark modes
  const tooltipBg = useColorModeValue('gray.700', 'gray.200');
  const tooltipColor = useColorModeValue('white', 'gray.800');
  const tooltipProps = {
    bg: tooltipBg,
    color: tooltipColor,
    borderRadius: 'md',
    px: 3,
    py: 2,
    fontWeight: 'medium',
    boxShadow: 'md'
  };

  const shadowProps = scrolled ? { boxShadow: 'sm' } : {};

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <Box
      as="header"
      position="sticky"
      top="0"
      zIndex="sticky"
      transition="all 0.2s ease"
      backdropFilter="blur(10px)"
      {...shadowProps}
    >
      <Container maxW="container.xxl" px={0}>
        <Flex
          py={3}
          px={{ base: 4, md: 6 }}
          bg={bgColor}
          color={useColorModeValue('gray.700', 'white')}
          align="center"
          transition="all 0.2s ease"
        >
          <Spacer />
          <HStack ml={{ base: 2, md: 6 }} spacing={3}>
            <Tooltip
              label={colorMode === 'light' ? "Dark Mode" : "Light Mode"}
              placement="bottom"
              hasArrow
              {...tooltipProps}
            >
              <IconButton
                onClick={toggleColorMode}
                icon={colorMode === 'light' ? <FiMoon /> : <FiSun />}
                variant="ghost"
                aria-label="Toggle dark mode"
              />
            </Tooltip>

            <Tooltip
              label="Notifications"
              placement="bottom"
              hasArrow
              {...tooltipProps}
            >
              <Button variant="ghost" position="relative" p={1} size="sm">
                <BellIcon boxSize={5} />
                <Badge
                  position="absolute"
                  top="0"
                  right="0"
                  colorScheme="red"
                  borderRadius="full"
                  size="xs"
                >
                  3
                </Badge>
              </Button>
            </Tooltip>

            <Tooltip
              label="Settings"
              placement="bottom"
              hasArrow
              {...tooltipProps}
            >
              <Button variant="ghost" p={1} size="sm">
                <SettingsIcon boxSize={4} />
              </Button>
            </Tooltip>


            <Box as={RouterLink} to="/profile">
              <Flex align="center" ml={2} display={{ base: "none", sm: "flex" }}>
                <Avatar
                  size="sm"
                  name={userName}
                  src="https://bit.ly/broken-link"
                  bg={'blue.300'}
                  color={'white'}
                  mr={2}
                />
                <Box>
                  <Text fontSize="sm" fontWeight="medium">{userName}</Text>
                </Box>
              </Flex>
              <Avatar
                size="sm"
                name={userName}
                src="https://bit.ly/broken-link"
                color={'white'}
                bg={'blue.300'}
                display={{ base: "flex", sm: "none" }}
              />
            </Box>

          </HStack>
        </Flex>
      </Container>
    </Box>
  );
};

export default Header;