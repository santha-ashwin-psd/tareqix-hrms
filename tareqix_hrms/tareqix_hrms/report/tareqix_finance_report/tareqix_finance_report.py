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
# #   sal = [slip, employee, period, gross, deductions]
# # ==================================================================
# def _get_salary_slips():
#     slips = frappe.get_all(
#         "Salary Slip",
#         filters={"docstatus": 1},
#         fields=["name", "employee_name", "start_date", "gross_pay", "total_deduction"],
#         order_by="start_date desc",
#         limit_page_length=0,
#     )
#     return [[s.name, s.employee_name, formatdate(s.start_date, "MMM yyyy"),
#              flt(s.gross_pay), flt(s.total_deduction)] for s in slips]


# # ==================================================================
# # SECTION 5 — SCRIPT REPORT ENTRY + WHITELISTED API
# #   execute() returns nothing: the JS draws the whole design itself.
# # ==================================================================
# def execute(filters=None):
#     return [], []


# @frappe.whitelist()
# def get_report():
#     frappe.only_for(ALLOWED_ROLES)
#     return {"data": _normalize(_fetch_projects()), "sal": _get_salary_slips()}




import frappe
import requests
from frappe.utils import flt, formatdate


# ==================================================================
# SECTION 1 — CONFIG
# ==================================================================

ALLOWED_ROLES = ["System Manager", "Accounts Manager"]

LOGGER = frappe.logger("tareqix_finance_report", allow_site=True)


def _log(message):
    LOGGER.info(f"[Tareqix Finance Report] {message}")


def _log_error(message):
    LOGGER.error(
        f"[Tareqix Finance Report] {message}\n{frappe.get_traceback()}"
    )


def _get_config():
    _log("SECTION 1: Reading endpoint configuration")

    endpoint = frappe.conf.get("project_report_endpoint")
    token = (frappe.conf.get("project_report_token") or "").strip()
    method = (frappe.conf.get("project_report_method") or "GET").upper()

    _log(f"Endpoint configured: {bool(endpoint)}")
    _log(f"Token configured: {bool(token)}")
    _log(f"Request method: {method}")

    if not endpoint or not token:
        frappe.throw(
            "Set project_report_endpoint and project_report_token in site config"
        )

    if token.lower().startswith("authorization"):
        token = token.split(None, 1)[1].lstrip(": ").strip()

    return endpoint, token, method


# ==================================================================
# SECTION 2 — FETCH PROJECT DATA FROM THE ENDPOINT
# ==================================================================

def _fetch_projects():

    _log("SECTION 2: Starting endpoint request")

    endpoint, token, method = _get_config()

    try:

        resp = requests.request(
            method,
            endpoint,
            headers={
                "Authorization": token,
                "Accept": "application/json"
            },
            timeout=60,
        )

        _log(f"Endpoint HTTP status: {resp.status_code}")
        _log(f"Endpoint response size: {len(resp.content)} bytes")

        resp.raise_for_status()

        body = resp.json()

        _log(f"Endpoint response type: {type(body).__name__}")

        # ----------------------------------------------------------
        # Handle different response structures
        # ----------------------------------------------------------

        inner = body.get("message", body) if isinstance(body, dict) else body

        _log(f"Inner response type: {type(inner).__name__}")

        if isinstance(inner, list):

            projects = inner

        elif isinstance(inner, dict):

            projects = inner.get("data")

            if projects is None:
                _log(
                    f"WARNING: No 'data' key found. Available keys: "
                    f"{list(inner.keys())}"
                )
                projects = []

        else:

            projects = []

            _log(
                f"WARNING: Unexpected endpoint response structure: "
                f"{type(inner).__name__}"
            )

        if not isinstance(projects, list):
            _log(
                f"WARNING: Project data is not a list. "
                f"Received: {type(projects).__name__}"
            )
            projects = []

        _log(f"Endpoint projects received: {len(projects)}")

        if projects:
            _log(f"First project keys: {list(projects[0].keys()) if isinstance(projects[0], dict) else 'Invalid project object'}")

        return projects

    except Exception as e:

        _log_error(f"Endpoint request failed: {str(e)}")

        frappe.log_error(
            frappe.get_traceback(),
            "Tareqix Finance Report - Endpoint Error"
        )

        frappe.throw(f"Endpoint call failed: {e}")


# ==================================================================
# SECTION 3 — NORMALIZE PROJECT DATA
# ==================================================================

