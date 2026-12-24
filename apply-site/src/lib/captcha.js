const CAPTCHA_CHARS = 'abcdefghjkmnpqrstuvwxyz23456789ABCDEFGHJKLMNPQRSTUVWXYZ'

export function createCaptchaCode(length = 6) {
  let result = ''
  for (let i = 0; i < length; i++) {
    result += CAPTCHA_CHARS[Math.floor(Math.random() * CAPTCHA_CHARS.length)]
  }
  return result
}
