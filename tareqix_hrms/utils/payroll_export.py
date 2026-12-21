
# import frappe
# import base64
# import io
# from frappe.utils import flt
# from openpyxl import Workbook
# from openpyxl.styles import Font, PatternFill, Alignment
# from openpyxl.utils import get_column_letter


# def get_payroll_export_data(payroll_entry_names):

#     logger = frappe.logger()

#     logger.info("========== PAYROLL EXPORT STARTED ==========")

#     if isinstance(payroll_entry_names, str):
#         payroll_entry_names = frappe.parse_json(payroll_entry_names)

#     payroll_entry_names = list(dict.fromkeys(payroll_entry_names or []))

#     logger.info(
#         "Payroll Entry Names Received: " + str(payroll_entry_names)
#     )

#     if not payroll_entry_names:
#         frappe.throw("No Payroll Entry records were provided.")

#     if not frappe.has_permission("Payroll Entry", "read"):
#         frappe.throw("You do not have permission to read Payroll Entry.")

#     if not frappe.has_permission("Salary Slip", "read"):
#         frappe.throw("You do not have permission to read Salary Slip.")

#     # Fetch submitted Payroll Entries
#     payroll_entries = frappe.get_all(
#         "Payroll Entry",
#         filters={
#             "name": ["in", payroll_entry_names],
#             "docstatus": 1
#         },
#         fields=["name", "posting_date"]
#     )

#     valid_entry_names = [entry.name for entry in payroll_entries]

#     logger.info(
#         "Submitted Payroll Entries Found: " + str(len(payroll_entries))
#     )

#     logger.info(
#         "Valid Payroll Entry Names: " + str(valid_entry_names)
#     )

#     if not valid_entry_names:
#         frappe.throw("No submitted Payroll Entry records found.")

#     entry_dates = {
#         entry.name: entry.posting_date
#         for entry in payroll_entries
#     }

#     # Fetch non-cancelled Salary Slips linked to submitted Payroll Entries
#     salary_slips = frappe.get_all(
#         "Salary Slip",
#         filters={
#             "payroll_entry": ["in", valid_entry_names],
#             "docstatus": ["!=", 2]
#         },
#         fields=[
#             "name",
#             "employee",
#             "employee_name",
#             "payroll_entry",
#             "docstatus"
#         ],
#         order_by="employee_name asc"
#     )

#     logger.info(
#         "Salary Slips Found: " + str(len(salary_slips))
#     )

#     for slip_ref in salary_slips:
#         logger.info(
#             "Salary Slip: "
#             + str(slip_ref.name)
#             + " | Employee ID: "
#             + str(slip_ref.employee)
#             + " | Employee Name: "
#             + str(slip_ref.employee_name)
#             + " | Payroll Entry: "
#             + str(slip_ref.payroll_entry)
#             + " | Docstatus: "
#             + str(slip_ref.docstatus)
#         )

#     if not salary_slips:
#         frappe.throw(
#             "No non-cancelled Salary Slips found for these Payroll Entries."
#         )

#     earning_components = []
#     deduction_components = []
#     salary_data = []

#     for slip_ref in salary_slips:

#         logger.info(
#             "Processing Salary Slip: " + str(slip_ref.name)
#         )

#         slip = frappe.get_doc("Salary Slip", slip_ref.name)

#         employee_name = slip.employee_name or ""
#         employee_id = slip.employee or ""

#         civil_id = ""

#         if employee_id:
#             civil_id = frappe.db.get_value(
#                 "Employee",
#                 employee_id,
#                 "civil_id"
#             ) or ""

#         earnings = {}
#         deductions = {}

#         # Collect earning components
#         for item in slip.earnings or []:

#             component = item.salary_component

#             if not component:
#                 continue

#             earnings[component] = (
#                 earnings.get(component, 0) + flt(item.amount)
#             )

#             if component not in earning_components:
#                 earning_components.append(component)

#         # Collect deduction components
#         for item in slip.deductions or []:

#             component = item.salary_component

#             if not component:
#                 continue

