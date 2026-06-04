import { Button, Modal, Spinner } from '@heroui/react';
import { motion } from 'framer-motion';
import type { ReactNode } from 'react';

interface SpinnerProps {
  fullscreen?: boolean;
  size?: 'sm' | 'md' | 'lg';
}

export function LoadingSpinner({ fullscreen = false, size = 'md' }: SpinnerProps) {
  const spinner = <Spinner size={size} />;

  if (!fullscreen) return spinner;

  return <div className="fixed inset-0 z-50 grid place-items-center bg-zinc-950">{spinner}</div>;
}

interface ModalProps {
  open: boolean;
  title: string;
  onClose: () => void;
  children: ReactNode;
  width?: 'xs' | 'sm' | 'md' | 'lg' | 'cover' | 'full'; 
}

export function ModalComponent({ open, title, onClose, children, width = 'md' }: ModalProps) {
  return (
    <Modal> 
      <Modal.Backdrop isOpen={open} onOpenChange={(isOpen) => !isOpen && onClose()} variant="opaque" className="bg-black/50">
        <Modal.Container size={width}>
          <Modal.Dialog className="border border-zinc-800 bg-zinc-950 text-zinc-100">
            <Modal.CloseTrigger />
            
            <Modal.Header className="border-b border-zinc-800 text-xs font-semibold uppercase tracking-wider text-zinc-300">
              <Modal.Heading>{title}</Modal.Heading>
            </Modal.Header>
            
            <Modal.Body className="py-5">
              {children}
            </Modal.Body>
          </Modal.Dialog>
        </Modal.Container>
      </Modal.Backdrop>
    </Modal>
  );
}

export function EmptyState({ message = 'Nenhum registro encontrado.' }: { message?: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      className="rounded-2xl border border-dashed border-zinc-800 bg-zinc-950/60 p-8 text-center text-sm text-zinc-500"
    >
      {message}
    </motion.div>
  );
}

export function ConfirmButton({ children, message, onConfirm, ...props }: React.ComponentProps<typeof Button> & { message: string; onConfirm: () => void | Promise<void> }) {
  return (
    <Button
      {...props}
      onPress={async () => {
        if (window.confirm(message)) await onConfirm();
      }}
    >
      {children}
    </Button>
  );
}