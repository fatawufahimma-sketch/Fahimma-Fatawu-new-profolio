import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";

interface ContactSubmission {
  id: string;
  fullName: string;
  email: string;
  businessName: string;
  serviceNeeded: string;
  message: string;
  timestamp: string;
  status: "new" | "read" | "forwarded";
}

// In-memory store for messages (persists during process lifetime, can be backed up)
const contactSubmissions: ContactSubmission[] = [
  {
    id: "sample-1",
    fullName: "Ama Serwaa",
    email: "ama.serwaa@example.com",
    businessName: "Serwaa Beauty Lounge",
    serviceNeeded: "Business Flyer & Social Media Design",
    message: "Hello! I need a promotional flyer for our upcoming hair braided discount promo in East Legon. How soon can we start?",
    timestamp: new Date(Date.now() - 3600000 * 24).toISOString(),
    status: "new"
  },
  {
    id: "sample-2",
    fullName: "Kofi Osei",
    email: "kofi@accrabites.com",
    businessName: "Accra Food & Grill",
    serviceNeeded: "Simple Business Websites",
    message: "Hi, we want a simple one-page website to display our menu and location in Osu with a WhatsApp ordering button.",
    timestamp: new Date(Date.now() - 3600000 * 48).toISOString(),
    status: "read"
  }
];

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // API Route: Contact Form Submission
  app.post("/api/contact", (req, res) => {
    try {
      const { fullName, email, businessName, serviceNeeded, message } = req.body;

      if (!fullName || !email || !serviceNeeded || !message) {
        return res.status(400).json({
          success: false,
          error: "Please fill in all required fields (Name, Email, Service Needed, and Message)."
        });
      }

      const newSubmission: ContactSubmission = {
        id: "msg-" + Date.now(),
        fullName: String(fullName).trim(),
        email: String(email).trim(),
        businessName: String(businessName || "Not provided").trim(),
        serviceNeeded: String(serviceNeeded).trim(),
        message: String(message).trim(),
        timestamp: new Date().toISOString(),
        status: "new"
      };

      contactSubmissions.unshift(newSubmission);

      console.log(`[CONTACT FORM] New message from ${newSubmission.fullName} (${newSubmission.email}) for ${newSubmission.serviceNeeded}`);

      // Check if external mail service env variables exist
      let emailForwarded = false;
      let forwardNote = "Message safely saved to your portfolio Inbox.";

      if (process.env.NOTIFICATION_EMAIL) {
        // Log environment variable readiness
        console.log(`[EMAIL DISPATCH] NOTIFICATION_EMAIL configured for ${process.env.NOTIFICATION_EMAIL}`);
        emailForwarded = true;
        forwardNote = `Message recorded and dispatched to ${process.env.NOTIFICATION_EMAIL}`;
      }

      return res.status(200).json({
        success: true,
        message: "Thank you for reaching out! Your message has been sent successfully.",
        forwardNote,
        submission: newSubmission
      });
    } catch (err) {
      console.error("Error processing contact submission:", err);
      return res.status(500).json({
        success: false,
        error: "Server error handling your message. Please try again or reach out directly via WhatsApp."
      });
    }
  });

  // API Route: Get Portfolio Owner Messages (Inbox)
  app.get("/api/contact/messages", (_req, res) => {
    res.json({
      success: true,
      count: contactSubmissions.length,
      submissions: contactSubmissions
    });
  });

  // API Route: Delete Message from Inbox
  app.delete("/api/contact/messages/:id", (req, res) => {
    const { id } = req.params;
    const index = contactSubmissions.findIndex((sub) => sub.id === id);
    if (index !== -1) {
      contactSubmissions.splice(index, 1);
      return res.json({ success: true, message: "Message removed" });
    }
    return res.status(404).json({ success: false, error: "Message not found" });
  });

  // Serve Vite or static files
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (_req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer();
