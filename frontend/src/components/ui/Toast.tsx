import { Toaster, toast } from 'sonner'


// Install: npm install sonner
export { toast }

export default function ToastProvider() {
  return <Toaster position="top-right" richColors closeButton />
}