#             deductions[component] = (
#                 deductions.get(component, 0) + flt(item.amount)
#             )

#             if component not in deduction_components:
#                 deduction_components.append(component)

#         gross_pay = flt(slip.gross_pay)

#         if not gross_pay:
#             gross_pay = sum(earnings.values())

#         net_pay = flt(slip.net_pay)

#         if not net_pay:
#             net_pay = gross_pay - sum(deductions.values())

#         salary_data.append({
#             "date": entry_dates.get(slip.payroll_entry),
#             "employee_name": employee_name,
#             "employee_id": employee_id,
#             "civil_id": civil_id,
#             "earnings": earnings,
#             "deductions": deductions,
#             "gross_pay": gross_pay,
#             "net_pay": net_pay
#         })

#         logger.info(
#             "Employee Added: "
#             + str(employee_name)
#             + " | Employee ID: "
#             + str(employee_id)
#         )

#     # Construct dynamic Excel columns
#     columns = [
#         "Date",
#         "Employee Name",
#         "Employee ID",
#         "Civil ID"
#     ]

#     for component in earning_components:
#         columns.append("Earning - " + component)

#     for component in deduction_components:
#         columns.append("Deduction - " + component)

#     columns.extend([
#         "Gross Pay (Before Deductions)",
#         "Net Pay (After Deductions)"
#     ])

#     # Construct preview and Excel rows
#     rows = []

#     for record in salary_data:

#         row = [
#             str(record["date"]) if record["date"] else "",
#             record["employee_name"],
#             record["employee_id"],
#             record["civil_id"]
#         ]

#         for component in earning_components:
#             row.append(
#                 flt(record["earnings"].get(component, 0))
#             )

#         for component in deduction_components:
#             row.append(
#                 flt(record["deductions"].get(component, 0))
#             )

#         row.extend([
#             record["gross_pay"],
#             record["net_pay"]
#         ])

#         rows.append(row)

#     logger.info(
#         "Total Employee Rows Generated: " + str(len(rows))
#     )

#     logger.info(
#         "Total Excel Columns Generated: " + str(len(columns))
#     )

#     logger.info("========== PAYROLL EXPORT COMPLETED ==========")

#     return {
#         "columns": columns,
#         "rows": rows
#     }


# @frappe.whitelist()
# def get_payroll_preview(payroll_entry_names):

#     logger = frappe.logger()

#     logger.info("========== PAYROLL PREVIEW REQUESTED ==========")

#     data = get_payroll_export_data(payroll_entry_names)

#     logger.info(
#         "Preview Rows Returned: " + str(len(data.get("rows", [])))
#     )

#     return data


# @frappe.whitelist()
# def download_payroll_excel(payroll_entry_names):

#     logger = frappe.logger()

#     logger.info("========== PAYROLL EXCEL DOWNLOAD STARTED ==========")

#     data = get_payroll_export_data(payroll_entry_names)

#     workbook = Workbook()
#     worksheet = workbook.active
#     worksheet.title = "Payroll Report"

#     columns = data["columns"]

#     # Header
#     worksheet.append(columns)

#     for row in data["rows"]:
#         worksheet.append(row)

#     # Header styling
#     for cell in worksheet[1]:

#         cell.font = Font(
#             bold=True,
#             color="FFFFFF"
#         )

#         cell.fill = PatternFill(
#             fill_type="solid",
#             fgColor="1F4E78"
#         )

#         cell.alignment = Alignment(
#             horizontal="center",
#             vertical="center"
#         )

#     worksheet.freeze_panes = "A2"
#     worksheet.auto_filter.ref = worksheet.dimensions

#     # Column widths
#     for column_index, column in enumerate(columns, start=1):

#         column_letter = get_column_letter(column_index)

#         max_length = len(str(column))

#         for row in worksheet.iter_rows(
#             min_col=column_index,
#             max_col=column_index
#         ):

#             for cell in row:

#                 if cell.value is not None:
#                     max_length = max(
#                         max_length,
#                         len(str(cell.value))
#                     )

