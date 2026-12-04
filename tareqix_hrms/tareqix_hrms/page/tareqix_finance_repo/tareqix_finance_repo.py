# Tareqix Finance Report — Page (server side)
# Path: apps/tareqix_hrms/tareqix_hrms/tareqix_hrms/page/tareqix_finance_repo/tareqix_finance_repo.py
# Edit one SECTION at a time and share only that section when you need changes.

import frappe
import requests
from frappe.utils import flt, formatdate


# ==================================================================
# SECTION 1 — CONFIG  (read from site_config.json / Frappe Cloud "Config")
#   project_report_endpoint : full URL
#   project_report_token    : header value, e.g.  token API_KEY:API_SECRET
#   project_report_method   : optional, GET (default) or POST
# ==================================================================
ALLOWED_ROLES = ["System Manager", "Accounts Manager"]


def _get_config():
    endpoint = frappe.conf.get("project_report_endpoint")
    token = (frappe.conf.get("project_report_token") or "").strip()
    method = (frappe.conf.get("project_report_method") or "GET").upper()
    if not endpoint or not token:
        frappe.throw("Set project_report_endpoint and project_report_token in site config")
    # tolerate a value saved as "Authorization token key:secret"
    if token.lower().startswith("authorization"):
        token = token.split(None, 1)[1].lstrip(": ").strip()
    return endpoint, token, method


# ==================================================================
# SECTION 2 — FETCH PROJECT DATA FROM THE ENDPOINT
# ==================================================================
def _fetch_projects():
    endpoint, token, method = _get_config()
    try:
        resp = requests.request(
            method, endpoint,
            headers={"Authorization": token, "Accept": "application/json"},
            timeout=60,
        )
        resp.raise_for_status()
        body = resp.json()
    except Exception as e:
        frappe.log_error(frappe.get_traceback(), "Tareqix Finance Report - endpoint error")
        frappe.throw(f"Endpoint call failed: {e}")
    inner = body.get("message", body) if isinstance(body, dict) else {}
    return inner.get("data") or []


# ==================================================================
# SECTION 3 — NORMALIZE (endpoint JSON -> shape used by the JS)
#   exp = [name, date, amount, category]   inv = [name, date, amount, customer]
#   jv  = [name, date, amount]
# ==================================================================
def _normalize(projects):
    rows = []
    for p in projects:
        rows.append({
            "id": p.get("project"),
            "name": p.get("project_name"),
            "exp": [[i["name"], str(i["posting_date"]), flt(i["amount"]), i.get("expense_category") or ""]
                    for i in (p.get("expenses") or {}).get("items", [])],
            "inv": [[i["name"], str(i["posting_date"]), flt(i["amount"]), i.get("customer") or ""]
                    for i in (p.get("salesinvoice") or {}).get("items", [])],
            "jv": [[i["name"], str(i["posting_date"]), flt(i["amount"])]
                   for i in (p.get("journal") or {}).get("items", [])],
        })
    rows.sort(key=lambda r: -sum(i[2] for i in r["inv"]))
    return rows


# ==================================================================
# SECTION 4 — SUBMITTED SALARY SLIPS (this site, docstatus = 1)
#   sal = [slip, employee, period, gross, deductions]
# ==================================================================
def _get_salary_slips():
    slips = frappe.get_all(
        "Salary Slip",
        filters={"docstatus": 1},
        fields=["name", "employee_name", "start_date", "gross_pay", "total_deduction"],
        order_by="start_date desc",
        limit_page_length=0,
    )
    return [[s.name, s.employee_name, formatdate(s.start_date, "MMM yyyy"),
             flt(s.gross_pay), flt(s.total_deduction)] for s in slips]


# ==================================================================
# SECTION 5 — WHITELISTED API (called by the page JS and its Refresh button)
# ==================================================================
@frappe.whitelist()
def get_report():
    frappe.only_for(ALLOWED_ROLES)
    return {"data": _normalize(_fetch_projects()), "sal": _get_salary_slips()}


























# # Tareqix Finance Report — Page (server side)
# # Path: apps/tareqix_hrms/tareqix_hrms/tareqix_hrms/page/tareqix_finance_repo/tareqix_finance_repo.py
# # Edit one SECTION at a time and share only that section when you need changes.

# import frappe
# import requests
# from frappe.utils import flt, formatdate


