import frappe
from frappe.utils.oauth import get_oauth2_authorize_url

# Name of the Social Login Key on THIS (HRMS/CRM) site that points to books.tareqix.com
PROVIDER = "books"
LANDING = "/app"


@frappe.whitelist(allow_guest=True)
def sso_books():
    """Open from the Books sidebar. Signed-in users go straight in; everyone else
    is sent into the Books OAuth flow (Books skips the consent screen)."""
    if frappe.session.user and frappe.session.user != "Guest":
        location = LANDING
    else:
        location = get_oauth2_authorize_url(PROVIDER, LANDING)

    frappe.local.response["type"] = "redirect"
    frappe.local.response["location"] = location