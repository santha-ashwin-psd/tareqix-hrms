
# """Vendor Employee Working Hours.

# Working hours are fetched directly from Site TimeSheet.
# Employee master is used only for Employee Name, Vendor, Employee Type and Company details.
# """

# import frappe
# from frappe import _
# from frappe.utils import flt, getdate


# def execute(filters=None):
# 	filters = frappe._dict(filters or {})

# 	if not filters.from_date or not filters.to_date:
# 		frappe.throw(_("From Date and To Date are required"))

# 	if getdate(filters.from_date) > getdate(filters.to_date):
# 		frappe.throw(_("From Date cannot be after To Date"))

# 	days = get_day_rows(filters)

# 	summary_view = bool(filters.get("summary_view"))

# 	data = summarise(days) if summary_view else days

# 	return get_columns(summary_view), data, None, None, get_report_summary(days)


# def get_columns(summary_view):
# 	cols = [
# 		{"label": _("Employee"), "fieldname": "employee", "fieldtype": "Link", "options": "Employee", "width": 120},
# 		{"label": _("Employee Name"), "fieldname": "employee_name", "fieldtype": "Data", "width": 170},
# 		{"label": _("Employee Type"), "fieldname": "employee_type", "fieldtype": "Data", "width": 130},
# 		{"label": _("Vendor"), "fieldname": "vendor", "fieldtype": "Link", "options": "Supplier", "width": 150},
# 		{"label": _("Company"), "fieldname": "company", "fieldtype": "Link", "options": "Company", "width": 150},
# 	]

# 	if summary_view:
# 		cols += [
# 			{"label": _("Days Worked"), "fieldname": "days", "fieldtype": "Int", "width": 100},
# 			{"label": _("Total Hours"), "fieldname": "hours", "fieldtype": "Float", "precision": 2, "width": 110},
# 			{"label": _("Avg Hours / Day"), "fieldname": "avg_hours", "fieldtype": "Float", "precision": 2, "width": 120},
# 			{"label": _("Days With Issues"), "fieldname": "issue_days", "fieldtype": "Int", "width": 120},
# 		]

# 	else:
# 		cols += [
# 			{"label": _("Date"), "fieldname": "date", "fieldtype": "Date", "width": 110},
# 			{"label": _("Site"), "fieldname": "site", "fieldtype": "Data", "width": 140},
# 			{"label": _("Trade"), "fieldname": "trade", "fieldtype": "Link", "options": "Designation", "width": 120},
# 			{"label": _("Civil ID"), "fieldname": "civil_id", "fieldtype": "Data", "width": 130},
# 			{"label": _("First IN"), "fieldname": "first_in", "fieldtype": "Data", "width": 160},
# 			{"label": _("Last OUT"), "fieldname": "last_out", "fieldtype": "Data", "width": 160},
# 			{"label": _("Normal Hrs"), "fieldname": "normal_hours", "fieldtype": "Data", "width": 110},
# 			{"label": _("Total Hrs"), "fieldname": "hours", "fieldtype": "Float", "precision": 2, "width": 110},
# 			{"label": _("Status"), "fieldname": "status", "fieldtype": "Data", "width": 120},
# 			{"label": _("Rest Hours"), "fieldname": "rest_hours", "fieldtype": "Data", "width": 110},
# 		]

# 	return cols


# def get_employees(filters):
# 	conditions = [
# 		"(status != 'Left' OR relieving_date >= %(from_date)s)",
# 		"IFNULL(custom_employee_type, '') != ''"
# 	]

# 	if filters.get("employee_type"):
# 		conditions.append("custom_employee_type = %(employee_type)s")

# 	if filters.get("employee"):
# 		conditions.append("name = %(employee)s")

# 	if filters.get("company"):
# 		conditions.append("company = %(company)s")

# 	if filters.get("vendor"):
# 		conditions.append("vendor = %(vendor)s")

# 	return frappe.db.sql(
# 		f"""
# 		SELECT
# 			name AS employee,
# 			employee_name,
# 			custom_employee_type AS employee_type,
# 			vendor,
# 			company
# 		FROM `tabEmployee`
# 		WHERE {" AND ".join(conditions)}
# 		""",
# 		filters,
# 		as_dict=True,
# 	)


# def duration_to_hours(value):
# 	"""Convert HH:MM:SS or HH:MM duration into decimal hours."""

# 	if value is None or value == "":
# 		return 0.0

# 	value = str(value).strip()

# 	if ":" in value:
# 		parts = value.split(":")

# 		if len(parts) == 3:
# 			hours = flt(parts[0])
# 			minutes = flt(parts[1])
# 			seconds = flt(parts[2])

# 			return flt(hours + minutes / 60 + seconds / 3600, 2)

# 		if len(parts) == 2:
# 			hours = flt(parts[0])
# 			minutes = flt(parts[1])

# 			return flt(hours + minutes / 60, 2)

# 	return flt(value, 2)


# def get_day_rows(filters):
# 	employees = {
# 		e.employee: e
# 		for e in get_employees(filters)
# 	}

# 	if not employees:
# 		return []

# 	# Fetch records directly from Site TimeSheet
# 	# Employees are filtered by Employee Type (if selected) in get_employees.

# 	timesheets = frappe.get_all(
# 		"Site TimeSheet",
# 		filters={
# 			"custom_emp_name": ["in", list(employees)],
# 			"custom_date": [
# 				"between",
# 				[getdate(filters.from_date), getdate(filters.to_date)]
# 			],
# 		},
# 		fields=[
# 			"name",
# 			"custom_current_site",
# 			"custom_date",
# 			"custom_emp_name",
# 			"custom_trade",
# 			"custom_civil_id",
# 			"custom_attendance",
# 			"custom_in_time",
# 			"custom_out_time",
# 			"custom_total_hrs",
# 			"custom_rest_hrs",
# 			"custom_normal_hrs",
# 		],
# 		order_by="custom_date, custom_emp_name",
# 	)

