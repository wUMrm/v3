export type Member = {
  handle: string
  role?: string
}

export const activeMembers: Member[] = []
export const retiredMembers: Member[] = []

export const JOIN_FORM_URL = 'https://e7mpau65.forms.app/my-fabulous-form'
