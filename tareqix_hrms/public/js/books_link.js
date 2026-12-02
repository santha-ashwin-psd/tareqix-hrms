// "Login to Books" button in the desk navbar (opens Books already signed in).
(function () {
	"use strict";

	var BOOKS_URL =
		"https://books.tareqix.com/api/method/zoho_books_clone.api.sso.sso_hrms";
	var BTN_ID = "tx-books-login";

	function addButton() {
		if (document.getElementById(BTN_ID)) return;
		if (!window.frappe || !frappe.session || frappe.session.user === "Guest") return;

		var anchor =
			document.querySelector(".navbar .dropdown-notifications") ||
			document.querySelector(".navbar .dropdown-navbar-user");
		if (!anchor || !anchor.parentNode) return;

		var li = document.createElement("li");
		li.id = BTN_ID;
		li.className = "nav-item d-flex align-items-center";
		li.innerHTML =
			'<a class="btn btn-primary btn-sm" href="' + BOOKS_URL + '" ' +
			'target="_blank" rel="noopener" ' +
			'style="margin:0 8px;white-space:nowrap">Login to Books</a>';
		anchor.parentNode.insertBefore(li, anchor);
	}

	// The desk renders the navbar after load and can re-render it, so re-check lightly.
	setInterval(addButton, 2000);
	document.addEventListener("DOMContentLoaded", addButton);
})();