#         worksheet.column_dimensions[column_letter].width = min(
#             max_length + 3,
#             35
#         )

#     # Format amount columns
#     for column_index, column in enumerate(columns, start=1):

#         if (
#             column.startswith("Earning -")
#             or column.startswith("Deduction -")
#             or column in [
#                 "Gross Pay (Before Deductions)",
#                 "Net Pay (After Deductions)"
#             ]
#         ):

#             for row_index in range(2, worksheet.max_row + 1):

#                 worksheet.cell(
#                     row=row_index,
#                     column=column_index
#                 ).number_format = '#,##0.00'

#     output = io.BytesIO()

#     workbook.save(output)

#     file_data = base64.b64encode(
#         output.getvalue()
#     ).decode("utf-8")

#     logger.info(
#         "Excel Rows Exported: " + str(len(data["rows"]))
#     )

#     logger.info("========== PAYROLL EXCEL DOWNLOAD COMPLETED ==========")

#     return {
#         "file_name": "Payroll_Export.xlsx",
#         "file_data": file_data
#     }






































import frappe
import base64
import io
import calendar

from frappe.utils import flt, getdate

from openpyxl import Workbook
from openpyxl.styles import Font, Alignment
from openpyxl.utils import get_column_letter


# ============================================================
# SECTION 1: CONFIGURATION
# ============================================================

# IMPORTANT:
# Enter the EXACT Salary Component name used for Social Security.
# Example: "Social Security"
#
# This component will be placed under Social Security Deductions.
# All other deduction components will be placed under Deductions.

SOCIAL_SECURITY_COMPONENT = "PASI DEDUCTIONS"


# ============================================================
# SECTION 2: HELPER - GET FIELD VALUE
# ============================================================

def get_first_field_value(doctype, docname, fieldnames, default=""):

    if not doctype or not docname:
        return default

    meta = frappe.get_meta(doctype)

    for fieldname in fieldnames:

        if meta.has_field(fieldname):

            value = frappe.db.get_value(
                doctype,
                docname,
                fieldname
            )

            if value not in (None, ""):
                return value

    return default


# ============================================================
# SECTION 3: GET PAYROLL ACCOUNT
# ============================================================

def get_payroll_account(payroll_entry):

    account_name = ""
    account_number = ""

    meta = frappe.get_meta("Payroll Entry")

    account_field = None

    # Prefer the commonly used Payroll Entry account fields.
    preferred_fields = [
        "bank_account",
        "account",
        "payment_account"
    ]

    for fieldname in preferred_fields:

        if (
            meta.has_field(fieldname)
            and meta.get_field(fieldname).options == "Account"
        ):
            account_field = fieldname
            break

    # If the field has another name, find the Account Link field.
    if not account_field:

        for field in meta.fields:

            if (
                field.fieldtype == "Link"
                and field.options == "Account"
            ):
                account_field = field.fieldname
                break

    if not account_field:
        return account_name, account_number

    account_id = getattr(
        payroll_entry,
        account_field,
        None
    )

    if not account_id:
        return account_name, account_number

    if not frappe.db.exists("Account", account_id):
        return account_name, account_number

    account_name = get_first_field_value(
        "Account",
        account_id,
        [
            "account_name"
        ]
    )

    account_number = get_first_field_value(
        "Account",
        account_id,
        [
            "account_number",
            "custom_account_number",
            "bank_account_number"
        ]
    )

    return account_name, account_number


# ============================================================
# SECTION 4: GET EMPLOYEE INFORMATION
# ============================================================