# # ==================================================================
# # SECTION 1 — CONFIG  (read from site_config.json / Frappe Cloud "Config")
# #   project_report_endpoint : full URL
# #   project_report_token    : header value, e.g.  token API_KEY:API_SECRET
# #   project_report_method   : optional, GET (default) or POST
# # ==================================================================
# ALLOWED_ROLES = ["System Manager", "Accounts Manager"]
# SALARY_SLIP_CUSTOMER_FIELD = "custom_customer"   # Salary Slip custom Link field (Customer)


# def _get_config():
#     endpoint = frappe.conf.get("project_report_endpoint")
#     token = (frappe.conf.get("project_report_token") or "").strip()
#     method = (frappe.conf.get("project_report_method") or "GET").upper()
#     if not endpoint or not token:
#         frappe.throw("Set project_report_endpoint and project_report_token in site config")
#     # tolerate a value saved as "Authorization token key:secret"
#     if token.lower().startswith("authorization"):
#         token = token.split(None, 1)[1].lstrip(": ").strip()
#     return endpoint, token, method


# # ==================================================================
# # SECTION 2 — FETCH PROJECT DATA FROM THE ENDPOINT
# # ==================================================================
# def _fetch_projects():
#     endpoint, token, method = _get_config()
#     try:
#         resp = requests.request(
#             method, endpoint,
#             headers={"Authorization": token, "Accept": "application/json"},
#             timeout=60,
#         )
#         resp.raise_for_status()
#         body = resp.json()
#     except Exception as e:
#         frappe.log_error(frappe.get_traceback(), "Tareqix Finance Report - endpoint error")
#         frappe.throw(f"Endpoint call failed: {e}")
#     inner = body.get("message", body) if isinstance(body, dict) else {}
#     return inner.get("data") or []


# # ==================================================================
# # SECTION 3 — NORMALIZE (endpoint JSON -> shape used by the JS)
# #   exp = [name, date, amount, category]   inv = [name, date, amount, customer]
# #   jv  = [name, date, amount]
# # ==================================================================
# def _normalize(projects):
#     rows = []
#     for p in projects:
#         rows.append({
#             "id": p.get("project"),
#             "name": p.get("project_name"),
#             "exp": [[i["name"], str(i["posting_date"]), flt(i["amount"]), i.get("expense_category") or ""]
#                     for i in (p.get("expenses") or {}).get("items", [])],
#             "inv": [[i["name"], str(i["posting_date"]), flt(i["amount"]), i.get("customer") or ""]
#                     for i in (p.get("salesinvoice") or {}).get("items", [])],
#             "jv": [[i["name"], str(i["posting_date"]), flt(i["amount"])]
#                    for i in (p.get("journal") or {}).get("items", [])],
#         })
#     rows.sort(key=lambda r: -sum(i[2] for i in r["inv"]))
#     return rows


# # ==================================================================
# # SECTION 4 — SUBMITTED SALARY SLIPS (this site, docstatus = 1)
# #   sal = [slip, employee, period, gross, deductions, customer]
# # ==================================================================
# def _get_salary_slips():
#     fields = ["name", "employee_name", "start_date", "gross_pay", "total_deduction"]
#     cf = SALARY_SLIP_CUSTOMER_FIELD
#     if cf and frappe.get_meta("Salary Slip").has_field(cf):
#         fields.append(cf)
#     else:
#         cf = None
#     slips = frappe.get_all("Salary Slip", filters={"docstatus": 1}, fields=fields,
#                            order_by="start_date desc", limit_page_length=0)
#     names = {}

#     def customer_name(v):                      # Link value -> customer_name so it matches invoice customers
#         if not v:
#             return ""
#         if v not in names:
#             names[v] = frappe.db.get_value("Customer", v, "customer_name") or v
#         return names[v]

#     return [[s.name, s.employee_name, formatdate(s.start_date, "MMM yyyy"),
#              flt(s.gross_pay), flt(s.total_deduction), customer_name(s.get(cf)) if cf else ""] for s in slips]


# # ==================================================================
# # SECTION 5 — WHITELISTED API (called by the page JS and its Refresh button)
# # ==================================================================
# @frappe.whitelist()
# def get_report():
#     frappe.only_for(ALLOWED_ROLES)
#     return {"data": _normalize(_fetch_projects()), "sal": _get_salary_slips()}





















