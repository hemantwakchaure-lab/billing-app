module.exports = cds.service.impl(async function () {

  this.on('getInsights', async () => {

    const db = await cds.connect.to('db')

    const data = await db.run(
      SELECT.from('BillingRecords')
    )

    const overdue = data.filter(d => d.status === 'OVERDUE')

    const total = overdue.reduce((sum, r) => sum + r.amount, 0)

    return {
      totalOverdue: total,
      count: overdue.length
    }
  })
})