import { Router, type IRouter } from "express";
import { SubmitContactBody, SubmitContactResponse } from "@workspace/api-zod";

const router: IRouter = Router();

router.post("/contact", (req, res) => {
  try {
    const body = SubmitContactBody.parse(req.body);
    req.log.info({ name: body.name, email: body.email, service: body.service }, "Contact form submitted");

    const response = SubmitContactResponse.parse({
      success: true,
      message: "Thank you for reaching out! We will get back to you within 24 hours. You can also reach us on WhatsApp at +91 6204077451.",
    });

    res.json(response);
  } catch (err) {
    req.log.error({ err }, "Contact form validation error");
    res.status(400).json({ error: "Invalid request. Please fill in all required fields." });
  }
});

export default router;
