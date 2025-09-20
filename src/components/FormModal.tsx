import { useRef } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Modal } from './Modal';
import { useModalController } from '../utils/modal';
import { ContactFormSchema, ContactFormValues } from '../types/form';
import { styles } from '../styles/common';

interface FormModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const CAREER_OPTIONS = [
  '0~3년',
  '4~7년',
  '8년 이상',
];

export const FormModal = ({ isOpen, onClose }: FormModalProps) => {
  const nameInputRef = useRef<HTMLInputElement>(null);
  const { resolve } = useModalController<ContactFormValues>();
  
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<ContactFormValues>({
    resolver: zodResolver(ContactFormSchema),
  });

  const onSubmitHandler = (data: ContactFormValues) => {
    resolve(data);
    reset();
    onClose();
  };

  const handleClose = () => {
    resolve(null);
    onClose();
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={handleClose}
      title="신청 폼"
    >
      <form onSubmit={handleSubmit(onSubmitHandler)} noValidate>
        <div style={styles.formGroup}>
          <label htmlFor="name" style={styles.label}>
            이름 / 닉네임
          </label>
          <input
            {...register('name')}
            id="name"
            type="text"
            ref={nameInputRef}
            aria-invalid={!!errors.name}
            aria-describedby={errors.name ? 'name-error' : undefined}
            style={{
              ...styles.input.base,
              ...(errors.name ? styles.input.error : styles.input.normal),
            }}
          />
          {errors.name && (
            <span id="name-error" role="alert" style={styles.errorMessage}>
              {errors.name.message}
            </span>
          )}
        </div>

        <div style={styles.formGroup}>
          <label htmlFor="email" style={styles.label}>
            이메일
          </label>
          <input
            {...register('email')}
            id="email"
            type="email"
            aria-invalid={!!errors.email}
            aria-describedby={errors.email ? 'email-error' : undefined}
            style={{
              ...styles.input.base,
              ...(errors.email ? styles.input.error : styles.input.normal),
            }}
          />
          {errors.email && (
            <span id="email-error" role="alert" style={styles.errorMessage}>
              {errors.email.message}
            </span>
          )}
        </div>

        <div style={styles.formGroup}>
          <label htmlFor="career" style={styles.label}>
            FE 경력 연차
          </label>
          <select
            {...register('career')}
            id="career"
            aria-invalid={!!errors.career}
            aria-describedby={errors.career ? 'career-error' : undefined}
            style={{
              ...styles.input.base,
              ...(errors.career ? styles.input.error : styles.input.normal),
            }}
          >
            <option value="">선택해주세요</option>
            {CAREER_OPTIONS.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
          {errors.career && (
            <span id="career-error" role="alert" style={styles.errorMessage}>
              {errors.career.message}
            </span>
          )}
        </div>

        <div style={{ ...styles.formGroup, marginBottom: '1.5rem' }}>
          <label htmlFor="github" style={styles.label}>
            GitHub 링크 (선택)
          </label>
          <input
            {...register('github')}
            id="github"
            type="url"
            placeholder="https://github.com/username"
            aria-invalid={!!errors.github}
            aria-describedby={errors.github ? 'github-error' : undefined}
            style={{
              ...styles.input.base,
              ...(errors.github ? styles.input.error : styles.input.normal),
            }}
          />
          {errors.github && (
            <span id="github-error" role="alert" style={styles.errorMessage}>
              {errors.github.message}
            </span>
          )}
        </div>

        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.5rem' }}>
          <button
            type="button"
            onClick={handleClose}
            style={{
              ...styles.button.base,
              ...styles.button.secondary,
            }}
          >
            취소
          </button>
          <button
            type="submit"
            style={{
              ...styles.button.base,
              ...styles.button.primary,
            }}
          >
            제출하기
          </button>
        </div>
      </form>
    </Modal>
  );
};