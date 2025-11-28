import express from 'express'
import { billingSummary, recordUsage, totalUsage } from '../controllers/usage.controller.js'

const router = express.Router()

router.post('/usage', recordUsage)

router.get('/users/:id/current-usage', totalUsage)

router.get('/users/:id/billing-summary', billingSummary)

export default router