def get_employee_payroll_details(employee_id, slip, sequence, payroll_date):

    employee = frappe.get_doc(
        "Employee",
        employee_id
    )

    # --------------------------------------------------------
    # Employee ID = Civil ID
    # --------------------------------------------------------

    civil_id = get_first_field_value(
        "Employee",
        employee_id,
        [
            "civil_id"
        ]
    )

    # --------------------------------------------------------
    # Reference Number
    #
    # Example:
    # December employee 1 = DEC121
    # December employee 2 = DEC122
    # December employee 3 = DEC123
    # --------------------------------------------------------

    month_abbreviation = calendar.month_abbr[
        payroll_date.month
    ].upper()

    month_number = payroll_date.strftime("%m")

    reference_number = (
        month_abbreviation
        + month_number
        + str(sequence)
    )

    # --------------------------------------------------------
    # Employee BIC Code = IFSC Code
    # --------------------------------------------------------

    employee_bic = get_first_field_value(
        "Employee",
        employee_id,
        [
            "ifsc_code",
            "custom_ifsc_code"
        ]
    )

    # --------------------------------------------------------
    # Employee Bank Account
    # --------------------------------------------------------

    employee_account = get_first_field_value(
        "Employee",
        employee_id,
        [
            "bank_ac_no",
            "bank_account_no",
            "custom_employee_account",
            "custom_bank_account",
            "bank_account"
        ]
    )

    # --------------------------------------------------------
    # Salary Frequency
    # --------------------------------------------------------

    salary_frequency = get_first_field_value(
        "Employee",
        employee_id,
        [
            "custom_salary_frequency",
            "salary_frequency"
        ],
        "M"
    )

    # --------------------------------------------------------
    # Working Days
    # --------------------------------------------------------

    working_days = flt(
        getattr(slip, "payment_days", 0)
    )

    if not working_days:

        working_days = flt(
            getattr(slip, "total_working_days", 0)
        )

    # --------------------------------------------------------
    # Extra Hours
    # --------------------------------------------------------

    extra_hours = get_first_field_value(
        "Salary Slip",
        slip.name,
        [
            "custom_extra_hours",
            "extra_hours",
            "custom_overtime_hours"
        ],
        0
    )

    # --------------------------------------------------------
    # Notes / Comments
    # --------------------------------------------------------

    notes = get_first_field_value(
        "Salary Slip",
        slip.name,
        [
            "custom_notes_comments",
            "custom_notes",
            "remarks"
        ]
    )

    return {

        "employee_id_type": "C",

        "employee_number": civil_id,

        "reference_number": reference_number,

        "employee_name": employee.employee_name or "",

        "employee_bic": employee_bic,

        "employee_account": employee_account,

        "salary_frequency": salary_frequency,

        "working_days": working_days,

        "extra_hours": flt(extra_hours),

        "notes": notes

    }


# ============================================================
# SECTION 5: GET PAYROLL EXPORT DATA
# ============================================================