# # Tareqix Finance Report — Script Report (server side)
# # Path: apps/tareqix_hrms/tareqix_hrms/tareqix_hrms/report/tareqix_finance_report/tareqix_finance_report.py
# # Edit one SECTION at a time and share only that section when you need changes.

# import frappe
# import requests
# from frappe.utils import flt, formatdate


# # ==================================================================
# # SECTION 1 — CONFIG  (read from site_config.json / Frappe Cloud "Config")
# #   project_report_endpoint : full URL
# #   project_report_token    : header value, e.g.  token API_KEY:API_SECRET
# #   project_report_method   : optional, GET (default) or POST
# # ==================================================================
# ALLOWED_ROLES = ["System Manager", "Accounts Manager"]


# def _get_config():
#     endpoint = frappe.conf.get("project_report_endpoint")
#     token = (frappe.conf.get("project_report_token") or "").strip()
#     method = (frappe.conf.get("project_report_method") or "GET").upper()
#     if not endpoint or not token:
#         frappe.throw("Set project_report_endpoint and project_report_token in site config")
#     # tolerate a value saved as "Authorization token key:secret"
#     if token.lower().startswith("authorization"):
#         token = token.split(None, 1)[1].lstrip(": ").strip()
#     return endpoint, token, method


# # ==================================================================
# # SECTION 2 — FETCH PROJECT DATA FROM THE ENDPOINT
# # ==================================================================
# def _fetch_projects():
#     endpoint, token, method = _get_config()
#     try:
#         resp = requests.request(
#             method, endpoint,
#             headers={"Authorization": token, "Accept": "application/json"},
#             timeout=60,
#         )
#         resp.raise_for_status()
#         body = resp.json()
#     except Exception as e:
#         frappe.log_error(frappe.get_traceback(), "Tareqix Finance Report - endpoint error")
#         frappe.throw(f"Endpoint call failed: {e}")
#     inner = body.get("message", body) if isinstance(body, dict) else {}
#     return inner.get("data") or []


# # ==================================================================
# # SECTION 3 — NORMALIZE (endpoint JSON -> shape used by the JS)
# #   exp = [name, date, amount, category]   inv = [name, date, amount, customer]
# #   jv  = [name, date, amount, voucher_type]     site = free-text site of the project
# # ==================================================================
# def _normalize(projects):
#     rows = []
#     for p in projects:
#         rows.append({
#             "id": p.get("project"),
#             "name": p.get("project_name"),
#             "site": (p.get("site") or "").strip(),
#             "exp": [[i["name"], str(i["posting_date"]), flt(i["amount"]), i.get("expense_category") or ""]
#                     for i in (p.get("expenses") or {}).get("items", [])],
#             "inv": [[i["name"], str(i["posting_date"]), flt(i["amount"]), i.get("customer") or ""]
#                     for i in (p.get("salesinvoice") or {}).get("items", [])],
#             "jv": [[i["name"], str(i["posting_date"]), flt(i["amount"]), i.get("voucher_type") or "Journal Entry"]
#                    for i in (p.get("journal") or {}).get("items", [])],
#         })
#     rows.sort(key=lambda r: -sum(i[2] for i in r["inv"]))
#     return rows


# # ==================================================================
# # SECTION 4 — SUBMITTED SALARY SLIPS (this site, docstatus = 1)
# #   sal = [slip, employee_name, period, gross, deductions,
# #          employee_id, site_project_id, site_project_name]
# #   (index 0-4 unchanged; 5-7 are used by the Deployment & Salary card)
# # ==================================================================
# def _project_names():
#     """Project ID on THIS site -> project name (sites are matched with the endpoint by NAME)."""
#     rows = frappe.get_all("Project", fields=["name", "project_name"], limit_page_length=0)
#     return {r.name: (r.project_name or r.name) for r in rows}


# def _get_salary_slips(names):
#     slips = frappe.get_all(
#         "Salary Slip",
#         filters={"docstatus": 1},
#         fields=["name", "employee", "employee_name", "start_date", "gross_pay",
#                 "total_deduction", "custom_site_name"],
#         order_by="start_date desc",
#         limit_page_length=0,
#     )
#     return [[s.name, s.employee_name, formatdate(s.start_date, "MMM yyyy"),
#              flt(s.gross_pay), flt(s.total_deduction),
#              s.employee or "", s.custom_site_name or "",
#              names.get(s.custom_site_name, s.custom_site_name or "")] for s in slips]