# 	rows = []

# 	for ts in timesheets:

# 		employee_id = ts.custom_emp_name
# 		emp = employees.get(employee_id)

# 		if not emp:
# 			continue

# 		total_hours = duration_to_hours(ts.custom_total_hrs)
# 		rest_hours = duration_to_hours(ts.custom_rest_hrs)
# 		total_hours = flt(total_hours + rest_hours, 2)

# 		# Combine Date and Time into the same cell
# 		in_datetime = (
# 			f"{getdate(ts.custom_date)} {ts.custom_in_time}"
# 			if ts.custom_in_time else ""
# 		)

# 		out_datetime = (
# 			f"{getdate(ts.custom_date)} {ts.custom_out_time}"
# 			if ts.custom_out_time else ""
# 		)

# 		rows.append({
# 			"employee": employee_id,
# 			"employee_name": emp.employee_name,
# 			"employee_type": emp.employee_type,
# 			"vendor": emp.vendor,
# 			"company": emp.company,

# 			"site": ts.custom_current_site,
# 			"trade": ts.custom_trade,
# 			"civil_id": ts.custom_civil_id,

# 			"date": ts.custom_date,
# 			"first_in": in_datetime,
# 			"last_out": out_datetime,

# 			"normal_hours": ts.custom_normal_hrs,
# 			"hours": total_hours,

# 			"status": ts.custom_attendance or "Not Set",

# 			# Display Break Hours directly without conversion
# 			"rest_hours": ts.custom_rest_hrs,
# 		})

# 	rows.sort(
# 		key=lambda r: (
# 			r["employee_name"] or "",
# 			r["date"]
# 		)
# 	)

# 	return rows


# def summarise(days):
# 	out = {}

# 	for r in days:

# 		s = out.setdefault(
# 			r["employee"],
# 			{
# 				"employee": r["employee"],
# 				"employee_name": r["employee_name"],
# 				"employee_type": r["employee_type"],
# 				"vendor": r["vendor"],
# 				"company": r["company"],
# 				"days": 0,
# 				"hours": 0.0,
# 				"issue_days": 0,
# 			},
# 		)

# 		if r["hours"] > 0:
# 			s["days"] += 1

# 		s["hours"] += r["hours"]

# 		if r["status"] in ("Absent", "Sick", "Leave"):
# 			s["issue_days"] += 1

# 	rows = sorted(
# 		out.values(),
# 		key=lambda s: s["employee_name"] or ""
# 	)

# 	for s in rows:
# 		s["hours"] = flt(s["hours"], 2)

# 		s["avg_hours"] = (
# 			flt(s["hours"] / s["days"], 2)
# 			if s["days"]
# 			else 0
# 		)

# 	return rows


# def get_report_summary(days):
# 	total = flt(sum(r["hours"] for r in days), 2)

# 	employees = len({
# 		r["employee"] for r in days
# 	})

# 	issues = sum(
# 		1 for r in days
# 		if r["status"] in ("Absent", "Sick", "Leave")
# 	)

# 	return [
# 		{
# 			"value": employees,
# 			"label": _("Employees"),
# 			"datatype": "Int",
# 			"indicator": "Blue"
# 		},
# 		{
# 			"value": total,
# 			"label": _("Total Hours"),
# 			"datatype": "Float",
# 			"indicator": "Green"
# 		},
# 		{
# 			"value": issues,
# 			"label": _("Days With Issues"),
# 			"datatype": "Int",
# 			"indicator": "Red" if issues else "Green",
# 		},
# 	]


























# """Vendor Employee Working Hours.

# Working hours are fetched directly from Site TimeSheet.
# Employee master is used only for Employee Name, Vendor, Employee Type and Company details.
# """

# import frappe
# from frappe import _
# from frappe.utils import flt, getdate


# def execute(filters=None):
# 	filters = frappe._dict(filters or {})

# 	if not filters.from_date or not filters.to_date:
# 		frappe.throw(_("From Date and To Date are required"))

# 	if getdate(filters.from_date) > getdate(filters.to_date):
# 		frappe.throw(_("From Date cannot be after To Date"))

# 	days = get_day_rows(filters)

# 	summary_view = bool(filters.get("summary_view"))

# 	data = summarise(days) if summary_view else days

# 	return get_columns(summary_view), data, None, None, get_report_summary(days)


# def get_columns(summary_view):
# 	cols = [
# 		{"label": _("Employee"), "fieldname": "employee", "fieldtype": "Link", "options": "Employee", "width": 120},
# 		{"label": _("Employee Name"), "fieldname": "employee_name", "fieldtype": "Data", "width": 170},
# 		{"label": _("Employee Type"), "fieldname": "employee_type", "fieldtype": "Data", "width": 130},
# 		{"label": _("Vendor"), "fieldname": "vendor", "fieldtype": "Link", "options": "Supplier", "width": 150},
# 		{"label": _("Company"), "fieldname": "company", "fieldtype": "Link", "options": "Company", "width": 150},
# 	]

# 	if summary_view:
# 		cols += [
# 			{"label": _("Days Worked"), "fieldname": "days", "fieldtype": "Int", "width": 100},
# 			{"label": _("Total Hours"), "fieldname": "hours", "fieldtype": "Float", "precision": 2, "width": 110},
# 			{"label": _("Avg Hours / Day"), "fieldname": "avg_hours", "fieldtype": "Float", "precision": 2, "width": 120},
# 			{"label": _("Days With Issues"), "fieldname": "issue_days", "fieldtype": "Int", "width": 120},
# 		]

