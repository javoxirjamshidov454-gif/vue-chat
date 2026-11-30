// Xabar yuborilgan vaqt: "12:41"
export function nowTime(date = new Date()) {
  return date.toLocaleTimeString('ru-RU', { hour: '2-digit', minute: '2-digit' })
}
