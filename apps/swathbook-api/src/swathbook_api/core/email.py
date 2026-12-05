# Outgoing email through Resend
import logging

import httpx

from swathbook_api.config.auth import AuthConfig

# uvicorn's logger, so messages show in the server output
logger = logging.getLogger("uvicorn.error")


def send_confirmation_code(to: str, code: str, config: AuthConfig) -> None:
    text = (
        f"Your Swathbook confirmation code is {code}\n\n"
        "It expires in an hour. If you didn't sign up, you can ignore this email."
    )
    if not config.resend_api_key:
        if config.log_unsent_emails:
            logger.warning("Email not configured. Message for %s:\n%s", to, text)
        else:
            logger.error("Email not configured: set RESEND_API_KEY")
        return

    # A failure is logged rather than raised: the user can ask for another code
    try:
        httpx.post(
            "https://api.resend.com/emails",
            headers={"Authorization": f"Bearer {config.resend_api_key}"},
            json={
                "from": config.email_from,
                "to": [to],
                "subject": "Confirm your Swathbook account",
                "text": text,
            },
            timeout=10,
        ).raise_for_status()
    except httpx.HTTPError as error:
        logger.error("Could not send confirmation email: %s", error)