# 	else:
# 		cols += [
# 			{"label": _("Date"), "fieldname": "date", "fieldtype": "Date", "width": 110},
# 			{"label": _("Site"), "fieldname": "site", "fieldtype": "Data", "width": 140},
# 			{"label": _("Trade"), "fieldname": "trade", "fieldtype": "Link", "options": "Designation", "width": 120},
# 			{"label": _("Civil ID"), "fieldname": "civil_id", "fieldtype": "Data", "width": 130},
# 			{"label": _("First IN"), "fieldname": "first_in", "fieldtype": "Data", "width": 160},
# 			{"label": _("Last OUT"), "fieldname": "last_out", "fieldtype": "Data", "width": 160},
# 			{"label": _("Normal Hrs"), "fieldname": "normal_hours", "fieldtype": "Data", "width": 110},
# 			{"label": _("Total Hrs"), "fieldname": "hours", "fieldtype": "Float", "precision": 2, "width": 110},
# 			{"label": _("Status"), "fieldname": "status", "fieldtype": "Data", "width": 120},
# 			{"label": _("Rest Hours"), "fieldname": "rest_hours", "fieldtype": "Data", "width": 110},
# 		]

# 	return cols


# def get_employees(filters):
# 	conditions = [
# 		"(status != 'Left' OR relieving_date >= %(from_date)s)",
# 		"IFNULL(custom_employee_type, '') != ''"
# 	]

# 	if filters.get("employee_type"):
# 		conditions.append("custom_employee_type = %(employee_type)s")

# 	if filters.get("employee"):
# 		conditions.append("name = %(employee)s")

# 	if filters.get("company"):
# 		conditions.append("company = %(company)s")

# 	if filters.get("vendor"):
# 		conditions.append("vendor = %(vendor)s")

# 	return frappe.db.sql(
# 		f"""
# 		SELECT
# 			name AS employee,
# 			employee_name,
# 			custom_employee_type AS employee_type,
# 			vendor,
# 			company,
# 			holiday_list
# 		FROM `tabEmployee`
# 		WHERE {" AND ".join(conditions)}
# 		""",
# 		filters,
# 		as_dict=True,
# 	)


# def duration_to_hours(value):
# 	"""Convert HH:MM:SS or HH:MM duration into decimal hours."""

# 	if value is None or value == "":
# 		return 0.0

# 	value = str(value).strip()

# 	if ":" in value:
# 		parts = value.split(":")

# 		if len(parts) == 3:
# 			hours = flt(parts[0])
# 			minutes = flt(parts[1])
# 			seconds = flt(parts[2])

# 			return flt(hours + minutes / 60 + seconds / 3600, 2)

# 		if len(parts) == 2:
# 			hours = flt(parts[0])
# 			minutes = flt(parts[1])

# 			return flt(hours + minutes / 60, 2)

# 	return flt(value, 2)


# # NEW: one query for ALL holiday lists used by the employees in this report.
# # Returns {holiday_list: {"YYYY-MM-DD": "W" (weekly off) | "G" (govt holiday)}}
# def get_holiday_maps(holiday_lists, from_date, to_date):
# 	holiday_lists = tuple({h for h in holiday_lists if h})

# 	if not holiday_lists:
# 		return {}

# 	rows = frappe.db.sql(
# 		"""
# 		SELECT parent, holiday_date, weekly_off
# 		FROM `tabHoliday`
# 		WHERE parenttype = 'Holiday List'
# 			AND parent IN %(lists)s
# 			AND holiday_date BETWEEN %(from_date)s AND %(to_date)s
# 		""",
# 		{"lists": holiday_lists, "from_date": from_date, "to_date": to_date},
# 		as_dict=True,
# 	)

# 	out = {}

# 	for r in rows:
# 		out.setdefault(r.parent, {})[str(r.holiday_date)] = "W" if r.weekly_off else "G"

# 	return out


# def get_day_rows(filters):
# 	employees = {
# 		e.employee: e
# 		for e in get_employees(filters)
# 	}

# 	if not employees:
# 		return []

# 	from_date = getdate(filters.from_date)
# 	to_date = getdate(filters.to_date)

# 	# NEW: resolve each employee's holiday list (fallback: company default),
# 	# then load every holiday in a single query
# 	company_default = {
# 		c.name: c.default_holiday_list
# 		for c in frappe.get_all("Company", fields=["name", "default_holiday_list"], limit_page_length=0)
# 	}

# 	for e in employees.values():
# 		e["holiday_list"] = e.holiday_list or company_default.get(e.company)

# 	holiday_maps = get_holiday_maps(
# 		[e.holiday_list for e in employees.values()], from_date, to_date
# 	)

# 	# Fetch records directly from Site TimeSheet
# 	# Employees are filtered by Employee Type (if selected) in get_employees.

# 	timesheets = frappe.get_all(
# 		"Site TimeSheet",
# 		filters={
# 			"custom_emp_name": ["in", list(employees)],
# 			"custom_date": [
# 				"between",
# 				[from_date, to_date]
# 			],
# 		},
# 		fields=[
# 			"name",
# 			"custom_current_site",
# 			"custom_date",
# 			"custom_emp_name",
# 			"custom_trade",
# 			"custom_civil_id",
# 			"custom_attendance",
# 			"custom_in_time",
# 			"custom_out_time",
# 			"custom_total_hrs",
# 			"custom_rest_hrs",
# 			"custom_normal_hrs",
# 		],
# 		order_by="custom_date, custom_emp_name",
# 		limit_page_length=0,
# 	)

# 	rows = []

