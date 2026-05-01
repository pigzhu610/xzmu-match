export type MatchType = "TEAMMATE" | "ROMANCE";

export type SocialStatus = "ONLINE_CHAT" | "OFFLINE_MEET" | "FURTHER_DEVELOPMENT" | "PROJECT_PROGRESS" | "NO_CONTACT";

export interface QuestionnaireInput {
  name: string;
  college: string;
  major: string;
  class_name: string;
  height_cm: number;
  weight_kg: number;
  hometown: string;
  match_type: MatchType;
  self_personality: string;
  target_personality: string;
  student_id: string;
  wework_user_id?: string;
}
