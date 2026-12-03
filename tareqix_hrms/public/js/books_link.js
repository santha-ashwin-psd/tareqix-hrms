// // "Login to Books" button on the desk (opens Books already signed in).
// // Sits in the navbar next to the bell when found, otherwise as a small floating button.
// (function () {
// 	"use strict";

// 	var BOOKS_URL =
// 		"https://books.tareqix.com/api/method/zoho_books_clone.api.sso.sso_hrms";
// 	var BTN_ID = "tx-books-login";

// 	function linkHtml(extraStyle) {
// 		return (
// 			'<a class="btn btn-primary btn-sm" href="' + BOOKS_URL + '" ' +
// 			'target="_blank" rel="noopener" ' +
// 			'style="white-space:nowrap;' + extraStyle + '">Books</a>'
// 		);
// 	}

// 	function addButton() {
// 		if (!window.frappe || !frappe.session || frappe.session.user === "Guest") return;

// 		var existing = document.getElementById(BTN_ID);
// 		var anchor =
// 			document.querySelector(".navbar .dropdown-notifications") ||
// 			document.querySelector(".navbar .dropdown-navbar-user");

// 		if (existing) {
// 			// Upgrade a floating button to the navbar once the navbar exists
// 			if (existing.dataset.mode === "float" && anchor && anchor.parentNode) existing.remove();
// 			else return;
// 		}

// 		var el;
// 		if (anchor && anchor.parentNode) {
// 			el = document.createElement("li");
// 			el.className = "nav-item d-flex align-items-center";
// 			el.innerHTML = linkHtml("margin:0 8px;");
// 			el.dataset.mode = "nav";
// 			anchor.parentNode.insertBefore(el, anchor);
// 		} else {
// 			el = document.createElement("div");
// 			el.dataset.mode = "float";
// 			el.style.cssText = "position:fixed;top:14px;right:120px;z-index:1050;";
// 			el.innerHTML = linkHtml("");
// 			document.body.appendChild(el);
// 		}
// 		el.id = BTN_ID;
// 	}

// 	// The desk renders its header after load and can re-render it, so re-check lightly.
// 	setInterval(addButton, 2000);
// 	document.addEventListener("DOMContentLoaded", addButton);
// })();