def get_payroll_export_data(payroll_entry_names):

    logger = frappe.logger()

    logger.info("========== PAYROLL EXPORT STARTED ==========")

    if isinstance(payroll_entry_names, str):

        payroll_entry_names = frappe.parse_json(
            payroll_entry_names
        )

    payroll_entry_names = list(
        dict.fromkeys(payroll_entry_names or [])
    )

    logger.info(
        "Payroll Entry Names Received: "
        + str(payroll_entry_names)
    )

    if not payroll_entry_names:

        frappe.throw(
            "No Payroll Entry records were provided."
        )

    if not frappe.has_permission("Payroll Entry", "read"):

        frappe.throw(
            "You do not have permission to read Payroll Entry."
        )

    if not frappe.has_permission("Salary Slip", "read"):

        frappe.throw(
            "You do not have permission to read Salary Slip."
        )

    # --------------------------------------------------------
    # FETCH SUBMITTED PAYROLL ENTRIES
    # --------------------------------------------------------

    payroll_entries = frappe.get_all(
        "Payroll Entry",
        filters={
            "name": ["in", payroll_entry_names],
            "docstatus": 1
        },
        fields=[
            "name",
            "posting_date",
            "company"
        ]
    )

    valid_entry_names = [
        entry.name
        for entry in payroll_entries
    ]

    if not valid_entry_names:

        frappe.throw(
            "No submitted Payroll Entry records found."
        )

    if len(valid_entry_names) != 1:

        frappe.throw(
            "Please export one Payroll Entry record at a time."
        )

    payroll_entry = frappe.get_doc(
        "Payroll Entry",
        valid_entry_names[0]
    )

    company_name = payroll_entry.company

    payroll_date = getdate(
        payroll_entry.posting_date
        or frappe.utils.today()
    )

    # --------------------------------------------------------
    # EMPLOYER INFORMATION
    # --------------------------------------------------------

    employer_cr_no = get_first_field_value(
        "Company",
        company_name,
        [
            "custom_employer_cr_no",
            "employer_cr_no",
            "custom_cr_no",
            "cr_no"
        ]
    )

    payer_cr_no = get_first_field_value(
        "Company",
        company_name,
        [
            "custom_payer_cr_no",
            "payer_cr_no",
            "custom_payer_cr_number"
        ],
        employer_cr_no
    )

    # Payer Bank Short Name = Account Name
    # Account is fetched from the Payroll Entry.

    payer_bank_short_name, payer_account_number = (
        get_payroll_account(payroll_entry)
    )

    payment_type = get_first_field_value(
        "Payroll Entry",
        payroll_entry.name,
        [
            "custom_payment_type",
            "payment_type"
        ],
        "Salary"
    )

    salary_year = payroll_date.strftime("%Y")

    salary_month = payroll_date.strftime("%m")

    # --------------------------------------------------------
    # FETCH SALARY SLIPS
    # --------------------------------------------------------

    salary_slips = frappe.get_all(
        "Salary Slip",
        filters={
            "payroll_entry": ["in", valid_entry_names],
            "docstatus": ["!=", 2]
        },
        fields=[
            "name",
            "employee",
            "employee_name",
            "payroll_entry",
            "docstatus",
            "gross_pay",
            "net_pay",
            "payment_days",
            "total_working_days"
        ],
        order_by="employee_name asc"
    )

    logger.info(
        "Salary Slips Found: "
        + str(len(salary_slips))
    )

    if not salary_slips:

        frappe.throw(
            "No non-cancelled Salary Slips found for this Payroll Entry."
        )

    # --------------------------------------------------------
    # PROCESS EMPLOYEE SALARY DATA
    # --------------------------------------------------------

    employee_rows = []

    total_salaries = 0

    employee_sequence = 0

    for slip_ref in salary_slips:

        slip = frappe.get_doc(
            "Salary Slip",
            slip_ref.name
        )

        employee_id = slip.employee or ""

        if not employee_id:
            continue

        employee_sequence += 1

        employee_details = get_employee_payroll_details(
            employee_id,
            slip,
            employee_sequence,
            payroll_date
        )

        basic_salary = 0

        extra_income = 0

        deductions = 0

        social_security_deductions = 0

        # ----------------------------------------------------
        # PROCESS EARNINGS
        # ----------------------------------------------------

        for item in slip.earnings or []:

            component = (
                item.salary_component or ""
            ).strip()

            amount = flt(item.amount)

            component_lower = component.lower()

            if component_lower == "basic":

                basic_salary += amount

            elif (
                "overtime" not in component_lower
                and "extra hours" not in component_lower
            ):

                extra_income += amount

        # ----------------------------------------------------
        # PROCESS DEDUCTIONS
        # ----------------------------------------------------

        for item in slip.deductions or []:

            component = (
                item.salary_component or ""
            ).strip()

            amount = flt(item.amount)

            # Exact configured component name.
            if (
                SOCIAL_SECURITY_COMPONENT
                and SOCIAL_SECURITY_COMPONENT
                != "ENTER EXACT DEDUCTION COMPONENT NAME"
                and component.casefold()
                == SOCIAL_SECURITY_COMPONENT.strip().casefold()
            ):

                social_security_deductions += amount

            else:

                deductions += amount

        # ----------------------------------------------------
        # NET SALARY
        # ----------------------------------------------------

        net_salary = flt(slip.net_pay)

        if not net_salary:

            net_salary = (
                flt(slip.gross_pay)
                - deductions
                - social_security_deductions
            )

        total_salaries += net_salary

        # ----------------------------------------------------
        # BUILD EMPLOYEE ROW
        # ----------------------------------------------------

        employee_row = [

            employee_details["employee_id_type"],

            employee_details["employee_number"],

            employee_details["reference_number"],

            employee_details["employee_name"],

            employee_details["employee_bic"],

            employee_details["employee_account"],

            employee_details["salary_frequency"],

            employee_details["working_days"],

            net_salary,

            basic_salary,

            employee_details["extra_hours"],

            extra_income,

            deductions,

            social_security_deductions,

            employee_details["notes"]

        ]

        employee_rows.append(employee_row)

        logger.info(
            "Employee Added: "
            + str(employee_details["employee_name"])
            + " | Civil ID: "
            + str(employee_details["employee_number"])
            + " | Reference: "
            + str(employee_details["reference_number"])
        )

    if not employee_rows:

        frappe.throw(
            "No employee salary details found."
        )

    # ========================================================
    # SECTION 6: EMPLOYER COLUMN HEADERS
    # ========================================================

    employer_columns = [

        "Employer CR-NO",

        "Payer CR-NO",

        "Payer Bank Short Name",

        "Payer Account Number",

        "Salary Year",

        "Salary Month",

        "Total Salaries",

        "Number Of Records",

        "Payment Type"

    ]

    employer_values = [

        employer_cr_no,

        payer_cr_no,

        payer_bank_short_name,

        payer_account_number,

        salary_year,

        salary_month,

        total_salaries,

        len(employee_rows),

        payment_type

    ]

    # ========================================================
    # SECTION 7: EMPLOYEE COLUMN HEADERS
    # ========================================================

    employee_columns = [

        "Employee ID Type",

        "Employee ID",

        "Reference Number",

        "Employee Name",

        "Employee BIC Code",

        "Employee Account",

        "Salary Frequency",

        "Number Of Working days",

        "Net Salary",

        "Basic Salary",

        "Extra Hours",

        "Extra Income",

        "Deductions",

        "Social Security Deductions",

        "Notes / Comments"

    ]

    logger.info(
        "Total Employee Rows Generated: "
        + str(len(employee_rows))
    )

    logger.info(
        "========== PAYROLL EXPORT COMPLETED =========="
    )

    return {

        "employer_columns": employer_columns,

        "employer_values": employer_values,

        "employee_columns": employee_columns,

        "employee_rows": employee_rows

    }


