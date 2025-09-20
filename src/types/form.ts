import { z } from 'zod';

export const ContactFormSchema = z.object({
  name: z.string().min(2, '이름은 최소 2글자 이상이어야 합니다'),
  email: z.string().email('올바른 이메일 주소를 입력해주세요'),
  career: z.string().min(1, '경력을 선택해주세요'),
  github: z.string().url('올바른 GitHub URL을 입력해주세요').optional(),
});

export type ContactFormValues = z.infer<typeof ContactFormSchema>;