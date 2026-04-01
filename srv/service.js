const cds = require('@sap/cds')
const OpenAI = require('openai')

module.exports = cds.service.impl(async function () {

 const db = await cds.connect.to('db')

  // 👉 Initialize OpenAI (PUT YOUR KEY)
  const openai = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY
  })


  // =========================================
  // 1. Total Overdue Amount
  // =========================================
  this.on('getTotalOverdueAmount', async () => {

    const data = await db.run(
      SELECT.from('billing.BillingRecords')
    )

    let total = 0
    const today = new Date()

    data.forEach(r => {
      if (new Date(r.DueDate) < today && r.Status !== 'Paid') {
        total += Number(r.Amount)
      }
    })

    return total
  })


  // =========================================
  // 2. Count Overdue Invoices
  // =========================================
  this.on('getOverdueCount', async () => {

    const data = await db.run(
      SELECT.from('billing.BillingRecords')
    )

    const today = new Date()

    return data.filter(r =>
      new Date(r.DueDate) < today && r.Status !== 'Paid'
    ).length
  })


  // =========================================
  // 3. Top Customers
  // =========================================
  this.on('getTopCustomers', async () => {

    const data = await db.run(
      SELECT.from('billing.BillingRecords')
    )

    const today = new Date()
    const customerMap = {}

    data.forEach(r => {
      if (new Date(r.DueDate) < today && r.Status !== 'Paid') {

        if (!customerMap[r.CustomerID]) {
          customerMap[r.CustomerID] = {
            CustomerID: r.CustomerID,
            CustomerName: r.CustomerName,
            TotalAmount: 0
          }
        }

        customerMap[r.CustomerID].TotalAmount += Number(r.Amount)
      }
    })

    return Object.values(customerMap)
      .sort((a, b) => b.TotalAmount - a.TotalAmount)
      .slice(0, 5)
  })


  // =========================================
  // 4. AI Insights (Auto Summary)
  // =========================================
  this.on('getInsights', async () => {

    const data = await db.run(
      SELECT.from('billing.BillingRecords')
    )

    const summary = data.slice(0, 20)

    const prompt = `
You are a finance AI assistant.

Analyze this billing data:
${JSON.stringify(summary)}

Give:
1. Total overdue risk
2. Top risky customers
3. Key insights
4. Recommendations
`

    const response = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [{ role: "user", content: prompt }]
    })

    return response.choices[0].message.content
  })


  // =========================================
  // 5. AI Chat (Joule-style)
  // =========================================
  this.on('askAI', async (req) => {

    const userQuery = req.data.query

    const data = await db.run(
      SELECT.from('billing.BillingRecords')
    )

    const prompt = `
You are an AI billing assistant.

User question:
${userQuery}

Billing data:
${JSON.stringify(data.slice(0, 20))}

Answer clearly with insights.
`

    const response = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [{ role: "user", content: prompt }]
    })

    return response.choices[0].message.content
  })

})