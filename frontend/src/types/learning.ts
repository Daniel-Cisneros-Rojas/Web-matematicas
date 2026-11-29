// Shared API models used by student and administration views.
export type Step = 'MAIN_ACTIVITY' | 'THEORY' | 'REINFORCEMENT' | 'COMPLETED';

export interface Pathway {
  topics: { id: number; title: string; status: 'COMPLETED' | 'IN_PROGRESS' | 'LOCKED' }[];
  progress: { currentTopicId: number; currentStep: Step; completed: boolean; theoryViewed: boolean };
  activity: { id: string; type: string; prompt: string; options: { id: string; text: string }[] } | null;
  theory: string | null;
  attempts: { activityId: string; selectedOptionId: string; isCorrect: number; createdAt: string }[];
}

export interface Student {
  id: number;
  name: string;
  role: 'STUDENT' | 'ADMIN';
}

export interface Dashboard {
  student: Student;
  progress: {
    percent: number;
    completedTopics: number;
    totalTopics: number;
    currentTopicId: number;
    currentTopic: string | null;
    currentStep: string;
    completed: boolean;
    completedAt: string | null;
  };
  attempts: {
    id: string;
    topicId: number;
    topicTitle: string;
    activityId: string | null;
    activityType: string;
    prompt: string;
    selectedOption: string | null;
    isCorrect: number | null;
    timestamp: string;
    completedAt: string | null;
    attemptNumber: number;
  }[];
}
