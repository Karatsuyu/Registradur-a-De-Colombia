const express = require('express');
const router = express.Router();
const PersonaController = require('../controllers/personaController');
const { body } = require('express-validator');

// Validaciones
const personaValidation = [
  body('nombres').notEmpty().withMessage('Los nombres son requeridos'),
  body('apellidos').notEmpty().withMessage('Los apellidos son requeridos'),
  body('fecha_nacimiento').isDate().withMessage('Fecha de nacimiento inválida'),
  body('sexo').isIn(['Masculino', 'Femenino']).withMessage('Sexo inválido'),
  body('correo').optional().isEmail().withMessage('Correo inválido'),
  body('pais_nacimiento_id').isInt().withMessage('País de nacimiento requerido'),
  body('departamento_nacimiento_id').isInt().withMessage('Departamento de nacimiento requerido'),
  body('ciudad_nacimiento_id').isInt().withMessage('Ciudad de nacimiento requerida'),
  body('pais_residencia_id').isInt().withMessage('País de residencia requerido'),
  body('departamento_residencia_id').isInt().withMessage('Departamento de residencia requerido'),
  body('ciudad_residencia_id').isInt().withMessage('Ciudad de residencia requerida')
];

// Rutas
router.post('/', personaValidation, PersonaController.create);
router.get('/', PersonaController.getAll);
router.get('/search', PersonaController.search);
router.get('/:id', PersonaController.getById);
router.put('/:id', personaValidation, PersonaController.update);
router.delete('/:id', PersonaController.delete);

module.exports = router;
