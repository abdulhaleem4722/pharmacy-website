const express = require('express');
const Medicine = require('../models/Medicine');
const { verifyToken, isAdmin } = require('../middleware/authMiddleware');

const router = express.Router();

// CREATE — naya medicine add karna
router.post('/', async (req, res) => {
  try {
    const { name, description, price, category, stock, image, requiresPrescription } = req.body;

    if (!name || !description || !price || !category) {
      return res.status(400).json({ error: 'Zaroori fields khaali hain' });
    }

    const newMedicine = new Medicine({
      name, description, price, category, stock, image, requiresPrescription
    });

    await newMedicine.save();
    res.status(201).json({ message: 'Medicine add ho gayi!', medicine: newMedicine });

  } catch (error) {
    console.log(error);
    res.status(500).json({ error: 'Server mein masla hua' });
  }
});

// READ — sab medicines dekhna
router.get('/', async (req, res) => {
  try {
    const medicines = await Medicine.find();
    res.status(200).json(medicines);
  } catch (error) {
    res.status(500).json({ error: 'Server mein masla hua' });
  }
});

// READ — ek specific medicine dekhna
router.get('/:id', async (req, res) => {
  try {
    const medicine = await Medicine.findById(req.params.id);
    if (!medicine) {
      return res.status(404).json({ error: 'Medicine nahi mili' });
    }
    res.status(200).json(medicine);
  } catch (error) {
    res.status(500).json({ error: 'Server mein masla hua' });
  }
});

// UPDATE — medicine edit karna
router.put('/:id', async (req, res) => {
  try {
    const updatedMedicine = await Medicine.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!updatedMedicine) {
      return res.status(404).json({ error: 'Medicine nahi mili' });
    }
    res.status(200).json({ message: 'Medicine update ho gayi!', medicine: updatedMedicine });
  } catch (error) {
    res.status(500).json({ error: 'Server mein masla hua' });
  }
});

// DELETE — medicine delete karna
router.delete('/:id', async (req, res) => {
  try {
    const deletedMedicine = await Medicine.findByIdAndDelete(req.params.id);
    if (!deletedMedicine) {
      return res.status(404).json({ error: 'Medicine nahi mili' });
    }
    res.status(200).json({ message: 'Medicine delete ho gayi!' });
  } catch (error) {
    res.status(500).json({ error: 'Server mein masla hua' });
  }
});

module.exports = router;