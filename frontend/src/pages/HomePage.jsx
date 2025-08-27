import { Container, SimpleGrid, Text, VStack } from "@chakra-ui/react";
import { useEffect } from "react";
import { Link } from "react-router-dom";
import { useQuestionStore } from "../store/question";
import QuestionCard from "../components/QuestionCard"


const HomePage = () => {
  const { fetchQuestions, questions } = useQuestionStore();
  useEffect(() => {
    fetchQuestions();
  }, [fetchQuestions]);
  console.log("questions", questions)

  return (
    <Container maxW='container.xl' py={12}>
      <VStack>
        <Text
          fontSize={"30"}
          fontWeight={"bold"}
          bgGradient={"linear(to-r, cyan.400, blue.500)"}
          bgClip={"text"}
          textAlign={"center"}
        >
          Current Questions 🚀
        </Text>

        <SimpleGrid columns={{
          base: 1,
          md: 2,
          lg: 3
        }}
          spacing={10}
          w={"full"}
        >
          {questions.map((question) => (
            <QuestionCard key={question._id} question={question} />
          ))}
        </SimpleGrid>

        {questions.length === 0 && (
          <Text fontSize='xl' textAlign={"center"} fontWeight='bold' color='gray.500'>
            No questions found 😢{" "}
            <Link to={"/create"}>
              <Text as='span' color='blue.500' _hover={{ textDecoration: "underline" }}>
                Create a question
              </Text>
            </Link>
          </Text>
        )

        }

      </VStack>
    </Container>
  )
}

export default HomePage