# 	for ts in timesheets:

# 		employee_id = ts.custom_emp_name
# 		emp = employees.get(employee_id)

# 		if not emp:
# 			continue

# 		total_hours = duration_to_hours(ts.custom_total_hrs)
# 		rest_hours = duration_to_hours(ts.custom_rest_hrs)
# 		total_hours = flt(total_hours + rest_hours, 2)

# 		# CHANGED: parse the date once per row instead of twice
# 		date_str = str(ts.custom_date)

# 		# Combine Date and Time into the same cell
# 		in_datetime = (
# 			f"{date_str} {ts.custom_in_time}"
# 			if ts.custom_in_time else ""
# 		)

# 		out_datetime = (
# 			f"{date_str} {ts.custom_out_time}"
# 			if ts.custom_out_time else ""
# 		)

# 		rows.append({
# 			"employee": employee_id,
# 			"employee_name": emp.employee_name,
# 			"employee_type": emp.employee_type,
# 			"vendor": emp.vendor,
# 			"company": emp.company,

# 			"site": ts.custom_current_site,
# 			"trade": ts.custom_trade,
# 			"civil_id": ts.custom_civil_id,

# 			"date": ts.custom_date,
# 			"first_in": in_datetime,
# 			"last_out": out_datetime,

# 			"normal_hours": ts.custom_normal_hrs,
# 			"hours": total_hours,

# 			"status": ts.custom_attendance or "Not Set",

# 			# Display Break Hours directly without conversion
# 			"rest_hours": ts.custom_rest_hrs,

# 			# NEW: used by the print format ("W" weekly off / "G" govt holiday).
# 			# Same dict object is shared by all rows of an employee (no extra memory).
# 			"holidays": holiday_maps.get(emp.holiday_list, {}),
# 		})

# 	rows.sort(
# 		key=lambda r: (
# 			r["employee_name"] or "",
# 			r["date"]
# 		)
# 	)

# 	return rows


# def summarise(days):
# 	out = {}

# 	for r in days:

# 		s = out.setdefault(
# 			r["employee"],
# 			{
# 				"employee": r["employee"],
# 				"employee_name": r["employee_name"],
# 				"employee_type": r["employee_type"],
# 				"vendor": r["vendor"],
# 				"company": r["company"],
# 				"days": 0,
# 				"hours": 0.0,
# 				"issue_days": 0,
# 			},
# 		)

# 		if r["hours"] > 0:
# 			s["days"] += 1

# 		s["hours"] += r["hours"]

# 		if r["status"] in ("Absent", "Sick", "Leave"):
# 			s["issue_days"] += 1

# 	rows = sorted(
# 		out.values(),
# 		key=lambda s: s["employee_name"] or ""
# 	)

# 	for s in rows:
# 		s["hours"] = flt(s["hours"], 2)

# 		s["avg_hours"] = (
# 			flt(s["hours"] / s["days"], 2)
# 			if s["days"]
# 			else 0
# 		)

# 	return rows


# def get_report_summary(days):
# 	# CHANGED: one pass over the rows instead of three
# 	total = 0.0
# 	issues = 0
# 	emp_ids = set()

# 	for r in days:
# 		total += r["hours"]
# 		emp_ids.add(r["employee"])

# 		if r["status"] in ("Absent", "Sick", "Leave"):
# 			issues += 1

# 	total = flt(total, 2)
# 	employees = len(emp_ids)

# 	return [
# 		{
# 			"value": employees,
# 			"label": _("Employees"),
# 			"datatype": "Int",
# 			"indicator": "Blue"
# 		},
# 		{
# 			"value": total,
# 			"label": _("Total Hours"),
# 			"datatype": "Float",
# 			"indicator": "Green"
# 		},
# 		{
# 			"value": issues,
# 			"label": _("Days With Issues"),
# 			"datatype": "Int",
# 			"indicator": "Red" if issues else "Green",
# 		},
# 	]




































# """Vendor Employee Working Hours.

# Working hours are fetched directly from Site TimeSheet.
# Employee master is used only for Employee Name, Vendor, Employee Type and Company details.
# """

# import json

# import frappe
# from frappe import _
# from frappe.utils import flt, getdate


# def execute(filters=None):
# 	filters = frappe._dict(filters or {})

# 	if not filters.from_date or not filters.to_date:
# 		frappe.throw(_("From Date and To Date are required"))

# 	if getdate(filters.from_date) > getdate(filters.to_date):
# 		frappe.throw(_("From Date cannot be after To Date"))

# 	days = get_day_rows(filters)

# 	summary_view = bool(filters.get("summary_view"))

# 	data = summarise(days) if summary_view else days

# 	return get_columns(summary_view), data, None, None, get_report_summary(days)


# def get_columns(summary_view):
# 	cols = [
# 		{"label": _("Employee"), "fieldname": "employee", "fieldtype": "Link", "options": "Employee", "width": 120},
# 		{"label": _("Employee Name"), "fieldname": "employee_name", "fieldtype": "Data", "width": 170},
# 		{"label": _("Employee Type"), "fieldname": "employee_type", "fieldtype": "Data", "width": 130},
# 		{"label": _("Vendor"), "fieldname": "vendor", "fieldtype": "Link", "options": "Supplier", "width": 150},
# 		{"label": _("Company"), "fieldname": "company", "fieldtype": "Link", "options": "Company", "width": 150},
# 	]

# 	if summary_view:
# 		cols += [
# 			{"label": _("Days Worked"), "fieldname": "days", "fieldtype": "Int", "width": 100},
# 			{"label": _("Total Hours"), "fieldname": "hours", "fieldtype": "Float", "precision": 2, "width": 110},
# 			{"label": _("Avg Hours / Day"), "fieldname": "avg_hours", "fieldtype": "Float", "precision": 2, "width": 120},
# 			{"label": _("Days With Issues"), "fieldname": "issue_days", "fieldtype": "Int", "width": 120},
# 		]

