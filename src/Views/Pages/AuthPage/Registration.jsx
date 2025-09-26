import { useState, useEffect } from "react";
import {
  Box,
  Button,
  Checkbox,
  Container,
  Divider,
  FormControl,
  FormLabel,
  Heading,
  HStack,
  Stack,
  Input,
  InputGroup,
  InputRightElement,
  Link,
  Text,
  VStack,
  Flex,
  useColorModeValue,
} from "@chakra-ui/react";
import {
  FaUser,
  FaEnvelope,
  FaEye,
  FaEyeSlash,
  FaUserPlus,
} from "react-icons/fa";

const Registration = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    address: "",
    password: "",
    confirmPassword: "",
    agreeToTerms: false
  });
  const [isLoading, setIsLoading] = useState(false);

  const handleTogglePassword = () => setShowPassword(!showPassword);
  const handleToggleConfirmPassword = () => setShowConfirmPassword(!showConfirmPassword);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsLoading(true);

    setTimeout(() => {
      setIsLoading(false);
      console.log("Registration data:", formData);
    }, 1500);
  };

  const bgColor = useColorModeValue("gray.50", "gray.900");
  const cardBgColor = useColorModeValue("white", "gray.800");
  const inputBgColor = useColorModeValue("gray.50", "gray.700");
  const borderColor = useColorModeValue("gray.200", "gray.700");
  const textColor = useColorModeValue("gray.600", "gray.300");
  const headingColor = useColorModeValue("blue.500", "blue.300");
  const linkColor = useColorModeValue("blue.500", "blue.300");
  const dividerColor = useColorModeValue("gray.200", "gray.700");

  return (
    <Flex
      minH={{ base: "100vh", md: "70vh" }}
      align="center"
      justify="center"
      bg={bgColor}
      p={{ base: 4, md: 8 }}
      transition="all 0.2s"
    >
      <Container maxW={{ base: "xl", lg: "2xl" }} py={{ base: 4, md: 8 }}>
        <Box
          bg={cardBgColor}
          py={{ base: 6, md: 8 }}
          px={{ base: 4, md: 6 }}
          shadow="xl"
          rounded="xl"
          borderWidth="1px"
          borderColor={borderColor}
          transition="all 0.2s"
          width="100%"
        >
          <VStack spacing={{ base: 4, md: 6 }}>
            <VStack spacing={2} textAlign="center" width="100%">
              <Heading
                fontSize={{ base: "2xl", md: "3xl" }}
                fontWeight="bold"
                color={headingColor}
              >
                Create Account
              </Heading>
            </VStack>

            <VStack spacing={{ base: 4, md: 5 }} as="form" w="100%" onSubmit={handleSubmit}>
              <Stack 
                direction={{ base: "column", md: "row" }} 
                spacing={{ base: 3, md: 4 }} 
                w="100%"
                align="flex-start"
              >
                <FormControl id="firstName" isRequired>
                  <FormLabel>First Name</FormLabel>
                  <InputGroup>
                    <Input
                      name="firstName"
                      value={formData.firstName}
                      onChange={handleChange}
                      placeholder="John"
                      bg={inputBgColor}
                      size={{ base: "md", md: "md" }}
                    />
                    <InputRightElement>
                      <FaUser />
                    </InputRightElement>
                  </InputGroup>
                </FormControl>

                <FormControl id="lastName" isRequired>
                  <FormLabel>Last Name</FormLabel>
                  <InputGroup>
                    <Input
                      name="lastName"
                      value={formData.lastName}
                      onChange={handleChange}
                      placeholder="Doe"
                      bg={inputBgColor}
                      size={{ base: "md", md: "md" }}
                    />
                    <InputRightElement>
                      <FaUser />
                    </InputRightElement>
                  </InputGroup>
                </FormControl>
              </Stack>
              
              <Stack 
                direction={{ base: "column", md: "row" }} 
                spacing={{ base: 3, md: 4 }} 
                w="100%"
                align="flex-start"
              >
                <FormControl id="email" isRequired>
                  <FormLabel>Email Address</FormLabel>
                  <InputGroup>
                    <Input
                      name="email"
                      type="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="john.doe@example.com"
                      bg={inputBgColor}
                      size={{ base: "md", md: "md" }}
                    />
                    <InputRightElement>
                      <FaEnvelope />
                    </InputRightElement>
                  </InputGroup>
                </FormControl>
                
                <FormControl id="address" isRequired>
                  <FormLabel>Address</FormLabel>
                  <InputGroup>
                    <Input
                      name="address"
                      type="address"
                      value={formData.address}
                      onChange={handleChange}
                      placeholder="address"
                      bg={inputBgColor}
                      size={{ base: "md", md: "md" }}
                    />
                    <InputRightElement>
                      <FaEnvelope />
                    </InputRightElement>
                  </InputGroup>
                </FormControl>
              </Stack>
              
              <Stack 
                direction={{ base: "column", md: "row" }} 
                spacing={{ base: 3, md: 4 }} 
                w="100%"
                align="flex-start"
              >
                <FormControl id="password" isRequired>
                  <FormLabel>Password</FormLabel>
                  <InputGroup>
                    <Input
                      name="password"
                      type={showPassword ? "text" : "password"}
                      value={formData.password}
                      onChange={handleChange}
                      placeholder="••••••••"
                      bg={inputBgColor}
                      size={{ base: "md", md: "md" }}
                    />
                    <InputRightElement>
                      <Box
                        as="button"
                        type="button"
                        onClick={handleTogglePassword}
                      >
                        {showPassword ? <FaEyeSlash /> : <FaEye />}
                      </Box>
                    </InputRightElement>
                  </InputGroup>
                </FormControl>
                
                <FormControl id="confirmPassword" isRequired>
                  <FormLabel>Confirm Password</FormLabel>
                  <InputGroup>
                    <Input
                      name="confirmPassword"
                      type={showConfirmPassword ? "text" : "password"}
                      value={formData.confirmPassword}
                      onChange={handleChange}
                      placeholder="••••••••"
                      bg={inputBgColor}
                      size={{ base: "md", md: "md" }}
                    />
                    <InputRightElement>
                      <Box
                        as="button"
                        type="button"
                        onClick={handleToggleConfirmPassword}
                      >
                        {showConfirmPassword ? <FaEyeSlash /> : <FaEye />}
                      </Box>
                    </InputRightElement>
                  </InputGroup>
                </FormControl>
              </Stack>

              <FormControl w={{ base: "full", md: "lg" }} alignSelf="center">
                <Checkbox
                  colorScheme="blue"
                  name="agreeToTerms"
                  isChecked={formData.agreeToTerms}
                  onChange={handleChange}
                >
                  <Text fontSize={{ base: "xs", md: "sm" }} color={textColor}>
                    I agree to the{" "}
                    <Link color={linkColor} href="#" fontWeight="semibold">
                      Terms of Service
                    </Link>{" "}
                    and{" "}
                    <Link color={linkColor} href="#" fontWeight="semibold">
                      Privacy Policy
                    </Link>
                  </Text>
                </Checkbox>
              </FormControl>

              <Button
                type="submit"
                w={{ base: "full", md: "lg" }}
                alignSelf="center"
                colorScheme="blue"
                isLoading={isLoading}
                loadingText="Creating Account"
                leftIcon={<FaUserPlus />}
                fontSize={{ base: "sm", md: "md" }}
                py={{ base: 5, md: 6 }}
                mt={{ base: 2, md: 3 }}
              >
                Create Account
              </Button>
            </VStack>

            <Box position="relative" w="full" py={2}>
              <Divider borderColor={dividerColor} />
              <Box position="absolute" top="50%" left="50%" transform="translate(-50%, -50%)" bg={cardBgColor} px={3}>
                <Text color={textColor} fontSize={{ base: "xs", md: "sm" }}>
                  or continue with
                </Text>
              </Box>
            </Box>

            <HStack spacing={1} justify="center">
              <Text color={textColor} fontSize={{ base: "sm", md: "md" }}>
                Already have an account?
              </Text>
              <Link color={linkColor} href="#" fontWeight="semibold" fontSize={{ base: "sm", md: "md" }}>
                Sign in
              </Link>
            </HStack>
          </VStack>
        </Box>
      </Container>
    </Flex>
  );
};

export default Registration;