# ============================================================
# SECTION 8: VALIDATE AND APPLY PREVIEW EDITS
# ============================================================

def apply_preview_edits(data, edited_data):

    if isinstance(edited_data, str):

        edited_data = frappe.parse_json(
            edited_data
        )

    if not isinstance(edited_data, dict):

        frappe.throw(
            "Invalid edited payroll data."
        )

    employer_values = edited_data.get(
        "employer_values"
    )

    employee_rows = edited_data.get(
        "employee_rows"
    )

    if (
        not isinstance(employer_values, list)
        or len(employer_values) != len(data["employer_columns"])
    ):

        frappe.throw(
            "Invalid employer preview values."
        )

    if (
        not isinstance(employee_rows, list)
        or len(employee_rows) != len(data["employee_rows"])
    ):

        frappe.throw(
            "Invalid employee preview rows."
        )

    for row in employee_rows:

        if (
            not isinstance(row, list)
            or len(row) != len(data["employee_columns"])
        ):

            frappe.throw(
                "Invalid employee preview columns."
            )

    # Only values are replaced.
    # Column labels always come from the server.

    data["employer_values"] = employer_values

    data["employee_rows"] = employee_rows

    return data


# ============================================================
# SECTION 9: PAYROLL PREVIEW API
# ============================================================

@frappe.whitelist()
def get_payroll_preview(payroll_entry_names):

    logger = frappe.logger()

    logger.info(
        "========== PAYROLL PREVIEW REQUESTED =========="
    )

    data = get_payroll_export_data(
        payroll_entry_names
    )

    return data