# 	else:
# 		cols += [
# 			{"label": _("Date"), "fieldname": "date", "fieldtype": "Date", "width": 110},
# 			{"label": _("Site"), "fieldname": "site", "fieldtype": "Data", "width": 140},
# 			{"label": _("Trade"), "fieldname": "trade", "fieldtype": "Link", "options": "Designation", "width": 120},
# 			{"label": _("Civil ID"), "fieldname": "civil_id", "fieldtype": "Data", "width": 130},
# 			{"label": _("First IN"), "fieldname": "first_in", "fieldtype": "Data", "width": 160},
# 			{"label": _("Last OUT"), "fieldname": "last_out", "fieldtype": "Data", "width": 160},
# 			{"label": _("Normal Hrs"), "fieldname": "normal_hours", "fieldtype": "Data", "width": 110},
# 			{"label": _("Total Hrs"), "fieldname": "hours", "fieldtype": "Float", "precision": 2, "width": 110},
# 			{"label": _("Status"), "fieldname": "status", "fieldtype": "Data", "width": 120},
# 			{"label": _("Rest Hours"), "fieldname": "rest_hours", "fieldtype": "Data", "width": 110},
# 			# CHANGED: hidden column so the holiday data always reaches the print format
# 			{"label": _("Holidays"), "fieldname": "holidays", "fieldtype": "Data", "hidden": 1, "width": 0},
# 		]

# 	return cols


# def get_employees(filters):
# 	conditions = [
# 		"(status != 'Left' OR relieving_date >= %(from_date)s)",
# 		"IFNULL(custom_employee_type, '') != ''"
# 	]

# 	if filters.get("employee_type"):
# 		conditions.append("custom_employee_type = %(employee_type)s")

# 	if filters.get("employee"):
# 		conditions.append("name = %(employee)s")

# 	if filters.get("company"):
# 		conditions.append("company = %(company)s")

# 	if filters.get("vendor"):
# 		conditions.append("vendor = %(vendor)s")

# 	return frappe.db.sql(
# 		f"""
# 		SELECT
# 			name AS employee,
# 			employee_name,
# 			custom_employee_type AS employee_type,
# 			vendor,
# 			company,
# 			holiday_list
# 		FROM `tabEmployee`
# 		WHERE {" AND ".join(conditions)}
# 		""",
# 		filters,
# 		as_dict=True,
# 	)


# def duration_to_hours(value):
# 	"""Convert HH:MM:SS or HH:MM duration into decimal hours."""

# 	if value is None or value == "":
# 		return 0.0

# 	value = str(value).strip()

# 	if ":" in value:
# 		parts = value.split(":")

# 		if len(parts) == 3:
# 			hours = flt(parts[0])
# 			minutes = flt(parts[1])
# 			seconds = flt(parts[2])

# 			return flt(hours + minutes / 60 + seconds / 3600, 2)

# 		if len(parts) == 2:
# 			hours = flt(parts[0])
# 			minutes = flt(parts[1])

# 			return flt(hours + minutes / 60, 2)

# 	return flt(value, 2)


# # One query for ALL holiday lists used by the employees in this report.
# # Returns {holiday_list: JSON text of {"YYYY-MM-DD": "W" | "G"}}
# # CHANGED: a date that is both a weekly off and a govt holiday is always "G" (purple);
# #          the result is stored as JSON text so it survives the print path.
# def get_holiday_maps(holiday_lists, from_date, to_date):
# 	holiday_lists = tuple({h for h in holiday_lists if h})

# 	if not holiday_lists:
# 		return {}

# 	rows = frappe.db.sql(
# 		"""
# 		SELECT parent, holiday_date, weekly_off
# 		FROM `tabHoliday`
# 		WHERE parenttype = 'Holiday List'
# 			AND parent IN %(lists)s
# 			AND holiday_date BETWEEN %(from_date)s AND %(to_date)s
# 		""",
# 		{"lists": holiday_lists, "from_date": from_date, "to_date": to_date},
# 		as_dict=True,
# 	)

# 	out = {}

# 	for r in rows:
# 		day_map = out.setdefault(r.parent, {})
# 		key = str(r.holiday_date)
# 		kind = "W" if r.weekly_off else "G"

# 		# government holiday always wins over weekly off
# 		if kind == "G" or day_map.get(key) != "G":
# 			day_map[key] = kind

# 	return {hl: json.dumps(m) for hl, m in out.items()}


# def get_day_rows(filters):
# 	employees = {
# 		e.employee: e
# 		for e in get_employees(filters)
# 	}

# 	if not employees:
# 		return []

# 	from_date = getdate(filters.from_date)
# 	to_date = getdate(filters.to_date)

# 	# Resolve each employee's holiday list (fallback: company default),
# 	# then load every holiday in a single query
# 	company_default = {
# 		c.name: c.default_holiday_list
# 		for c in frappe.get_all("Company", fields=["name", "default_holiday_list"], limit_page_length=0)
# 	}

# 	for e in employees.values():
# 		e["holiday_list"] = e.holiday_list or company_default.get(e.company)

# 	holiday_maps = get_holiday_maps(
# 		[e.holiday_list for e in employees.values()], from_date, to_date
# 	)

# 	# Fetch records directly from Site TimeSheet
# 	# Employees are filtered by Employee Type (if selected) in get_employees.

