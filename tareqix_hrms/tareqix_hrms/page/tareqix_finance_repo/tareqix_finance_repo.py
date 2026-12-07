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














































# Tareqix Finance Report — Script Report (server side)  ·  v5
# Path: apps/tareqix_hrms/tareqix_hrms/tareqix_hrms/report/tareqix_finance_report/tareqix_finance_report.py
#   (the page "tareqix_finance_repo" calls get_report() below — keep the same dotted path your JS uses in PFR_API_METHOD)
# Edit one SECTION at a time and share only that section when you need changes.
#
# SECTIONS: 1 CONFIG · 2 FETCH ENDPOINT · 3 NORMALIZE · 4 SITES + SALARY SLIPS · 4B DEPLOYMENTS
#           4C SITE TRACE (new, logs project -> site -> deployments / slips) · 5 ENTRY + get_report()
#
# LOGS: written with frappe.logger("tareqix_finance_report")  ->  bench logs: sites/<site>/logs/tareqix_finance_report.log
#       The endpoint URL and token are NEVER logged (see _redact), nor returned to the browser.

import re
import time
import frappe
import requests
from datetime import timedelta, time as dtime
from frappe.utils import flt, formatdate

_log = frappe.logger("tareqix_finance_report")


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


def _redact(text):
    """Remove the endpoint, the token (and its key:secret part) and any URL from a message before it is logged or shown."""
    text = str(text)
    try:
        endpoint = str(frappe.conf.get("project_report_endpoint") or "")
        token = str(frappe.conf.get("project_report_token") or "").strip()
        secrets = {endpoint, token, token.split(None, 1)[-1] if token else "",
                   token.split(None, 2)[-1] if token else ""}
        for s in secrets:
            if s and len(s) > 3:
                text = text.replace(s, "***")
    except Exception:
        pass
    return re.sub(r"https?://[^\s'\"<>)]+", "<url>", text)


# ==================================================================
# SECTION 2 — FETCH PROJECT DATA FROM THE ENDPOINT
# ==================================================================
def _fetch_projects():
    endpoint, token, method = _get_config()
    t0 = time.time()
    _log.info("endpoint call started (method=%s)", method)          # no URL / token in the log
    try:
        resp = requests.request(
            method, endpoint,
            headers={"Authorization": token, "Accept": "application/json"},
            timeout=60,
        )
        _log.info("endpoint answered status=%s in %.0f ms", resp.status_code, (time.time() - t0) * 1000)
        resp.raise_for_status()
        body = resp.json()
    except Exception as e:
        safe = _redact(e)
        _log.error("endpoint call failed after %.0f ms: %s", (time.time() - t0) * 1000, safe)
        frappe.log_error(title="Tareqix Finance Report - endpoint error", message=_redact(frappe.get_traceback()))
        frappe.throw(f"Endpoint call failed: {safe}")
    inner = body.get("message", body) if isinstance(body, dict) else {}
    data = inner.get("data") or []
    _log.info("endpoint returned %s project(s)", len(data))
    return data


# ==================================================================
# SECTION 3 — NORMALIZE (endpoint JSON -> shape used by the JS)
#   exp = [name, date, amount, category]   inv = [name, date, amount, customer]
#   jv  = [name, date, amount, voucher_type]
#   site = free-text site(s) of the project. SEVERAL sites are separated by a comma:
#          "SAUD BAHWAN, SAUD BAHWAN - Mawalha -Vehicle Washing"   (the JS splits them)
# ==================================================================
def _normalize(projects):
    rows = []
    for p in projects:
        rows.append({
            "id": p.get("project"),
            "name": p.get("project_name"),
            "site": (p.get("site") or "").strip(),
            "exp": [[i.get("name"), str(i.get("posting_date")), flt(i.get("amount")), i.get("expense_category") or ""]
                    for i in (p.get("expenses") or {}).get("items", [])],
            "inv": [[i.get("name"), str(i.get("posting_date")), flt(i.get("amount")), i.get("customer") or ""]
                    for i in (p.get("salesinvoice") or {}).get("items", [])],
            "jv": [[i.get("name"), str(i.get("posting_date")), flt(i.get("amount")), i.get("voucher_type") or "Journal Entry"]
                   for i in (p.get("journal") or {}).get("items", [])],
        })
    rows.sort(key=lambda r: -sum(i[2] for i in r["inv"]))
    return rows