# ============================================================
# SECTION 10: GENERATE EXCEL WORKBOOK
# ============================================================

def generate_payroll_workbook(data):

    workbook = Workbook()

    worksheet = workbook.active

    worksheet.title = "Payroll Report"

    # --------------------------------------------------------
    # ROW 1: EMPLOYER HEADERS
    # --------------------------------------------------------

    worksheet.append(
        data["employer_columns"]
    )

    # --------------------------------------------------------
    # ROW 2: EMPLOYER VALUES
    # --------------------------------------------------------

    worksheet.append(
        data["employer_values"]
    )

    # --------------------------------------------------------
    # ROW 3: EMPLOYEE HEADERS
    # --------------------------------------------------------

    worksheet.append(
        data["employee_columns"]
    )

    # --------------------------------------------------------
    # ROW 4 ONWARD: EMPLOYEE VALUES
    # --------------------------------------------------------

    for row in data["employee_rows"]:

        worksheet.append(row)

    # --------------------------------------------------------
    # HEADER FORMATTING
    # --------------------------------------------------------

    for row_number in [1, 3]:

        for cell in worksheet[row_number]:

            cell.font = Font(
                bold=True
            )

            cell.alignment = Alignment(
                horizontal="center",
                vertical="center"
            )

    # --------------------------------------------------------
    # AMOUNT COLUMNS
    # --------------------------------------------------------

    amount_columns = [
        "G",
        "I",
        "J",
        "L",
        "M",
        "N"
    ]

    for column_letter in amount_columns:

        for row_number in range(
            2,
            worksheet.max_row + 1
        ):

            if row_number == 3:
                continue

            cell = worksheet[
                f"{column_letter}{row_number}"
            ]

            if cell.value not in (None, ""):

                try:

                    cell.value = float(
                        str(cell.value).replace(",", "")
                    )

                    cell.number_format = '#,##0.000'

                except (ValueError, TypeError):

                    pass

    # Extra Hours
    for row_number in range(
        4,
        worksheet.max_row + 1
    ):

        cell = worksheet[
            f"K{row_number}"
        ]

        if cell.value not in (None, ""):

            try:

                cell.value = float(
                    str(cell.value).replace(",", "")
                )

                cell.number_format = '#,##0.00'

            except (ValueError, TypeError):

                pass

    # --------------------------------------------------------
    # COLUMN WIDTHS
    # --------------------------------------------------------

    for column_index in range(
        1,
        worksheet.max_column + 1
    ):

        column_letter = get_column_letter(
            column_index
        )

        max_length = 0

        for row in worksheet.iter_rows(
            min_col=column_index,
            max_col=column_index
        ):

            for cell in row:

                if cell.value is not None:

                    max_length = max(
                        max_length,
                        len(str(cell.value))
                    )

        worksheet.column_dimensions[
            column_letter
        ].width = min(
            max_length + 3,
            35
        )

    return workbook


# ============================================================
# SECTION 11: DOWNLOAD PAYROLL EXCEL API
# ============================================================

@frappe.whitelist()
def download_payroll_excel(
    payroll_entry_names,
    edited_data=None
):

    logger = frappe.logger()

    logger.info(
        "========== PAYROLL EXCEL DOWNLOAD STARTED =========="
    )

    # Always fetch the original payroll data first.
    data = get_payroll_export_data(
        payroll_entry_names
    )

    # Apply the final values edited by the user in preview.
    if edited_data:

        data = apply_preview_edits(
            data,
            edited_data
        )

    # Generate Excel using the final preview values.
    workbook = generate_payroll_workbook(
        data
    )

    output = io.BytesIO()

    workbook.save(output)

    file_data = base64.b64encode(
        output.getvalue()
    ).decode("utf-8")

    logger.info(
        "Excel Employee Rows Exported: "
        + str(len(data["employee_rows"]))
    )

    logger.info(
        "========== PAYROLL EXCEL DOWNLOAD COMPLETED =========="
    )

    return {

        "file_name": "Payroll_Export.xlsx",

        "file_data": file_data

    }
