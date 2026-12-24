'use server'

import { createContactSchema, getContactValidationCopy, type contactSchemaType } from '@/schemas/contact.schema'

export async function getContacts(values: contactSchemaType, locale: string = 'vi') {
  const schema = createContactSchema(locale)
  const copy = getContactValidationCopy(locale)
  const parsed = schema.safeParse(values)

  if (!parsed.success) {
    return {
      success: false,
      messages: copy.formInvalid,
      zodErrors: parsed.error.flatten().fieldErrors
    }
  }

  return {
    success: true,
    data: parsed.data,
    messages: copy.formSuccess
  }
}