# 	timesheets = frappe.get_all(
# 		"Site TimeSheet",
# 		filters={
# 			"custom_emp_name": ["in", list(employees)],
# 			"custom_date": [
# 				"between",
# 				[from_date, to_date]
# 			],
# 		},
# 		fields=[
# 			"name",
# 			"custom_current_site",
# 			"custom_date",
# 			"custom_emp_name",
# 			"custom_trade",
# 			"custom_civil_id",
# 			"custom_attendance",
# 			"custom_in_time",
# 			"custom_out_time",
# 			"custom_total_hrs",
# 			"custom_rest_hrs",
# 			"custom_normal_hrs",
# 		],
# 		order_by="custom_date, custom_emp_name",
# 		limit_page_length=0,
# 	)

# 	rows = []

# 	for ts in timesheets:

# 		employee_id = ts.custom_emp_name
# 		emp = employees.get(employee_id)

# 		if not emp:
# 			continue

# 		total_hours = duration_to_hours(ts.custom_total_hrs)
# 		rest_hours = duration_to_hours(ts.custom_rest_hrs)
# 		total_hours = flt(total_hours + rest_hours, 2)

# 		date_str = str(ts.custom_date)

# 		# Combine Date and Time into the same cell
# 		in_datetime = (
# 			f"{date_str} {ts.custom_in_time}"
# 			if ts.custom_in_time else ""
# 		)

# 		out_datetime = (
# 			f"{date_str} {ts.custom_out_time}"
# 			if ts.custom_out_time else ""
# 		)

# 		rows.append({
# 			"employee": employee_id,
# 			"employee_name": emp.employee_name,
# 			"employee_type": emp.employee_type,
# 			"vendor": emp.vendor,
# 			"company": emp.company,

# 			"site": ts.custom_current_site,
# 			"trade": ts.custom_trade,
# 			"civil_id": ts.custom_civil_id,

# 			"date": ts.custom_date,
# 			"first_in": in_datetime,
# 			"last_out": out_datetime,

# 			"normal_hours": ts.custom_normal_hrs,
# 			"hours": total_hours,

# 			"status": ts.custom_attendance or "Not Set",

# 			# Display Break Hours directly without conversion
# 			"rest_hours": ts.custom_rest_hrs,

# 			# CHANGED: JSON text ('{"2026-12-05": "W", "2026-12-18": "G"}') instead of a dict
# 			"holidays": holiday_maps.get(emp.holiday_list, "{}"),
# 		})

# 	rows.sort(
# 		key=lambda r: (
# 			r["employee_name"] or "",
# 			r["date"]
# 		)
# 	)

# 	return rows


# def summarise(days):
# 	out = {}

# 	for r in days:

# 		s = out.setdefault(
# 			r["employee"],
# 			{
# 				"employee": r["employee"],
# 				"employee_name": r["employee_name"],
# 				"employee_type": r["employee_type"],
# 				"vendor": r["vendor"],
# 				"company": r["company"],
# 				"days": 0,
# 				"hours": 0.0,
# 				"issue_days": 0,
# 			},
# 		)

# 		if r["hours"] > 0:
# 			s["days"] += 1

# 		s["hours"] += r["hours"]

# 		if r["status"] in ("Absent", "Sick", "Leave"):
# 			s["issue_days"] += 1

# 	rows = sorted(
# 		out.values(),
# 		key=lambda s: s["employee_name"] or ""
# 	)

# 	for s in rows:
# 		s["hours"] = flt(s["hours"], 2)

# 		s["avg_hours"] = (
# 			flt(s["hours"] / s["days"], 2)
# 			if s["days"]
# 			else 0
# 		)

# 	return rows


# def get_report_summary(days):
# 	total = 0.0
# 	issues = 0
# 	emp_ids = set()

# 	for r in days:
# 		total += r["hours"]
# 		emp_ids.add(r["employee"])

# 		if r["status"] in ("Absent", "Sick", "Leave"):
# 			issues += 1

# 	total = flt(total, 2)
# 	employees = len(emp_ids)

# 	return [
# 		{
# 			"value": employees,
# 			"label": _("Employees"),
# 			"datatype": "Int",
# 			"indicator": "Blue"
# 		},
# 		{
# 			"value": total,
# 			"label": _("Total Hours"),
# 			"datatype": "Float",
# 			"indicator": "Green"
# 		},
# 		{
# 			"value": issues,
# 			"label": _("Days With Issues"),
# 			"datatype": "Int",
# 			"indicator": "Red" if issues else "Green",
# 		},
# 	]
































"""Vendor Employee Working Hours.

Working hours are fetched directly from Site TimeSheet.
Employee master is used only for Employee Name, Vendor, Employee Type and Company details.
"""

import json

import frappe
from frappe import _
from frappe.utils import cint, flt, getdate


def execute(filters=None):
	filters = frappe._dict(filters or {})

	if not filters.from_date or not filters.to_date:
		frappe.throw(_("From Date and To Date are required"))

	if getdate(filters.from_date) > getdate(filters.to_date):
		frappe.throw(_("From Date cannot be after To Date"))

	days = get_day_rows(filters)

	summary_view = bool(filters.get("summary_view"))

	data = summarise(days) if summary_view else days

	return get_columns(summary_view), data, None, None, get_report_summary(days)


