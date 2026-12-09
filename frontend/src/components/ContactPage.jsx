import { useState } from "react";

const contactDetails = [
    {
        title: "Email",
        lines: ["events@campuspulse.edu"],
        icon: (
            <>
                <path d="M4 4h16v16H4z" opacity="0" />
                <path d="M22 6l-10 7L2 6" />
                <path d="M2 6h20v12H2z" />
            </>
        ),
    },
    {
        title: "Phone",
        lines: ["+91 98765 43210"],
        icon: (
            <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72c.13.96.36 1.9.68 2.81a2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.91.32 1.85.55 2.81.68A2 2 0 0122 16.92z" />
        ),
    },
    {
        title: "Location",
        lines: ["Student Activity Cell", "Block C, Ground Floor"],
        icon: (
            <>
                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z" />
                <circle cx="12" cy="10" r="3" />
            </>
        ),
    },
    {
        title: "Office Hours",
        lines: ["Mon–Fri, 9 AM – 5 PM"],
        icon: (
            <>
                <circle cx="12" cy="12" r="10" />
                <path d="M12 6v6l4 2" />
            </>
        ),
    },
];

function saveContactMessage(data) {
    return new Promise((resolve, reject) => {
        window.setTimeout(() => {
            if (data.message.length < 10) {
                reject(new Error("Message is too short. Please write at least 10 characters."));
                return;
            }

            try {
                const messages = JSON.parse(localStorage.getItem("cp_messages") ?? "[]");
                const receipt = { id: `MSG-${Date.now()}`, ...data };

                localStorage.setItem("cp_messages", JSON.stringify([...messages, receipt]));
                resolve(receipt);
            } catch {
                reject(new Error("Could not save your message. Please try again."));
            }
        }, 1200);
    });
}

export default function ContactPage() {
    const [isSending, setIsSending] = useState(false);
    const [status, setStatus] = useState({ type: "", text: "" });

    async function handleSubmit(event) {
        event.preventDefault();
        if (isSending) return;

        const form = event.currentTarget;
        const fields = new FormData(form);
        const data = {
            name: String(fields.get("name") ?? "").trim(),
            email: String(fields.get("email") ?? "").trim(),
            subject: String(fields.get("subject") ?? "").trim(),
            message: String(fields.get("message") ?? "").trim(),
        };

        setIsSending(true);
        setStatus({ type: "info", text: "Sending your message…" });

        try {
            const receipt = await saveContactMessage(data);
            form.reset();
            setStatus({
                type: "success",
                text: `Message sent! Your reference is ${receipt.id}.`,
            });
        } catch (error) {
            setStatus({ type: "error", text: error.message });
        } finally {
            setIsSending(false);
        }
    }

    return (
        <main className="grid-bg">
            <header className="contact-hero">
                <span className="section-label">Get In Touch</span>
                <h1 className="contact-hero-heading">
                    Questions? We're<br />Listening.
                </h1>
                <p className="contact-hero-sub">
                    Whether it's about an event, a club, or something on the portal itself
                    — reach out and we'll get back to you.
                </p>
            </header>

            <section className="contact-section">
                <div className="contact-info">
                    {contactDetails.map(({ title, lines, icon }) => (
                        <div className="contact-info-block" key={title}>
                            <span className="contact-icon">
                                <svg
                                    width="20"
                                    height="20"
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="2"
                                    aria-hidden="true"
                                >
                                    {icon}
                                </svg>
                            </span>
                            <div>
                                <h3>{title}</h3>
                                <p>
                                    {lines[0]}
                                    {lines[1] && <><br />{lines[1]}</>}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="contact-form-card">
                    <h2>Send us a message</h2>
                    <form className="contact-page-form" onSubmit={handleSubmit}>
                        <div className="form-row">
                            <div className="form-group">
                                <label htmlFor="name">Your Name</label>
                                <input type="text" id="name" name="name" placeholder="Enter your name" required />
                            </div>
                            <div className="form-group">
                                <label htmlFor="email">Your Email</label>
                                <input type="email" id="email" name="email" placeholder="you@college.edu" required />
                            </div>
                        </div>

                        <div className="form-group">
                            <label htmlFor="subject">Subject</label>
                            <input type="text" id="subject" name="subject" placeholder="What's this about?" required />
                        </div>

                        <div className="form-group">
                            <label htmlFor="message">Message</label>
                            <textarea id="message" name="message" rows={5} placeholder="Tell us more..." required />
                        </div>

                        <button type="submit" className="btn-pill auth-submit" disabled={isSending}>
                            <svg className="btn-star" width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                                <path d="M12 2l2.4 7.4H22l-6.2 4.5 2.4 7.4L12 16.8l-6.2 4.6L8.17 14 2 9.4h7.6z" />
                            </svg>
                            Send Message
                        </button>

                        <p className={`form-status ${status.type}`} role="status">
                            {status.text}
                        </p>
                    </form>
                </div>
            </section>
        </main>
    );
}