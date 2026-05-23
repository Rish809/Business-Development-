const express = require('express')
const router = express.Router()

const Lead = require('../models/Lead')

router.get('/', async (req, res) => {
  try {
    const leads = await Lead.find().sort({ createdAt: -1 })
    res.json(leads)
  } catch (error) {
    res.status(500).json(error)
  }
})

router.post('/', async (req, res) => {
  try {
    const lead = await Lead.create(req.body)
    res.json(lead)
  } catch (error) {
    res.status(500).json(error)
  }
})

router.put('/:id', async (req, res) => {
  try {
    const updatedLead = await Lead.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    )

    res.json(updatedLead)
  } catch (error) {
    res.status(500).json(error)
  }
})

router.delete('/:id', async (req, res) => {
  try {
    await Lead.findByIdAndDelete(req.params.id)

    res.json({
      message: 'Lead Deleted',
    })
  } catch (error) {
    res.status(500).json(error)
  }
})

module.exports = router
