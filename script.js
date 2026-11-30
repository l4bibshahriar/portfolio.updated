// Popup Image Switcher & Handler
document.addEventListener("DOMContentLoaded", () => {
    const modal = document.getElementById("welcome-modal");
    const closeModalBtn = document.getElementById("close-modal");
    const popupImg = document.getElementById("popup-img");

    const images = [
        "https://i.imgur.com/r6CbxCD.jpeg",
        "https://i.imgur.com/hguAkZD.png"
    ];
    let currentImgIdx = 0;

    // Image slideshow interval inside popup
    const imgInterval = setInterval(() => {
        currentImgIdx = (currentImgIdx + 1) % images.length;
        popupImg.style.opacity = 0;
        setTimeout(() => {
            popupImg.src = images[currentImgIdx];
            popupImg.style.opacity = 1;
        }, 300);
    }, 3000);

    closeModalBtn.addEventListener("click", () => {
        modal.style.display = "none";
        clearInterval(imgInterval);
    });

    // Discord Webhook Form Submission
    const form = document.getElementById("webhook-form");
    const submitBtn = document.getElementById("submit-btn");
    const formStatus = document.getElementById("form-status");

    form.addEventListener("submit", async (e) => {
        e.preventDefault();
        
        const name = document.getElementById("sender-name").value;
        const email = document.getElementById("sender-email").value;
        const message = document.getElementById("sender-message").value;
        const now = new Date().toLocaleString();

        const webhookURL = "https://discord.com/api/webhooks/1576945289036562564/K4hIAYjTf_FQBTovncFDsAZ4oDYMkL6rxOfDH8lg2r7A9iji1wnhqDtRZI_ajCmJTYUF";

        const payload = {
            content: "📩 **New Portfolio Contact Form Submission!**",
            embeds: [
                {
                    title: "Message Details",
                    color: 16711680, // Red color embed
                    fields: [
                        { name: "👤 Name", value: name, inline: true },
                        { name: "📧 Email", value: email, inline: true },
                        { name: "💬 Message", value: message },
                        { name: "⏰ Sent At", value: now }
                    ],
                    timestamp: new Date().toISOString()
                }
            ]
        };

        submitBtn.disabled = true;
        submitBtn.textContent = "Sending...";
        formStatus.textContent = "";

        try {
            const response = await fetch(webhookURL, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(payload)
            });

            if (response.ok) {
                formStatus.textContent = "Message sent successfully to Discord!";
                formStatus.style.color = "#4ade80";
                form.reset();
            } else {
                throw new Error("Failed to send message.");
            }
        } catch (error) {
            formStatus.textContent = "Error sending message. Please try again later.";
            formStatus.style.color = "#ef4444";
        } finally {
            submitBtn.disabled = false;
            submitBtn.textContent = "Send message";
        }
    });
});
