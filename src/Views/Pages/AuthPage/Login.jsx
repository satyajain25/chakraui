import { useState } from "react";
import {
  Box,
  Button,
  Container,
  Divider,
  FormControl,
  FormLabel,
  HStack,
  Input,
  InputGroup,
  InputRightElement,
  Link,
  Text,
  VStack,
  Heading,
  Flex,
  useColorModeValue,
  Icon
} from "@chakra-ui/react";
import { FaSignInAlt, FaEnvelope, FaEye, FaEyeSlash } from "react-icons/fa";

const Login = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const bgColor = useColorModeValue("gray.50", "gray.900");
  const cardBg = useColorModeValue("white", "gray.800");
  const borderColor = useColorModeValue("gray.200", "gray.700");
  const headingColor = useColorModeValue("blue.500", "blue.300");
  const textColor = useColorModeValue("blue.600", "blue.200");
  const inputBg = useColorModeValue("gray.50", "gray.700");
  const dividerTextBg = useColorModeValue("white", "gray.800");
  const dividerTextColor = useColorModeValue("gray.500", "gray.400");
  const secondaryTextColor = useColorModeValue("gray.600", "gray.300");

  const handleTogglePassword = () => setShowPassword(!showPassword);
  const handleLogin = (e) => {
    e.preventDefault();
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      console.log("Login attempt:", { email, password });
    }, 1500);
  };

  return (
    <Flex minH="70vh" align="center" justify="center" bg={bgColor}>
      <Container maxW="lg">
        <Box
          bg={cardBg}
          py={8}
          px={10}
          shadow="xl"
          rounded="xl"
          borderWidth="1px"
          borderColor={borderColor}
        >
          <VStack spacing={4}>
            <VStack spacing={2} textAlign="center">
              <Heading fontSize="3xl" fontWeight="bold" color={headingColor}>
                Welcome Back
              </Heading>
              <Text color={textColor} fontSize="md">
                Sign in to continue to your account
              </Text>
            </VStack>

            <VStack spacing={5} as="form" w="full" onSubmit={handleLogin}>
              <FormControl isRequired>
                <FormLabel>Email</FormLabel>
                <InputGroup>
                  <Input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="your.email@example.com"
                    bg={inputBg}
                  />
                  <InputRightElement>
                    <Icon as={FaEnvelope}  />
                  </InputRightElement>
                </InputGroup>
              </FormControl>

              <FormControl isRequired>
                <FormLabel>Password</FormLabel>
                <InputGroup>
                  <Input
                    type={showPassword ? "text" : "password"}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    bg={inputBg}
                  />
                  <InputRightElement>
                    <Box
                      as="button"
                      type="button"
                      onClick={handleTogglePassword}
                 
                    >
                      <Icon as={showPassword ? FaEyeSlash : FaEye} />
                    </Box>
                  </InputRightElement>
                </InputGroup>
              </FormControl>

              <Link
                alignSelf="flex-end"
                fontSize="sm"
                color={headingColor}
                href="#"
              >
                Forgot your password?
              </Link>

              <Button
                type="submit"
                w="full"
                colorScheme="blue"
                isLoading={isLoading}
                loadingText="Signing in"
                leftIcon={<FaSignInAlt />}
              >
                Sign in
              </Button>
            </VStack>

            <Box position="relative" w="full" py={2}>
              <Divider />
              <Box
                position="absolute"
                top="50%"
                left="50%"
                transform="translate(-50%, -50%)"
                bg={dividerTextBg}
                px={3}
              >
                <Text color={dividerTextColor} fontSize="sm">
                  or continue with
                </Text>
              </Box>
            </Box>

            <HStack spacing={1} justify="center">
              <Text color={secondaryTextColor}>Don't have an account?</Text>
              <Link color={headingColor} href="#" fontWeight="semibold">
                Sign up
              </Link>
            </HStack>
          </VStack>
        </Box>
      </Container>
    </Flex>
  );
};

export default Login;