def get_columns(summary_view):
	cols = [
		{"label": _("Employee"), "fieldname": "employee", "fieldtype": "Link", "options": "Employee", "width": 120},
		{"label": _("Employee Name"), "fieldname": "employee_name", "fieldtype": "Data", "width": 170},
		{"label": _("Employee Type"), "fieldname": "employee_type", "fieldtype": "Data", "width": 130},
		{"label": _("Vendor"), "fieldname": "vendor", "fieldtype": "Link", "options": "Supplier", "width": 150},
		{"label": _("Company"), "fieldname": "company", "fieldtype": "Link", "options": "Company", "width": 150},
	]

	if summary_view:
		cols += [
			{"label": _("Days Worked"), "fieldname": "days", "fieldtype": "Int", "width": 100},
			{"label": _("Total Hours"), "fieldname": "hours", "fieldtype": "Float", "precision": 2, "width": 110},
			{"label": _("Avg Hours / Day"), "fieldname": "avg_hours", "fieldtype": "Float", "precision": 2, "width": 120},
			{"label": _("Days With Issues"), "fieldname": "issue_days", "fieldtype": "Int", "width": 120},
		]

	else:
		cols += [
			{"label": _("Date"), "fieldname": "date", "fieldtype": "Date", "width": 110},
			{"label": _("Site"), "fieldname": "site", "fieldtype": "Data", "width": 140},
			{"label": _("Trade"), "fieldname": "trade", "fieldtype": "Link", "options": "Designation", "width": 120},
			{"label": _("Civil ID"), "fieldname": "civil_id", "fieldtype": "Data", "width": 130},
        	{"label": _("Nationality"), "fieldname": "nationality", "fieldtype": "Data", "width": 120},
			{"label": _("First IN"), "fieldname": "first_in", "fieldtype": "Data", "width": 160},
			{"label": _("Last OUT"), "fieldname": "last_out", "fieldtype": "Data", "width": 160},
			{"label": _("Normal Hrs"), "fieldname": "normal_hours", "fieldtype": "Data", "width": 110},
			{"label": _("Total Hrs"), "fieldname": "hours", "fieldtype": "Float", "precision": 2, "width": 110},
			{"label": _("Status"), "fieldname": "status", "fieldtype": "Data", "width": 120},
			{"label": _("Rest Hours"), "fieldname": "rest_hours", "fieldtype": "Data", "width": 110},
			{"label": _("Holidays"), "fieldname": "holidays", "fieldtype": "Data", "hidden": 1, "width": 0},
		]

	return cols


def get_employees(filters):
	conditions = [
		"(status != 'Left' OR relieving_date >= %(from_date)s)",
		"IFNULL(custom_employee_type, '') != ''"
	]

	if filters.get("employee_type"):
		conditions.append("custom_employee_type = %(employee_type)s")

	if filters.get("employee"):
		conditions.append("name = %(employee)s")

	if filters.get("company"):
		conditions.append("company = %(company)s")

	if filters.get("vendor"):
		conditions.append("vendor = %(vendor)s")

	return frappe.db.sql(
		f"""
		SELECT
			name AS employee,
			employee_name,
			custom_employee_type AS employee_type,
			vendor,
			company,
            civil_id AS civil_id,
            nationality AS nationality
		FROM `tabEmployee`
		WHERE {" AND ".join(conditions)}
		""",
		filters,
		as_dict=True,
	)


def duration_to_hours(value):
	"""Convert HH:MM:SS or HH:MM duration into decimal hours."""

	if value is None or value == "":
		return 0.0

	value = str(value).strip()

	if ":" in value:
		parts = value.split(":")

		if len(parts) == 3:
			hours = flt(parts[0])
			minutes = flt(parts[1])
			seconds = flt(parts[2])

			return flt(hours + minutes / 60 + seconds / 3600, 2)

		if len(parts) == 2:
			hours = flt(parts[0])
			minutes = flt(parts[1])

			return flt(hours + minutes / 60, 2)

	return flt(value, 2)


def get_employee_holiday_json(employees, from_date, to_date):
	"""Fetch Holiday List Assignment for each employee and return {employee: JSON of {'YYYY-MM-DD': 'W'|'G'}}."""
	emp_ids = tuple(employees.keys())
	if not emp_ids or not frappe.db.table_exists("Holiday List Assignment"):
		return {}

	meta = frappe.get_meta("Holiday List Assignment")
	cols = set(frappe.db.get_table_columns("Holiday List Assignment") or [])

	# Detect the Dynamic Link field (or Link to Employee) used by Holiday List Assignment
	target_col = None
	for df in meta.fields:
		if df.fieldtype == "Dynamic Link" and df.fieldname in cols:
			target_col = df.fieldname
			break
	if not target_col:
		for df in meta.fields:
			if df.fieldtype == "Link" and df.options == "Employee" and df.fieldname in cols:
				target_col = df.fieldname
				break

	hl_col = "holiday_list" if "holiday_list" in cols else None
	if not hl_col:
		for df in meta.fields:
			if df.fieldtype == "Link" and df.options == "Holiday List" and df.fieldname in cols:
				hl_col = df.fieldname
				break

	if not target_col or not hl_col:
		return {}

	conds = [
		f"`{target_col}` IN %(employees)s",
		f"IFNULL(`{hl_col}`, '') != ''",
	]
	if "docstatus" in cols:
		conds.append("docstatus = 1" if meta.is_submittable else "docstatus < 2")
	if "applicable_for" in cols:
		conds.append("(IFNULL(applicable_for, '') = '' OR applicable_for = 'Employee')")
	if "from_date" in cols:
		conds.append("(from_date IS NULL OR from_date <= %(to_date)s)")

	order_by = "from_date DESC, modified DESC" if "from_date" in cols else "modified DESC"

	# 1. Get each employee's assigned Holiday List from Holiday List Assignment
	assignments = frappe.db.sql(
		f"""
		SELECT `{target_col}` AS employee, `{hl_col}` AS holiday_list
		FROM `tabHoliday List Assignment`
		WHERE {" AND ".join(conds)}
		ORDER BY {order_by}
		""",
		{"employees": emp_ids, "to_date": to_date},
		as_dict=True,
	)

	emp_hl = {}
	for a in assignments:
		emp_hl.setdefault(a.employee, a.holiday_list)

	# 2. Fetch holidays from those Holiday Lists
	holiday_lists = tuple({hl for hl in emp_hl.values() if hl})
	if not holiday_lists:
		return {}

	hol_cols = set(frappe.db.get_table_columns("Holiday") or [])
	weekly_off_select = "weekly_off" if "weekly_off" in hol_cols else "0 AS weekly_off"

	holidays = frappe.db.sql(
		f"""
		SELECT parent, holiday_date, {weekly_off_select}
		FROM `tabHoliday`
		WHERE parenttype = 'Holiday List'
			AND parent IN %(lists)s
			AND holiday_date BETWEEN %(from_date)s AND %(to_date)s
		""",
		{"lists": holiday_lists, "from_date": from_date, "to_date": to_date},
		as_dict=True,
	)

	hl_maps = {}
	for h in holidays:
		day_map = hl_maps.setdefault(h.parent, {})
		key = str(getdate(h.holiday_date))
		kind = "W" if cint(h.weekly_off) else "G"

		# Government holiday ("G") always wins over general/weekly off ("W")
		if kind == "G" or day_map.get(key) != "G":
			day_map[key] = kind

	hl_json = {hl: json.dumps(m) for hl, m in hl_maps.items()}
	return {emp_id: hl_json.get(hl, "{}") for emp_id, hl in emp_hl.items()}


