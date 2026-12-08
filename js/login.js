"use strict";
const phoneNumberFormEl = document.querySelector(".phone");
const otpFormEl = document.querySelector(".otp");
const phoneNumberInpEl = document.querySelector("#phoneNumber");
const otpInpEl = document.querySelector("#otpCode");
phoneNumberFormEl.addEventListener("submit", async (e) => {
    e.preventDefault();
    try {
        const res = await fetch("https://faradars.org/api/client/v1/auth/otp", {
            method: "POST",
            headers: {
                "content-type": "application/json",
            },
            body: JSON.stringify({
                mobile: phoneNumberInpEl.value,
                digits: 5,
                platforms: "web",
                source: "faradars",
                recaptcha_token: "",
            }),
        });
        if (!res.ok) {
            throw new Error("Failed To fail");
        }
        const data = await res.json();
        console.log(data);
        if (data?.status) {
            alert(data?.message);
            phoneNumberFormEl.classList.remove("active");
            phoneNumberFormEl.classList.add("hidden");
            otpFormEl.classList.remove("invisible", "opacity-0", "translate-y-6");
        } else {
            alert(data?.message);
        }
    } catch (error) {
        alert(error);
    }
});
otpFormEl.addEventListener("submit", async (e) => {
    e.preventDefault();
    try {
        const res = await fetch(
            "https://faradars.org/api/client/v1/auth/otp/validate",
            {
                method: "POST",
                headers: {
                    "content-type": "application/json",
                },
                body: JSON.stringify({
                    username: phoneNumberInpEl.value,
                    code: otpInpEl.value,
                    source: "faradars",
                    device_name: "Website - Chrome",
                    recaptcha_token: "",
                }),
            }
        );
        if (!res.ok) {
            throw new Error("Failed To fail");
        }
        const data = await res.json();
        console.log(data);
        if (data?.status) {
            alert(data?.message);
            otpFormEl.classList.add("hidden");
        } else {
            alert(data?.message);
        }
    } catch (error) {
        alert(error);
    }
});