const express = require('express');
const Person = require('../models/Person');
const { auth } = require('../middleware/auth');

const router = express.Router();

// Obtener todas las personas
router.get('/', auth, async (req, res) => {
  try {
    const persons = await Person.find().populate('createdBy', 'name email');
    res.json(persons);
  } catch (error) {
    console.error('Error obteniendo personas:', error);
    res.status(500).json({ message: 'Error del servidor' });
  }
});

// Crear nueva persona
router.post('/', auth, async (req, res) => {
  try {
    const { name, email, phone, department, position } = req.body;

    // Validaciones
    if (!name || !email || !phone || !department || !position) {
      return res.status(400).json({ message: 'Todos los campos son requeridos' });
    }

    const person = new Person({
      name,
      email,
      phone,
      department,
      position,
      createdBy: req.user._id
    });

    await person.save();
    await person.populate('createdBy', 'name email');
    
    res.status(201).json(person);
  } catch (error) {
    console.error('Error creando persona:', error);
    res.status(500).json({ message: 'Error del servidor' });
  }
});

// Actualizar persona
router.put('/:id', auth, async (req, res) => {
  try {
    const person = await Person.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    ).populate('createdBy', 'name email');

    if (!person) {
      return res.status(404).json({ message: 'Persona no encontrada' });
    }

    res.json(person);
  } catch (error) {
    console.error('Error actualizando persona:', error);
    res.status(500).json({ message: 'Error del servidor' });
  }
});

// Eliminar persona
router.delete('/:id', auth, async (req, res) => {
  try {
    const person = await Person.findByIdAndDelete(req.params.id);

    if (!person) {
      return res.status(404).json({ message: 'Persona no encontrada' });
    }

    res.json({ message: 'Persona eliminada correctamente' });
  } catch (error) {
    console.error('Error eliminando persona:', error);
    res.status(500).json({ message: 'Error del servidor' });
  }
});

module.exports = router;