# # ==================================================================
# # SECTION 4B — DEPLOYMENTS  employees deployed on each site/project
# #   deps = [site_id, site_name, employee_id, employee_name, trade,
# #           employee_type, active, shift_in, shift_out]
# # ==================================================================
# def _get_deployments(names):
#     rows = frappe.get_all(
#         "Deployments",
#         filters={"docstatus": ["<", 2]},
#         fields=["custom_sites", "custom_site", "custom_employee_id", "custom_employee_name",
#                 "custom_trade", "custom_employee_type", "custom_active",
#                 "custom_shift_in_time", "custom_shift_out_time"],
#         limit_page_length=0,
#     )
#     out = []
#     for r in rows:
#         site_name = (names.get(r.custom_sites) or r.custom_site or r.custom_sites or "").strip()
#         out.append([r.custom_sites or "", site_name, r.custom_employee_id or "",
#                     r.custom_employee_name or "", r.custom_trade or "", r.custom_employee_type or "",
#                     1 if r.custom_active else 0,
#                     str(r.custom_shift_in_time or ""), str(r.custom_shift_out_time or "")])
#     return out


# # ==================================================================
# # SECTION 5 — SCRIPT REPORT ENTRY + WHITELISTED API
# #   execute() returns nothing: the JS draws the whole design itself.
# # ==================================================================
# def execute(filters=None):
#     return [], []


# @frappe.whitelist()
# def get_report():
#     frappe.only_for(ALLOWED_ROLES)
#     names = _project_names()
#     return {
#         "data": _normalize(_fetch_projects()),
#         "sal": _get_salary_slips(names),
#         "deps": _get_deployments(names),
#     }


















































# # Tareqix Finance Report — Script Report (server side)
# # Path: apps/tareqix_hrms/tareqix_hrms/tareqix_hrms/report/tareqix_finance_report/tareqix_finance_report.py
# # Edit one SECTION at a time and share only that section when you need changes.

# import frappe
# import requests
# from datetime import timedelta, time as dtime
# from frappe.utils import flt, formatdate


# # ==================================================================
# # SECTION 1 — CONFIG  (read from site_config.json / Frappe Cloud "Config")
# #   project_report_endpoint : full URL
# #   project_report_token    : header value, e.g.  token API_KEY:API_SECRET
# #   project_report_method   : optional, GET (default) or POST
# # ==================================================================
# ALLOWED_ROLES = ["System Manager", "Accounts Manager"]


# def _get_config():
#     endpoint = frappe.conf.get("project_report_endpoint")
#     token = (frappe.conf.get("project_report_token") or "").strip()
#     method = (frappe.conf.get("project_report_method") or "GET").upper()
#     if not endpoint or not token:
#         frappe.throw("Set project_report_endpoint and project_report_token in site config")
#     # tolerate a value saved as "Authorization token key:secret"
#     if token.lower().startswith("authorization"):
#         token = token.split(None, 1)[1].lstrip(": ").strip()
#     return endpoint, token, method


# # ==================================================================
# # SECTION 2 — FETCH PROJECT DATA FROM THE ENDPOINT
# # ==================================================================
# def _fetch_projects():
#     endpoint, token, method = _get_config()
#     try:
#         resp = requests.request(
#             method, endpoint,
#             headers={"Authorization": token, "Accept": "application/json"},
#             timeout=60,
#         )
#         resp.raise_for_status()
#         body = resp.json()
#     except Exception as e:
#         frappe.log_error(frappe.get_traceback(), "Tareqix Finance Report - endpoint error")
#         frappe.throw(f"Endpoint call failed: {e}")
#     inner = body.get("message", body) if isinstance(body, dict) else {}
#     return inner.get("data") or []


# # ==================================================================
# # SECTION 3 — NORMALIZE (endpoint JSON -> shape used by the JS)
# #   exp = [name, date, amount, category]   inv = [name, date, amount, customer]
# #   jv  = [name, date, amount, voucher_type]     site = free-text site of the project
# #   (shown in the design as  "Site: SAUD BAHWAN - Mawalha - Vehicle Washing")
# # ==================================================================
# def _normalize(projects):
#     rows = []
#     for p in projects:
#         rows.append({
#             "id": p.get("project"),
#             "name": p.get("project_name"),
#             "site": (p.get("site") or "").strip(),
#             "exp": [[i["name"], str(i["posting_date"]), flt(i["amount"]), i.get("expense_category") or ""]
#                     for i in (p.get("expenses") or {}).get("items", [])],
#             "inv": [[i["name"], str(i["posting_date"]), flt(i["amount"]), i.get("customer") or ""]
#                     for i in (p.get("salesinvoice") or {}).get("items", [])],
#             "jv": [[i["name"], str(i["posting_date"]), flt(i["amount"]), i.get("voucher_type") or "Journal Entry"]
#                    for i in (p.get("journal") or {}).get("items", [])],
#         })
#     rows.sort(key=lambda r: -sum(i[2] for i in r["inv"]))
#     return rows


