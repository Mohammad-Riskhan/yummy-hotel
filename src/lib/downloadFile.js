export const downloadFile = (blob, fileName) => {
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = fileName
  link.click()
  // Later, because the browser reads the file after the click.
  setTimeout(() => URL.revokeObjectURL(url), 10_000)
}
