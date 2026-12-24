import { z } from 'zod'
import viMessages from '../../messages/vi.json'
import enMessages from '../../messages/en.json'

export interface ContactValidationCopy {
  nameMin: string
  emailInvalid: string
  messageMin: string
  formInvalid: string
  formSuccess: string
}

export function getContactValidationCopy(locale: string = 'vi'): ContactValidationCopy {
  return locale === 'en' ? enMessages.Contact.validation : viMessages.Contact.validation
}

export function createContactSchema(locale: string = 'vi') {
  const v = getContactValidationCopy(locale)

  return z.object({
    name: z.string().trim().min(2, v.nameMin),
    email: z.string().trim().email(v.emailInvalid),
    messages: z.string().trim().min(10, v.messageMin)
  })
}

export const contactSchema = createContactSchema('vi')

export type contactSchemaType = z.infer<typeof contactSchema>
