import {
    Container, VStack, Heading, useColorModeValue, Box, Input, Button, useToast
} from '@chakra-ui/react';
import { useState } from 'react'
import { useQuestionStore } from '../store/question';

const CreatePage = () => {
    const [newQuestion, setNewQuestion] = useState({
        question: "",
        correctChoice: "",
        choice1: "",
        choice2: "",
        choice3: "",
    });

    const toast = useToast();
    const { createQuestion } = useQuestionStore();

    const handleAddQuestion = async () => {
        const { success, message } = await createQuestion(newQuestion);
        if (!success) {
            toast({
                title: "Error",
                description: message,
                status: "error",
                isClosable: true
            })
        } else {
            toast({
                title: "Success",
                description: message,
                status: "success",
                isClosable: true
            })
        }
        // reset the state
        setNewQuestion({
            question: "",
            correctChoice: "",
            choice1: "",
            choice2: "",
            choice3: "",
        })
    }

    return (
        <Container maxW={"container.sm"}>
            <VStack spacing={8}>
                <Heading as={"h1"} size={"2xl"} textAlign={"center"} mb={8}>
                    Create New Question
                </Heading>
                <Box
                    w={"full"} bg={useColorModeValue("white", "gray.800")} p={6} rounded={"lg"} shadow={"md"}
                >
                    <VStack spacing={4}>
                        <Input
                            h="120"
                            placeholder="Question"
                            name="question"
                            value={newQuestion.question}
                            onChange={(e) => setNewQuestion({ ...newQuestion, question: e.target.value })}
                        >
                        </Input>

                        <Input
                            placeholder="CorrectChoice"
                            name="correctChoice"
                            value={newQuestion.CorrectChoice}
                            onChange={(e) => setNewQuestion({ ...newQuestion, correctChoice: e.target.value })}
                        >
                        </Input>
                        <Input
                            placeholder="Choice1"
                            name="choice1"
                            value={newQuestion.CorrectAnswer}
                            onChange={(e) => setNewQuestion({ ...newQuestion, choice1: e.target.value })}
                        >
                        </Input>
                        <Input
                            placeholder="Choice2"
                            name="choice2"
                            value={newQuestion.CorrectAnswer}
                            onChange={(e) => setNewQuestion({ ...newQuestion, choice2: e.target.value })}
                        >
                        </Input>
                        <Input
                            placeholder="Choice3"
                            name="choice3"
                            value={newQuestion.CorrectAnswer}
                            onChange={(e) => setNewQuestion({ ...newQuestion, choice3: e.target.value })}
                        >
                        </Input>

                        <Button colorScheme='blue' onClick={handleAddQuestion} w='full'>
                            Add Question
                        </Button>
                    </VStack>
                </Box>
            </VStack>
        </Container>
    )
}

export default CreatePage