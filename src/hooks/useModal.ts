import { useState, useCallback } from 'react';

interface UseModalProps {
  isOpen: boolean;
  openModal: () => void;
  closeModal: () => void;
}

export const useModal = (initialState = false): UseModalProps => {
  const [isOpen, setIsOpen] = useState(initialState);

  const openModal = useCallback(() => {
    setIsOpen(true);
  }, []);

  const closeModal = useCallback(() => {
    setIsOpen(false);
  }, []);

  return {
    isOpen,
    openModal,
    closeModal,
  };
};