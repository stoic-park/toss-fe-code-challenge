import { ContactFormValues } from '../types/form';

type ModalPromiseResolve<T> = (value: T | null) => void;

class ModalController<T> {
  private static instance: ModalController<any>;
  private resolveRef?: ModalPromiseResolve<T>;
  private openModalFn?: () => void;

  private constructor() {}

  static getInstance<T>() {
    if (!ModalController.instance) {
      ModalController.instance = new ModalController<T>();
    }
    return ModalController.instance as ModalController<T>;
  }

  setOpenModal(fn: () => void) {
    this.openModalFn = fn;
  }

  open() {
    this.openModalFn?.();
    return new Promise<T | null>((resolve) => {
      this.resolveRef = resolve;
    });
  }

  resolve(value: T | null) {
    this.resolveRef?.(value);
    this.resolveRef = undefined;
  }
}

export const openFormModal = async () => {
  const controller = ModalController.getInstance<ContactFormValues>();
  return controller.open();
};

export const useModalController = <T>() => {
  const controller = ModalController.getInstance<T>();
  
  return {
    resolve: (value: T | null) => controller.resolve(value),
    setOpenModal: (fn: () => void) => controller.setOpenModal(fn),
  };
};