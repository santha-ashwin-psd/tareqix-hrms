// =====================================================
// 1. SITE TIMESHEET CUSTOM EXPORT BUTTON
// =====================================================

frappe.listview_settings["Site TimeSheet"] =
    frappe.listview_settings["Site TimeSheet"] || {};

(() => {

    const settings = frappe.listview_settings["Site TimeSheet"];
    const previousOnload = settings.onload;

    settings.onload = function (listview) {

        // Preserve any existing Site TimeSheet List onload
        if (typeof previousOnload === "function") {
            previousOnload.call(this, listview);
        }

        // Avoid adding the button more than once
        if (listview.__tareqix_export_button_added) {
            return;
        }

        listview.__tareqix_export_button_added = true;

        // -------------------------------------------------
        // 2. ADD EXPORT BUTTON
        // -------------------------------------------------

        listview.page.add_inner_button(
            __("Export"),
            function () {

                const dialog = new frappe.ui.Dialog({
                    title: __("Export Site TimeSheet"),
                    fields: [
                        {
                            fieldtype: "Select",
                            fieldname: "format",
                            label: __("Export Format"),
                            options: ["Excel", "CSV"],
                            default: "Excel",
                            reqd: 1
                        }
                    ],

                    primary_action_label: __("Export"),

                    primary_action(values) {

                        dialog.hide();

                        export_site_timesheet(
                            listview,
                            values.format
                        );
                    }
                });

                dialog.show();
            }
        );
    };

})();


// =====================================================
// 3. EXPORT DATA
// =====================================================

async function export_site_timesheet(listview, format) {

    try {

        frappe.dom.freeze(__("Preparing Site TimeSheet export..."));

        // Read the actual active List filters
        const filters = listview.filter_area
            ? listview.filter_area.get()
            : [];

        const response = await frappe.call({
            method: "tareqix_hrms.api.site_timesheet_export.get_site_timesheet_export_data",
            args: {
                filters: JSON.stringify(filters || [])
            }
        });

        const result = response.message || {};
        const columns = result.columns || [];
        const rows = result.rows || [];

        if (!rows.length) {
            frappe.msgprint(__("No Site TimeSheet records found for the selected filters."));
            return;
        }

        if (format === "CSV") {
            download_site_timesheet_csv(columns, rows);
        } else {
            download_site_timesheet_excel(columns, rows);
        }

        frappe.show_alert({
            message: __("{0} records exported successfully.", [rows.length]),
            indicator: "green"
        });

    } catch (error) {

        console.error("Site TimeSheet Export Error:", error);

        frappe.msgprint({
            title: __("Export Failed"),
            message: __("Unable to export Site TimeSheet records. Check the browser console and server error log."),
            indicator: "red"
        });

    } finally {

        frappe.dom.unfreeze();

    }
}


// =====================================================
// 4. CSV EXPORT
// =====================================================

function download_site_timesheet_csv(columns, rows) {

    const escapeCSV = value => {

        let text = value == null ? "" : String(value);

        return '"' + text.replace(/"/g, '""') + '"';
    };

    const csv = [
        columns.map(escapeCSV).join(","),
        ...rows.map(row =>
            columns.map(column =>
                escapeCSV(row[column])
            ).join(",")
        )
    ].join("\r\n");

    const blob = new Blob(
        ["\uFEFF" + csv],
        { type: "text/csv;charset=utf-8;" }
    );

    download_export_file(
        blob,
        "Site_TimeSheet_Export.csv"
    );
}


// =====================================================
// 5. EXCEL EXPORT
//    Excel-compatible HTML workbook (.xls)
// =====================================================

function download_site_timesheet_excel(columns, rows) {

    const escapeHTML = value => {

        return String(value == null ? "" : value)
            .replace(/&/g, "&amp;")
            .replace(/</g, "&lt;")
            .replace(/>/g, "&gt;")
            .replace(/"/g, "&quot;")
            .replace(/'/g, "&#39;");
    };

    const header = columns.map(column =>
        `<th>${escapeHTML(column)}</th>`
    ).join("");

    const body = rows.map(row => {

        const cells = columns.map(column =>
            `<td>${escapeHTML(row[column])}</td>`
        ).join("");

        return `<tr>${cells}</tr>`;

    }).join("");

    const html = `
        <html>
        <head>
            <meta charset="UTF-8">
        </head>
        <body>
            <table border="1">
                <thead>
                    <tr>${header}</tr>
                </thead>
                <tbody>
                    ${body}
                </tbody>
            </table>
        </body>
        </html>
    `;

    const blob = new Blob(
        ["\uFEFF" + html],
        { type: "application/vnd.ms-excel;charset=utf-8;" }
    );

    download_export_file(
        blob,
        "Site_TimeSheet_Export.xls"
    );
}


// =====================================================
// 6. DOWNLOAD FILE
// =====================================================

function download_export_file(blob, filename) {

    const url = URL.createObjectURL(blob);

    const link = document.createElement("a");

    link.href = url;
    link.download = filename;

    document.body.appendChild(link);

    link.click();

    document.body.removeChild(link);

    URL.revokeObjectURL(url);
}