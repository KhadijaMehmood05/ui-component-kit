/* =========================
   BUTTON COMPONENT
========================= */

function createButton({ text, variant = "primary", onClick }) {
    const button = document.createElement("button");

    button.textContent = text;
    button.className = `btn btn-${variant}`;

    if (onClick) {
        button.addEventListener("click", onClick);
    }

    return button;
}


/* =========================
   BUTTON DEMO
========================= */

const buttonDemo = document.getElementById("button-demo");

const primaryButton = createButton({
    text: "Primary",
    variant: "primary",
    onClick: () => {
        alert("Primary button clicked!");
    }
});

const secondaryButton = createButton({
    text: "Secondary",
    variant: "secondary",
    onClick: () => {
        alert("Secondary button clicked!");
    }
});

const successButton = createButton({
    text: "Success",
    variant: "success",
    onClick: () => {
        alert("Success button clicked!");
    }
});

const dangerButton = createButton({
    text: "Delete",
    variant: "danger",
    onClick: () => {
        alert("Delete button clicked!");
    }
});

buttonDemo.append(
    primaryButton,
    secondaryButton,
    successButton,
    dangerButton
);


/* =========================
   CARD COMPONENT
========================= */

function createCard({ title, description }) {
    const card = document.createElement("div");

    card.className = "card";

    card.innerHTML = `
        <div class="card-content">
            <h3>${title}</h3>
            <p>${description}</p>
        </div>
    `;

    return card;
}


/* =========================
   CARD DEMO
========================= */

const cardDemo = document.getElementById("card-demo");

const card1 = createCard({
    title: "Web Development",
    description: "Build modern and responsive websites."
});

const card2 = createCard({
    title: "JavaScript",
    description: "Create interactive web applications."
});

const card3 = createCard({
    title: "UI Design",
    description: "Design clean and user-friendly interfaces."
});

cardDemo.append(
    card1,
    card2,
    card3
);
/* =========================
   MODAL COMPONENT
========================= */

function createModal({ title, content }) {
    const overlay = document.createElement("div");
    overlay.className = "modal-overlay";

    const modal = document.createElement("div");
    modal.className = "modal";

    modal.innerHTML = `
        <h3>${title}</h3>
        <p>${content}</p>
        <button class="modal-close">Close</button>
    `;

    overlay.appendChild(modal);

    const closeButton = modal.querySelector(".modal-close");

    closeButton.addEventListener("click", () => {
        overlay.remove();
    });

    overlay.addEventListener("click", (event) => {
        if (event.target === overlay) {
            overlay.remove();
        }
    });

    return overlay;
}
/* =========================
   MODAL DEMO
========================= */

const modalDemo = document.getElementById("modal-demo");

const welcomeModalButton = createButton({
    text: "Welcome Modal",
    variant: "primary",
    onClick: () => {
        const modal = createModal({
            title: "Welcome!",
            content: "Welcome to our reusable UI component kit."
        });

        document.getElementById("modal-container").appendChild(modal);
    }
});

const aboutModalButton = createButton({
    text: "About Modal",
    variant: "secondary",
    onClick: () => {
        const modal = createModal({
            title: "About This Project",
            content: "This project demonstrates reusable components using vanilla JavaScript."
        });

        document.getElementById("modal-container").appendChild(modal);
    }
});

const infoModalButton = createButton({
    text: "Info Modal",
    variant: "success",
    onClick: () => {
        const modal = createModal({
            title: "Component Thinking",
            content: "Each component is created once and reused with different inputs."
        });

        document.getElementById("modal-container").appendChild(modal);
    }
});

modalDemo.append(
    welcomeModalButton,
    aboutModalButton,
    infoModalButton
);
/* =========================
   TOAST COMPONENT
========================= */

function createToast({ message, type = "info", duration = 3000 }) {
    const toast = document.createElement("div");

    toast.className = `toast toast-${type}`;
    toast.textContent = message;

    const toastContainer = document.getElementById("toast-container");

    toastContainer.appendChild(toast);

    setTimeout(() => {
        toast.remove();
    }, duration);
}
/* =========================
   TOAST DEMO
========================= */

const toastDemo = document.getElementById("toast-demo");

const successToastButton = createButton({
    text: "Success Toast",
    variant: "success",
    onClick: () => {
        createToast({
            message: "Successfully completed!",
            type: "success"
        });
    }
});

const errorToastButton = createButton({
    text: "Error Toast",
    variant: "danger",
    onClick: () => {
        createToast({
            message: "Something went wrong!",
            type: "error"
        });
    }
});

const infoToastButton = createButton({
    text: "Info Toast",
    variant: "primary",
    onClick: () => {
        createToast({
            message: "Here is some information.",
            type: "info"
        });
    }
});

toastDemo.append(
    successToastButton,
    errorToastButton,
    infoToastButton
);