# ==================================================================
# SECTION 4 — SITES (Projects on THIS site) + SUBMITTED SALARY SLIPS
#   sites = [project_id, project_name, customer_name]
#           (a "site" of the endpoint is a Project on this ERP; the JS matches by project NAME)
#   sal   = [slip, employee_name, period, gross, deductions,
#            employee_id, custom_site_name (raw), custom_site_name resolved to project name]
# ==================================================================
def _get_sites():
    rows = frappe.get_all("Project", fields=["name", "project_name", "customer"], limit_page_length=0)
    cust_names = {}
    try:
        cust_names = {c.name: (c.customer_name or c.name)
                      for c in frappe.get_all("Customer", fields=["name", "customer_name"], limit_page_length=0)}
    except Exception:
        _log.warning("could not read Customer names (continuing without them)")
    return [[r.name, (r.project_name or r.name), cust_names.get(r.customer, r.customer or "")] for r in rows]


def _get_salary_slips(names):
    slips = frappe.get_all(
        "Salary Slip",
        filters={"docstatus": 1},
        fields=["name", "employee", "employee_name", "start_date", "gross_pay",
                "total_deduction", "custom_site_name"],
        order_by="start_date desc",
        limit_page_length=0,
    )
    out = [[s.name, s.employee_name, formatdate(s.start_date, "MMM yyyy"),
            flt(s.gross_pay), flt(s.total_deduction),
            s.employee or "", s.custom_site_name or "",
            names.get(s.custom_site_name, s.custom_site_name or "")] for s in slips]
    _log.info("salary slips fetched: %s submitted slip(s), %s without custom_site_name",
              len(out), sum(1 for x in out if not x[6]))
    return out


