/**
 * Types TypeScript basés sur l'analyse des modèles Angular
 */

// Types d'utilisateur identifiés dans user.model.ts
export interface ParentProfile {
  secondaryPhone?: string;
  platforms?: string[];
  preferredGroups?: string[];
  emailOnly?: boolean;
}

export interface ChildProfile {
  isAvailableWednesdayMorning?: boolean;
  hasExtracurricularActivity?: boolean;
  extracurricularDetails?: string;
  preferredTimeSlots?: string[];
  priorArabicExperience?: string;
  arabicLevel?: 'debutant' | 'lecture' | 'fluide' | 'ecriture';
  hasLearningDisability?: boolean;
  disabilities?: string[];
  supportDetails?: string;
}

export interface User {
  id: number;
  email: string | null;
  password: string;
  firstName?: string;
  lastName?: string;
  dateOfBirth?: string;
  phoneNumber?: string;
  type: 'parent' | 'child' | 'admin';
  role: string;
  status?: 'pending' | 'approved' | 'rejected';
  createdAt: Date;
  updatedAt: Date;
  resetToken?: string;
  resetTokenExpiration?: Date;
  classeId?: number | null;
  approved_at?: string;
  approved_by?: number;
  rejection_reason?: string;

  // Relations
  children?: User[];
  parent?: User;
  classe?: Classe | null;
  level?: Level;

  // Profils
  parentProfile?: ParentProfile;
  childProfile?: ChildProfile;
}

export interface RegisterDto {
  email: string;
  password: string;
  firstName?: string;
  lastName?: string;
}

export interface LoginDto {
  email: string;
  password: string;
}

// Types de cours identifiés dans course.model.ts
export interface Category {
  id: number;
  name: string;
  description?: string;
}

export interface Classe {
  id: number;
  name: string;
  color?: string;
  description?: string;
}

export interface Enrollment {
  id: number;
  userId: number;
  courseId: number;
  enrolledAt: string;
  progress?: number;
}

export interface Lesson {
  id: number;
  title: string;
  content?: string;
  videoUrl?: string;
  fileUrl?: string;
  mindMapUrl?: string;
  order?: number;
  createdAt?: string;
  updatedAt?: string;
  completed?: boolean;
  expanded?: boolean;
  subcategoryId?: number;
  subcategory?: {
    id: number;
    name: string;
    description?: string;
  };
}

export interface Quiz {
  id: number;
  title: string;
  description?: string;
  questions: Question[];
  courseId: number;
}

export interface Question {
  id: number;
  text: string;
  type: 'multiple_choice' | 'true_false' | 'text';
  options?: string[];
  correctAnswer: string | number;
  explanation?: string;
}

export interface Course {
  id: number;
  title: string;
  description: string;
  videoUrl?: string;
  pdfUrl?: string;
  instructor: User;
  category?: Category;
  classe?: Classe;
  enrollments: Enrollment[];
  quizzes: Quiz[];
  lessons: Lesson[];
  createdAt: string;
  updatedAt: string;
  classes?: Classe[];
}

export interface Level {
  id: number;
  name: string;
  description?: string;
  order?: number;
}

export interface Progress {
  id: number;
  lessonId: number;
  userId: number;
  completed: boolean;
  progress?: number;
  createdAt?: string;
  updatedAt?: string;
}

// Types pour l'authentification
export interface AuthState {
  isAuthenticated: boolean;
  user: User | null;
  token: string | null;
  loading: boolean;
  error: string | null;
}

// Types pour la navigation
export type RootStackParamList = {
  Landing: undefined;
  Login: undefined;
  Register: undefined;
  ForgotPassword: undefined;
  Home: undefined;
  Subjects: undefined;
  Courses: { subjectId?: number };
  CourseDetail: { courseId: number };
  LessonDetail: { lessonId: number };
  Quiz: { quizId: number };
  Profile: undefined;
  AdminDashboard: undefined;
};

export type TabParamList = {
  HomeTab: undefined;
  CoursesTab: undefined;
  ProfileTab: undefined;
  AdminTab?: undefined;
};

// Types pour les composants UI
export interface ButtonProps {
  title: string;
  onPress: () => void;
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  disabled?: boolean;
  loading?: boolean;
  icon?: string;
}

export interface InputProps {
  label?: string;
  placeholder?: string;
  value: string;
  onChangeText: (text: string) => void;
  error?: string;
  secureTextEntry?: boolean;
  keyboardType?: 'default' | 'email-address' | 'numeric' | 'phone-pad';
  multiline?: boolean;
  numberOfLines?: number;
}

export interface CardProps {
  children: React.ReactNode;
  style?: any;
  onPress?: () => void;
  variant?: 'default' | 'elevated' | 'outlined';
}

// Types pour les thèmes
export interface Theme {
  colors: typeof import('../constants/colors').colors;
  typography: typeof import('../constants/typography').typography;
  layout: typeof import('../constants/layout').layout;
  isDark: boolean;
}

export default {};
