/** The lines of the newest kitchen ticket. Lines sent together have the same time. */
export const getLastTicketLines = (order) => {
  const sent = order.lines.filter((line) => line.status === 'SENT')
  const lastTime = sent.map((line) => line.sentAt).sort().at(-1)
  return sent.filter((line) => line.sentAt === lastTime)
}