# ==================================================================
# SECTION 4B — DEPLOYMENTS  employees deployed on each site/project
#   deps = [site_id, site_name, employee_id, employee_name, trade,
#           employee_type, active, shift_in, shift_out]
#   shift_in / shift_out are sent as "HH:MM" (e.g. "07:00").
# ==================================================================
def _hhmm(v):
    """Frappe Time fields come back as timedelta / time / '7:00:00' text -> always 'HH:MM' ('' if empty or 00:00)."""
    if not v:
        return ""
    if isinstance(v, timedelta):
        secs = int(v.total_seconds())
        h, m = (secs // 3600) % 24, (secs % 3600) // 60
    elif isinstance(v, dtime):
        h, m = v.hour, v.minute
    else:
        parts = str(v).strip().split(":")
        try:
            h, m = int(parts[0]), int(parts[1]) if len(parts) > 1 else 0
        except ValueError:
            return ""
    return "" if (h == 0 and m == 0) else f"{h:02d}:{m:02d}"


def _get_deployments(names):
    rows = frappe.get_all(
        "Deployments",
        filters={"docstatus": ["<", 2]},
        fields=["custom_sites", "custom_site", "custom_employee_id", "custom_employee_name",
                "custom_trade", "custom_employee_type", "custom_active",
                "custom_shift_in_time", "custom_shift_out_time"],
        limit_page_length=0,
    )
    out = []
    for r in rows:
        site_name = (names.get(r.custom_sites) or r.custom_site or r.custom_sites or "").strip()
        out.append([r.custom_sites or "", site_name, r.custom_employee_id or "",
                    r.custom_employee_name or "", r.custom_trade or "", r.custom_employee_type or "",
                    1 if r.custom_active else 0,
                    _hhmm(r.custom_shift_in_time), _hhmm(r.custom_shift_out_time)])
    _log.info("deployments fetched: %s record(s), %s active, %s without site",
              len(out), sum(1 for d in out if d[6]), sum(1 for d in out if not d[0] and not d[1]))
    return out


# ==================================================================
# SECTION 4C — SITE TRACE  (log only: project -> each comma-separated site -> deployments / slips found)
#   Lets you verify in the bench log (and in the browser console table) that every site finds its employees.
# ==================================================================
def _trace_sites(projects, sites, sal, deps):
    by_name = {s[1].strip().lower(): s[0] for s in sites}
    trace = []
    for p in projects:
        tokens = []
        for t in (p.get("site") or "").split(","):
            t = t.strip()
            if t and t not in tokens:
                tokens.append(t)
        for tok in tokens:
            low = tok.lower()
            sid = by_name.get(low)
            d_all = [d for d in deps if (sid and d[0] == sid) or d[1].strip().lower() == low]
            d_act = [d for d in d_all if d[6]]
            s_hit = [x for x in sal if (sid and x[6] == sid) or x[6].strip().lower() == low or x[7].strip().lower() == low]
            row = {"project": p.get("name"), "site": tok, "erp_project": sid or "NOT FOUND",
                   "deployments": len(d_all), "active": len(d_act), "salary_slips": len(s_hit),
                   "active_employees": ", ".join(f"{d[2]} {d[3]}" for d in d_act)}
            trace.append(row)
            _log.info("site trace: project=%s | site=%s | erp_project=%s | deployments=%s (active %s) | slips=%s",
                      row["project"], tok, row["erp_project"], row["deployments"], row["active"], row["salary_slips"])
            if not sid:
                _log.warning("site '%s' (project %s) has no Project with the same name on this ERP", tok, p.get("name"))
    return trace


# ==================================================================
# SECTION 5 — SCRIPT REPORT ENTRY + WHITELISTED API
#   execute() returns nothing: the JS draws the whole design itself.
# ==================================================================
def execute(filters=None):
    return [], []


@frappe.whitelist()
def get_report():
    frappe.only_for(ALLOWED_ROLES)
    t0 = time.time()
    _log.info("get_report started by user=%s", frappe.session.user)

    t = time.time()
    projects = _normalize(_fetch_projects())
    t_fetch = (time.time() - t) * 1000

    t = time.time()
    sites = _get_sites()
    names = {s[0]: s[1] for s in sites}
    sal = _get_salary_slips(names)
    deps = _get_deployments(names)
    t_db = (time.time() - t) * 1000

    site_trace = _trace_sites(projects, sites, sal, deps)

    # data-quality hints (shown in the browser console, helps when a site shows no employees)
    site_names = {s[1].strip().lower() for s in sites}
    unmatched = [p["name"] for p in projects if (p["name"] or "").strip().lower() not in site_names]
    no_site_slips = sum(1 for x in sal if not x[6])
    no_site_deps = sum(1 for d in deps if not d[0])
    if unmatched:
        _log.warning("endpoint projects without a same-name Project on this site: %s", unmatched)
    if no_site_slips or no_site_deps:
        _log.warning("salary slips without site=%s, deployments without site=%s", no_site_slips, no_site_deps)

    meta = {
        "projects": len(projects), "sites": len(sites), "salary_slips": len(sal), "deployments": len(deps),
        "unmatched_projects": unmatched, "slips_without_site": no_site_slips, "deployments_without_site": no_site_deps,
        "site_trace": site_trace,
        "ms": {"endpoint": round(t_fetch), "database": round(t_db), "total": round((time.time() - t0) * 1000)},
    }
    _log.info("get_report finished: projects=%s sites=%s slips=%s deployments=%s", len(projects), len(sites), len(sal), len(deps))
    return {"data": projects, "sal": sal, "deps": deps, "sites": sites, "meta": meta}