import { Question, QuestionType } from "./interfaces/question";

/**
 * Create a new blank question.
 */
export function makeBlankQuestion(
    id: number,
    name: string,
    type: QuestionType,
): Question {
    return {
        id,
        name,
        type,
        body: "",
        expected: "",
        options: [],
        points: 1,
        published: false,
    };
}

/**
 * Check whether an answer is correct.
 */
export function isCorrect(question: Question, answer: string): boolean {
    return (
        answer.trim().toLowerCase() === question.expected.trim().toLowerCase()
    );
}

/**
 * Check whether an answer is valid.
 */
export function isValid(question: Question, answer: string): boolean {
    if (question.type === "short_answer_question") {
        return true;
    }
    return question.options.includes(answer);
}

/**
 * Combine the ID and first 10 characters of the name.
 */
export function toShortForm(question: Question): string {
    return `${question.id}: ${question.name.slice(0, 10)}`;
}

/**
 * Convert a question into Markdown format.
 */
export function toMarkdown(question: Question): string {
    let result = `# ${question.name}\n${question.body}`;

    if (question.type === "multiple_choice_question") {
        for (const option of question.options) {
            result += `\n- ${option}`;
        }
    }

    return result;
}

/**
 * Return a question with an updated name.
 */
export function renameQuestion(question: Question, newName: string): Question {
    return {
        ...question,
        name: newName,
    };
}

/**
 * Toggle the published status of a question.
 */
export function publishQuestion(question: Question): Question {
    return {
        ...question,
        published: !question.published,
    };
}

/**
 * Create a copy of an existing question.
 */
export function duplicateQuestion(id: number, oldQuestion: Question): Question {
    return {
        ...oldQuestion,
        id,
        name: `Copy of ${oldQuestion.name}`,
        options: [...oldQuestion.options],
        published: false,
    };
}

/**
 * Add a new option without modifying the original question.
 */
export function addOption(question: Question, newOption: string): Question {
    return {
        ...question,
        options: [...question.options, newOption],
    };
}

/**
 * Create a new question using information from two questions.
 */
export function mergeQuestion(
    id: number,
    name: string,
    contentQuestion: Question,
    { points }: { points: number },
): Question {
    return {
        ...contentQuestion,
        id,
        name,
        points,
        options: [...contentQuestion.options],
        published: false,
    };
}