def get_day_rows(filters):
	employees = {
		e.employee: e
		for e in get_employees(filters)
	}

	if not employees:
		return []

	from_date = getdate(filters.from_date)
	to_date = getdate(filters.to_date)

	emp_holiday_json = get_employee_holiday_json(employees, from_date, to_date)

	# Fetch records directly from Site TimeSheet
	# Employees are filtered by Employee Type (if selected) in get_employees.

	timesheets = frappe.get_all(
		"Site TimeSheet",
		filters={
			"custom_emp_name": ["in", list(employees)],
			"custom_date": [
				"between",
				[from_date, to_date]
			],
		},
		fields=[
			"name",
			"custom_current_site",
			"custom_date",
			"custom_emp_name",
			"custom_trade",
			"custom_civil_id",
			"custom_attendance",
			"custom_in_time",
			"custom_out_time",
			"custom_total_hrs",
			"custom_rest_hrs",
			"custom_normal_hrs",
		],
		order_by="custom_date, custom_emp_name",
		limit_page_length=0,
	)

	rows = []

	for ts in timesheets:

		employee_id = ts.custom_emp_name
		emp = employees.get(employee_id)

		if not emp:
			continue

		total_hours = duration_to_hours(ts.custom_total_hrs)
		rest_hours = duration_to_hours(ts.custom_rest_hrs)
		total_hours = flt(total_hours + rest_hours, 2)

		date_str = str(ts.custom_date)

		# Combine Date and Time into the same cell
		in_datetime = (
			f"{date_str} {ts.custom_in_time}"
			if ts.custom_in_time else ""
		)

		out_datetime = (
			f"{date_str} {ts.custom_out_time}"
			if ts.custom_out_time else ""
		)

		rows.append({
			"employee": employee_id,
			"employee_name": emp.employee_name,
			"employee_type": emp.employee_type,
			"vendor": emp.vendor,
			"company": emp.company,

			"site": ts.custom_current_site,
			"trade": ts.custom_trade,
			"civil_id": emp.civil_id or ts.custom_civil_id,

			"date": ts.custom_date,
			"first_in": in_datetime,
			"last_out": out_datetime,

			"normal_hours": ts.custom_normal_hrs,
			"hours": total_hours,
   
            "nationality": emp.nationality,

			"status": ts.custom_attendance or "Not Set",

			# Display Break Hours directly without conversion
			"rest_hours": ts.custom_rest_hrs,

			"holidays": emp_holiday_json.get(employee_id, "{}"),
		})

	rows.sort(
		key=lambda r: (
			r["employee_name"] or "",
			r["date"]
		)
	)

	return rows


def summarise(days):
	out = {}

	for r in days:

		s = out.setdefault(
			r["employee"],
			{
				"employee": r["employee"],
				"employee_name": r["employee_name"],
				"employee_type": r["employee_type"],
				"vendor": r["vendor"],
				"company": r["company"],
				"days": 0,
				"hours": 0.0,
				"issue_days": 0,
				"holidays": r.get("holidays", "{}"),
			},
		)

		if r["hours"] > 0:
			s["days"] += 1

		s["hours"] += r["hours"]

		if r["status"] in ("Absent", "Sick", "Leave"):
			s["issue_days"] += 1

	rows = sorted(
		out.values(),
		key=lambda s: s["employee_name"] or ""
	)

	for s in rows:
		s["hours"] = flt(s["hours"], 2)

		s["avg_hours"] = (
			flt(s["hours"] / s["days"], 2)
			if s["days"]
			else 0
		)

	return rows


def get_report_summary(days):
	total = 0.0
	issues = 0
	emp_ids = set()

	for r in days:
		total += r["hours"]
		emp_ids.add(r["employee"])

		if r["status"] in ("Absent", "Sick", "Leave"):
			issues += 1

	total = flt(total, 2)
	employees = len(emp_ids)

	return [
		{
			"value": employees,
			"label": _("Employees"),
			"datatype": "Int",
			"indicator": "Blue"
		},
		{
			"value": total,
			"label": _("Total Hours"),
			"datatype": "Float",
			"indicator": "Green"
		},
		{
			"value": issues,
			"label": _("Days With Issues"),
			"datatype": "Int",
			"indicator": "Red" if issues else "Green",
		},
	]