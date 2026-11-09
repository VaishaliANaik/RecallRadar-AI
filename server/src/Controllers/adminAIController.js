import pool from "../config/db.js";
import ai from "../config/gemini.js";

export const generateAdminInsights = async (req, res) => {
  try {
    // 1. Fetch batch statistics
    const [batchStats] = await pool.query(`
      SELECT
        COUNT(*) AS totalBatches,
        SUM(status = 'approved') AS approved,
        SUM(status = 'pending_inspection') AS pendingInspection,
        SUM(status = 'rejected') AS rejected,
        SUM(status = 'recalled') AS recalled
      FROM batches
    `);

    // 2. Fetch return request statistics
    const [returnStats] = await pool.query(`
      SELECT
        COUNT(*) AS totalReturns,
        SUM(status = 'pending') AS pending,
        SUM(status = 'approved') AS approved,
        SUM(status = 'rejected') AS rejected,
        SUM(status = 'completed') AS completed
      FROM return_requests
    `);

    // 3. Fetch expiring batches
    const [expiringBatches] = await pool.query(`
      SELECT
        b.batch_number,
        p.name AS product_name,
        b.expiry_date,
        b.quantity
      FROM batches b
      JOIN products p ON b.product_id = p.product_id
      WHERE b.expiry_date >= CURDATE()
        AND b.expiry_date <= DATE_ADD(CURDATE(), INTERVAL 30 DAY)
        AND b.status = 'approved'
      ORDER BY b.expiry_date ASC
      LIMIT 10
    `);

    // 4. Fetch recent recalled batches
    const [recalledBatches] = await pool.query(`
      SELECT
        b.batch_number,
        p.name AS product_name,
        b.quantity
      FROM batches b
      JOIN products p ON b.product_id = p.product_id
      WHERE b.status = 'recalled'
      ORDER BY b.updated_at DESC
      LIMIT 10
    `);

    // 5. Prepare data for Gemini
    const operationalData = {
      batches: batchStats[0],
      returns: returnStats[0],
      expiringBatches,
      recalledBatches,
    };

    // 6. Ask Gemini to analyze the data
    const prompt = `
      You are an AI operations analyst for RecallRadar,
      a product traceability and product recall management system.

      Analyze the following operational data:

      ${JSON.stringify(operationalData, null, 2)}

      Generate an admin dashboard report containing:

      1. Overall operational summary.
      2. Important risks that need attention.
      3. Pending actions for the admin.
      4. Expiry-related observations.
      5. Three practical recommendations.

      Rules:
      - Use only the provided data.
      - Never invent numbers or facts.
      - If information is insufficient, mention it.
      - Prioritize recalled and rejected batches.
      - Keep the response concise and easy to understand.
      - Use clear headings and bullet points.
    `;

    const response = await ai.models.generateContent({
      model: "gemini-3.8-flash",
      contents: prompt,
    });

    
    return res.status(200).json({
      success: true,
      message: "AI insights generated successfully",
      data: {
        insights: response.text,
        generatedAt: new Date(),
      },
    });

  } catch (error) {
    console.error("ADMIN AI INSIGHTS ERROR:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to generate AI insights",
    });
  }
};