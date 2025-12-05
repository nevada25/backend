export const getStatus = (req, res) => {
  res.json({
    status: 'ok',
    message: 'Backend funcionando correctamente'
  })
}
