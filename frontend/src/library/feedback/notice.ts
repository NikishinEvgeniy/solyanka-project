import { createContext } from 'react'

export const NoticeContext = createContext({
  noticeId: 0,
  message: '',
  notify: (_message: string) => { void _message },
})