def _normalize(projects):

    _log("SECTION 3: Starting project normalization")

    rows = []

    for index, p in enumerate(projects):

        try:

            if not isinstance(p, dict):
                _log(f"WARNING: Invalid project at index {index}")
                continue

            expenses = (p.get("expenses") or {}).get("items", [])
            invoices = (p.get("salesinvoice") or {}).get("items", [])
            journals = (p.get("journal") or {}).get("items", [])

            row = {
                "id": p.get("project"),
                "name": p.get("project_name"),
                "site": (p.get("site") or "").strip(),

                "exp": [
                    [
                        i["name"],
                        str(i["posting_date"]),
                        flt(i["amount"]),
                        i.get("expense_category") or ""
                    ]
                    for i in expenses
                ],

                "inv": [
                    [
                        i["name"],
                        str(i["posting_date"]),
                        flt(i["amount"]),
                        i.get("customer") or ""
                    ]
                    for i in invoices
                ],

                "jv": [
                    [
                        i["name"],
                        str(i["posting_date"]),
                        flt(i["amount"]),
                        i.get("voucher_type") or "Journal Entry"
                    ]
                    for i in journals
                ],
            }

            rows.append(row)

        except Exception as e:

            _log_error(
                f"Project normalization failed at index {index}: {str(e)}"
            )

            raise

    rows.sort(key=lambda r: -sum(i[2] for i in r["inv"]))

    _log(f"Normalized projects: {len(rows)}")
    _log(f"Total invoices: {sum(len(r['inv']) for r in rows)}")
    _log(f"Total expenses: {sum(len(r['exp']) for r in rows)}")
    _log(f"Total journals: {sum(len(r['jv']) for r in rows)}")

    return rows


# ==================================================================
# SECTION 4 — SUBMITTED SALARY SLIPS
# ==================================================================

def _project_names():

    _log("SECTION 4: Loading Project names")

    rows = frappe.get_all(
        "Project",
        fields=["name", "project_name"],
        limit_page_length=0
    )

    result = {
        r.name: (r.project_name or r.name)
        for r in rows
    }

    _log(f"Projects found on local site: {len(result)}")

    return result


def _get_salary_slips(names):

    _log("SECTION 4B: Loading submitted Salary Slips")

    slips = frappe.get_all(
        "Salary Slip",
        filters={"docstatus": 1},
        fields=[
            "name",
            "employee",
            "employee_name",
            "start_date",
            "gross_pay",
            "total_deduction",
            "custom_site_name"
        ],
        order_by="start_date desc",
        limit_page_length=0,
    )

    result = [
        [
            s.name,
            s.employee_name,
            formatdate(s.start_date, "MMM yyyy"),
            flt(s.gross_pay),
            flt(s.total_deduction),
            s.employee or "",
            s.custom_site_name or "",
            names.get(
                s.custom_site_name,
                s.custom_site_name or ""
            )
        ]
        for s in slips
    ]

    _log(f"Submitted Salary Slips found: {len(result)}")

    return result


# ==================================================================
# SECTION 4B — DEPLOYMENTS
# ==================================================================

def _get_deployments(names):

    _log("SECTION 4C: Loading Deployments")

    rows = frappe.get_all(
        "Deployments",
        filters={"docstatus": ["<", 2]},
        fields=[
            "custom_sites",
            "custom_site",
            "custom_employee_id",
            "custom_employee_name",
            "custom_trade",
            "custom_employee_type",
            "custom_active",
            "custom_shift_in_time",
            "custom_shift_out_time"
        ],
        limit_page_length=0,
    )

    out = []

    for r in rows:

        site_name = (
            names.get(r.custom_sites)
            or r.custom_site
            or r.custom_sites
            or ""
        ).strip()

        out.append([
            r.custom_sites or "",
            site_name,
            r.custom_employee_id or "",
            r.custom_employee_name or "",
            r.custom_trade or "",
            r.custom_employee_type or "",
            1 if r.custom_active else 0,
            str(r.custom_shift_in_time or ""),
            str(r.custom_shift_out_time or "")
        ])

    _log(f"Deployment records found: {len(out)}")

    return out


# ==================================================================
# SECTION 5 — SCRIPT REPORT ENTRY
# ==================================================================

def execute(filters=None):

    _log("SCRIPT REPORT execute() called")

    return [], []


@frappe.whitelist()
def get_report():

    _log("=" * 60)
    _log("GET_REPORT STARTED")
    _log(f"User: {frappe.session.user}")

    try:

        frappe.only_for(ALLOWED_ROLES)

        _log("Role validation successful")

        # ----------------------------------------------------------
        # 1. Load projects
        # ----------------------------------------------------------

        names = _project_names()

        # ----------------------------------------------------------
        # 2. Fetch endpoint data
        # ----------------------------------------------------------

        projects = _fetch_projects()

        # ----------------------------------------------------------
        # 3. Normalize endpoint data
        # ----------------------------------------------------------

        data = _normalize(projects)

        # ----------------------------------------------------------
        # 4. Load salary slips
        # ----------------------------------------------------------

        sal = _get_salary_slips(names)

        # ----------------------------------------------------------
        # 5. Load deployments
        # ----------------------------------------------------------

        deps = _get_deployments(names)

        # ----------------------------------------------------------
        # 6. Final response
        # ----------------------------------------------------------

        result = {
            "data": data,
            "sal": sal,
            "deps": deps,
        }

        _log("-" * 50)
        _log("GET_REPORT COMPLETED SUCCESSFULLY")
        _log(f"Final project count: {len(data)}")
        _log(f"Final salary slip count: {len(sal)}")
        _log(f"Final deployment count: {len(deps)}")
        _log("=" * 60)

        return result

    except Exception as e:

        _log_error(f"GET_REPORT FAILED: {str(e)}")

        frappe.log_error(
            frappe.get_traceback(),
            "Tareqix Finance Report - get_report Failed"
        )

        raise