# # ==================================================================
# # SECTION 4 — SUBMITTED SALARY SLIPS (this site, docstatus = 1)
# #   sal = [slip, employee_name, period, gross, deductions,
# #          employee_id, site_project_id, site_project_name]
# #   (index 0-4 unchanged; 5-7 are used by the Deployment & Salary card)
# # ==================================================================
# def _project_names():
#     """Project ID on THIS site -> project name (sites are matched with the endpoint by NAME)."""
#     rows = frappe.get_all("Project", fields=["name", "project_name"], limit_page_length=0)
#     return {r.name: (r.project_name or r.name) for r in rows}


# def _get_salary_slips(names):
#     slips = frappe.get_all(
#         "Salary Slip",
#         filters={"docstatus": 1},
#         fields=["name", "employee", "employee_name", "start_date", "gross_pay",
#                 "total_deduction", "custom_site_name"],
#         order_by="start_date desc",
#         limit_page_length=0,
#     )
#     return [[s.name, s.employee_name, formatdate(s.start_date, "MMM yyyy"),
#              flt(s.gross_pay), flt(s.total_deduction),
#              s.employee or "", s.custom_site_name or "",
#              names.get(s.custom_site_name, s.custom_site_name or "")] for s in slips]


# # ==================================================================
# # SECTION 4B — DEPLOYMENTS  employees deployed on each site/project
# #   deps = [site_id, site_name, employee_id, employee_name, trade,
# #           employee_type, active, shift_in, shift_out]
# #   shift_in / shift_out are sent as "HH:MM" (e.g. "07:00") so the
# #   Shift column shows 07:00–17:00 exactly as in the design.
# # ==================================================================
# def _hhmm(v):
#     """Frappe Time fields come back as timedelta / time / '7:00:00' text -> always 'HH:MM' ('' if empty or 00:00)."""
#     if not v:
#         return ""
#     if isinstance(v, timedelta):
#         secs = int(v.total_seconds())
#         h, m = (secs // 3600) % 24, (secs % 3600) // 60
#     elif isinstance(v, dtime):
#         h, m = v.hour, v.minute
#     else:
#         parts = str(v).strip().split(":")
#         try:
#             h, m = int(parts[0]), int(parts[1]) if len(parts) > 1 else 0
#         except ValueError:
#             return ""
#     return "" if (h == 0 and m == 0) else f"{h:02d}:{m:02d}"


# def _get_deployments(names):
#     rows = frappe.get_all(
#         "Deployments",
#         filters={"docstatus": ["<", 2]},
#         fields=["custom_sites", "custom_site", "custom_employee_id", "custom_employee_name",
#                 "custom_trade", "custom_employee_type", "custom_active",
#                 "custom_shift_in_time", "custom_shift_out_time"],
#         limit_page_length=0,
#     )
#     out = []
#     for r in rows:
#         site_name = (names.get(r.custom_sites) or r.custom_site or r.custom_sites or "").strip()
#         out.append([r.custom_sites or "", site_name, r.custom_employee_id or "",
#                     r.custom_employee_name or "", r.custom_trade or "", r.custom_employee_type or "",
#                     1 if r.custom_active else 0,
#                     _hhmm(r.custom_shift_in_time), _hhmm(r.custom_shift_out_time)])
#     return out


# # ==================================================================
# # SECTION 5 — SCRIPT REPORT ENTRY + WHITELISTED API
# #   execute() returns nothing: the JS draws the whole design itself.
# # ==================================================================
# def execute(filters=None):
#     return [], []


# @frappe.whitelist()
# def get_report():
#     frappe.only_for(ALLOWED_ROLES)
#     names = _project_names()
#     return {
#         "data": _normalize(_fetch_projects()),
#         "sal": _get_salary_slips(names),
#         "deps": _get_deployments(names),
#     }