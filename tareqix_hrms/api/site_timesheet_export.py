import frappe
import json
from frappe import _


# =====================================================
# 1. SITE TIMESHEET EXPORT
# =====================================================

@frappe.whitelist()
def get_site_timesheet_export_data(filters=None):

    if isinstance(filters, str):
        filters = json.loads(filters or "[]")

    filters = filters or []

    # -------------------------------------------------
    # 2. FIELDS REQUIRED FOR EXPORT
    # -------------------------------------------------

    fields = [
        "name",
        "custom_emp_name",
        "custom_employee_name_",
        "custom_current_site",
        "custom_date",
        "custom_trade",
        "custom_civil_id",
        "custom_attendance",
        "custom_log_type",
        "custom_in_time",
        "custom_out_time",
        "custom_break_hrs",
        "custom_ot_day_hrs",
        "custom_ot_night_hrs",
        "custom_total_hrs",
        "custom_normal_hrs",
        "custom_rest_hrs",
        "custom_inout_log_record_"
    ]

    # -------------------------------------------------
    # 3. FETCH FILTERED RECORDS
    # -------------------------------------------------

    selected_records = frappe.get_list(
        "Site TimeSheet",
        filters=filters,
        fields=fields,
        order_by="custom_date asc, custom_emp_name asc, creation asc",
        limit_page_length=0
    )

    # -------------------------------------------------
    # 4. FETCH LINKED RECORDS
    #    This allows a linked OUT record to be included
    #    even if its date is outside the active filter.
    # -------------------------------------------------

    linked_names = list({
        row.get("custom_inout_log_record_")
        for row in selected_records
        if row.get("custom_inout_log_record_")
    })

    linked_records = []

    if linked_names:
        linked_records = frappe.get_list(
            "Site TimeSheet",
            filters={"name": ["in", linked_names]},
            fields=fields,
            limit_page_length=0
        )

    all_records = {
        row.name: row
        for row in selected_records + linked_records
    }

    # -------------------------------------------------
    # 5. PREPARE IN / OUT PAIRS
    # -------------------------------------------------

    export_rows = []
    processed = set()

    def make_export_row(in_record=None, out_record=None):

        source = in_record or out_record

        return {
            "Employee ID": source.get("custom_emp_name") or "",
            "Employee Name": source.get("custom_employee_name_") or "",
            "Trade": source.get("custom_trade") or "",
            "Civil ID": source.get("custom_civil_id") or "",
            "Site": source.get("custom_current_site") or "",
            "Date": source.get("custom_date") or "",
            "Attendance": source.get("custom_attendance") or "",

            "IN": (
                in_record.get("custom_in_time") or ""
                if in_record else ""
            ),

            "OUT": (
                out_record.get("custom_out_time") or ""
                if out_record else ""
            ),

            "Break": (
                in_record.get("custom_break_hrs") or ""
                if in_record else ""
            ),

            "OT Day": (
                in_record.get("custom_ot_day_hrs") or ""
                if in_record else ""
            ),

            "OT Night": (
                in_record.get("custom_ot_night_hrs") or ""
                if in_record else ""
            ),

            "Total Hrs": (
                out_record.get("custom_total_hrs") or ""
                if out_record else ""
            ),

            "Normal Hrs": (
                out_record.get("custom_normal_hrs") or ""
                if out_record else ""
            ),

            "Rest Hrs": (
                out_record.get("custom_rest_hrs") or ""
                if out_record else ""
            ),

            "IN Record": in_record.name if in_record else "",
            "OUT Record": out_record.name if out_record else ""
        }

    # -------------------------------------------------
    # 6. PROCESS SELECTED RECORDS
    # -------------------------------------------------

    for record in selected_records:

        if record.name in processed:
            continue

        log_type = (record.get("custom_log_type") or "").upper()
        linked_name = record.get("custom_inout_log_record_")

        if log_type == "IN":

            in_record = record
            out_record = all_records.get(linked_name)

            # Validate linked OUT record
            if out_record:
                valid_pair = (
                    (out_record.get("custom_log_type") or "").upper() == "OUT"
                    and out_record.get("custom_emp_name")
                    == in_record.get("custom_emp_name")
                )

                if not valid_pair:
                    out_record = None

            export_rows.append(
                make_export_row(in_record, out_record)
            )

            processed.add(in_record.name)

            if out_record:
                processed.add(out_record.name)

        elif log_type == "OUT":

            out_record = record
            in_record = all_records.get(linked_name)

            # Validate linked IN record
            if in_record:
                valid_pair = (
                    (in_record.get("custom_log_type") or "").upper() == "IN"
                    and in_record.get("custom_emp_name")
                    == out_record.get("custom_emp_name")
                )

                if not valid_pair:
                    in_record = None

            # Avoid exporting the same pair twice
            if in_record and in_record.name in processed:
                processed.add(out_record.name)
                continue

            export_rows.append(
                make_export_row(in_record, out_record)
            )

            processed.add(out_record.name)

            if in_record:
                processed.add(in_record.name)

    # -------------------------------------------------
    # 7. RETURN EXPORT DATA
    # -------------------------------------------------

    return {
        "columns": [
            "Employee ID",
            "Employee Name",
            "Trade",
            "Civil ID",
            "Site",
            "Date",
            "Attendance",
            "IN",
            "OUT",
            "Break",
            "OT Day",
            "OT Night",
            "Total Hrs",
            "Normal Hrs",
            "Rest Hrs",
            "IN Record",
            "OUT Record"
        ],
        "rows": export_rows,
        "total": len(export_rows)
    }