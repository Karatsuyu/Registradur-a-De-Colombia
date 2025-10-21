const express = require('express');
const router = express.Router();
const DocumentoController = require('../controllers/documentoController');
const { body } = require('express-validator');

// Validaciones
const documentoValidation = [
  body('persona_id').isInt().withMessage('ID de persona requerido'),
  body('tipo_documento_id').isInt().withMessage('Tipo de documento requerido'),
  body('numero_documento').notEmpty().withMessage('Número de documento requerido'),
  body('estado_id').isInt().withMessage('Estado del documento requerido'),
  body('fecha_expedicion').optional().isDate().withMessage('Fecha de expedición inválida'),
  body('fecha_vencimiento').optional().isDate().withMessage('Fecha de vencimiento inválida')
];

// Rutas
router.post('/', documentoValidation, DocumentoController.create);
router.get('/persona/:personaId', DocumentoController.getByPersonaId);
router.get('/check/:numeroDocumento', DocumentoController.checkExists);
router.patch('/:id/estado', DocumentoController.updateEstado);
router.delete('/:id', DocumentoController.delete);

module.exports = router;
