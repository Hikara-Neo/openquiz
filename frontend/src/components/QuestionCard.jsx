import { DeleteIcon, EditIcon } from "@chakra-ui/icons";
import {
    Box,
    Button,
    Heading,
    HStack,
    IconButton,
    Input,
    Modal,
    ModalBody,
    ModalCloseButton,
    ModalContent,
    ModalFooter,
    ModalHeader,
    ModalOverlay,
    Text,
    useColorModeValue,
    useDisclosure,
    useToast,
    VStack,
} from "@chakra-ui/react"
import { useQuestionStore } from "../store/question";
import { useState } from "react";

const QuestionCard = ({ question }) => {
    const [updatedQuestion, setUpdatedQuestion] = useState(question)
    const bg = useColorModeValue("white", "gray.800");

    const { deleteQuestion, updateQuestion } = useQuestionStore();
    const toast = useToast()
    const { isOpen, onOpen, onClose } = useDisclosure();


    const handleDeleteQuestion = async (qid) => {
        const { success, message } = await deleteQuestion(qid);
        if (!success) {
            toast({
                title: "Error",
                description: message,
                status: "error",
                duration: 3000,
                isClosable: true,
            })
        } else {
            toast({
                title: "Success",
                description: message,
                status: "success",
                duration: 3000,
                isClosable: true,
            })
        }
    }

    const handleUpdateQuestion = async (qid, updatedQuestion) => {
        const { success } = await updateQuestion(qid, updatedQuestion);
        onClose();
        if (!success) {
            toast({
                title: "Error",
                description: "Question update error",
                status: "error",
                duration: 3000,
                isClosable: true,
            })
        } else {
            toast({
                title: "Success",
                description: "Question updated successfully",
                status: "success",
                duration: 3000,
                isClosable: true,
            })
        }
    }

    return (
        <Box
            shadow='lg'
            rounded='lg'
            overflow='hidden'
            transition='all 0.3s'
            _hover={{ transform: "translateY(-5px)", shadow: "xl" }}
            bg={bg}
        >
            <Box p={4}>
                <Heading as='h3' size='md' mb={4}>
                    {question.question}
                </Heading>

                <HStack spacing={6} mb={2}>
                    <Button flex="1" h={14} colorScheme='teal' variant='outline' shadow='md'>
                        {question.choices[0]}
                    </Button>
                    <Button flex="1" h={14} colorScheme='teal' variant='outline' shadow='md'>
                        {question.choices[1]}
                    </Button>
                </HStack>

                <HStack spacing={6} mb={4}>
                    <Button flex="1" h={14} colorScheme='teal' variant='outline' shadow='md'>
                        {question.choices[2]}
                    </Button>
                    <Button flex="1" h={14} colorScheme='teal' variant='outline' shadow='md'>
                        {question.choices[3]}
                    </Button>
                </HStack>

                <HStack spacing={2}>
                    <IconButton icon={<EditIcon />} onClick={onOpen} colorScheme='blue' />
                    <IconButton icon={<DeleteIcon />} onClick={() => handleDeleteQuestion(question._id)} colorScheme='red'
                    />
                </HStack>
            </Box>
            <Modal isOpen={isOpen} onClose={onClose}>
                <ModalOverlay />
                <ModalContent>
                    <ModalHeader>Update Question</ModalHeader>
                    <ModalCloseButton />
                    <ModalBody>
                        <VStack spacing={8}>
                            <Box
                                w={"full"} bg={useColorModeValue("white", "gray.800")} p={6} rounded={"lg"} shadow={"md"}
                            >
                                <VStack spacing={4}>
                                    <Input
                                        h="120"
                                        placeholder="Question"
                                        name="question"
                                        value={updatedQuestion.question}
                                        onChange={(e) => setUpdatedQuestion({ ...updatedQuestion, question: e.target.value })}
                                    >
                                    </Input>

                                    <Input
                                        placeholder="CorrectChoice"
                                        name="correctChoice"
                                        value={updatedQuestion.choices[0]}
                                        onChange={(e) => {
                                            const newChoices = [...updatedQuestion.choices]
                                            newChoices[0] = e.target.value;
                                            setUpdatedQuestion({ ...updatedQuestion, choices: newChoices })
                                        }}
                                    >
                                    </Input>
                                    <Input
                                        placeholder="Choice1"
                                        name="choice1"
                                        value={updatedQuestion.choices[1]}
                                        onChange={(e) => {
                                            const newChoices = [...updatedQuestion.choices]
                                            newChoices[1] = e.target.value;
                                            setUpdatedQuestion({ ...updatedQuestion, choices: newChoices })
                                        }}
                                    >
                                    </Input>
                                    <Input
                                        placeholder="Choice2"
                                        name="choice2"
                                        value={updatedQuestion.choices[2]}
                                        onChange={(e) => {
                                            const newChoices = [...updatedQuestion.choices]
                                            newChoices[2] = e.target.value;
                                            setUpdatedQuestion({ ...updatedQuestion, choices: newChoices })
                                        }}
                                    >
                                    </Input>
                                    <Input
                                        placeholder="Choice3"
                                        name="choice3"
                                        value={updatedQuestion.choices[3]}
                                        onChange={(e) => {
                                            const newChoices = [...updatedQuestion.choices]
                                            newChoices[3] = e.target.value;
                                            setUpdatedQuestion({ ...updatedQuestion, choices: newChoices })
                                        }}
                                    >
                                    </Input>
                                </VStack>
                            </Box>
                        </VStack>
                    </ModalBody>

                    <ModalFooter>
                        <Button
                            colorScheme='blue'
                            mr={3}
                            onClick={() => handleUpdateQuestion(question._id, updatedQuestion)}
                        >
                            Update
                        </Button>
                        <Button variant='ghost' onClick={onClose}>
                            Cancel
                        </Button>
                    </ModalFooter>
                </ModalContent>

            </Modal>
        </Box>
    )
}

export default QuestionCard