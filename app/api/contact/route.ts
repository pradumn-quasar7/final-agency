import { NextRequest, NextResponse } from "next/server";
import { saveLead } from "@/lib/db";
import nodemailer from "nodemailer";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { name, email, instagram_handle, message } = body;

    // Validation
    if (!name || !email) {
      return NextResponse.json(
        { error: "Name and email are required" },
        { status: 400 }
      );
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { error: "Invalid email format" },
        { status: 400 }
      );
    }

    // Save to database
    const lead = saveLead({ name, email, instagram_handle, message });

    // Send email notification (optional — configure env vars)
    if (process.env.EMAIL_USER && process.env.EMAIL_PASS) {
      try {
        const transporter = nodemailer.createTransport({
          service: "gmail",
          auth: {
            user: process.env.EMAIL_USER,
            pass: process.env.EMAIL_PASS,
          },
        });

        await transporter.sendMail({
          from: process.env.EMAIL_USER,
          to: "tribehunt421@gmail.com",
          subject: `🔥 New Lead from TribeHunt: ${name}`,
          html: `
            <div style="font-family: Inter, sans-serif; background: #0B0B0B; color: #F5F5F5; padding: 32px; border-radius: 12px; max-width: 600px;">
              <div style="border-left: 3px solid #C6A96B; padding-left: 16px; margin-bottom: 24px;">
                <h1 style="color: #C6A96B; margin: 0; font-size: 24px;">New Lead Submission</h1>
                <p style="color: rgba(245,245,245,0.5); margin: 4px 0 0; font-size: 14px;">TribeHunt Website</p>
              </div>
              
              <table style="width: 100%; border-collapse: collapse;">
                <tr>
                  <td style="padding: 12px 0; border-bottom: 1px solid rgba(245,245,245,0.08); color: rgba(245,245,245,0.5); font-size: 13px; width: 140px;">Name</td>
                  <td style="padding: 12px 0; border-bottom: 1px solid rgba(245,245,245,0.08); color: #F5F5F5; font-weight: 500;">${name}</td>
                </tr>
                <tr>
                  <td style="padding: 12px 0; border-bottom: 1px solid rgba(245,245,245,0.08); color: rgba(245,245,245,0.5); font-size: 13px;">Email</td>
                  <td style="padding: 12px 0; border-bottom: 1px solid rgba(245,245,245,0.08); color: #F5F5F5;">${email}</td>
                </tr>
                ${instagram_handle ? `
                <tr>
                  <td style="padding: 12px 0; border-bottom: 1px solid rgba(245,245,245,0.08); color: rgba(245,245,245,0.5); font-size: 13px;">Instagram</td>
                  <td style="padding: 12px 0; border-bottom: 1px solid rgba(245,245,245,0.08); color: #C6A96B;">@${instagram_handle}</td>
                </tr>
                ` : ""}
                ${message ? `
                <tr>
                  <td style="padding: 12px 0; color: rgba(245,245,245,0.5); font-size: 13px; vertical-align: top;">Message</td>
                  <td style="padding: 12px 0; color: #F5F5F5;">${message}</td>
                </tr>
                ` : ""}
              </table>
              
              <div style="margin-top: 24px; padding: 16px; background: rgba(198,169,107,0.08); border-radius: 8px; border: 1px solid rgba(198,169,107,0.2);">
                <p style="margin: 0; color: #C6A96B; font-size: 13px;">Lead ID: #${lead.id} · Submitted via TribeHunt Website</p>
              </div>
            </div>
          `,
        });
      } catch (emailError) {
        // Email failure is non-critical
        console.error("Email send failed:", emailError);
      }
    }

    return NextResponse.json(
      { success: true, message: "Your application has been received!", id: lead.id },
      { status: 201 }
    );
  } catch (error) {
    console.error("Contact API error:", error);
    return NextResponse.json(
      { error: "Internal server error. Please try again." },
      { status: 500 }
    );
  }
}
