import { useEffect } from 'react';
import { FormModal } from './components/FormModal';
import { useModal } from './hooks/useModal';
import { openFormModal, useModalController } from './utils/modal';
import { styles } from './styles/common';

const ModalFormPage = () => {
  const { isOpen, openModal, closeModal } = useModal();
  const { setOpenModal } = useModalController();

  useEffect(() => {
    setOpenModal(openModal);
  }, [openModal, setOpenModal]);

  const handleClick = async () => {
    const result = await openFormModal();
    if (result) {
      console.log('Form submitted:', result);
    } else {
      console.log('Form cancelled');
    }
  };

  return (
    <div style={{ padding: '2rem' }}>
      <button
        onClick={handleClick}
        style={{
          ...styles.button.base,
          ...styles.button.primary,
        }}
      >
        신청 폼 작성하기
      </button>

      <FormModal isOpen={isOpen} onClose={closeModal} />
    </div>
  );
};

export default ModalFormPage;