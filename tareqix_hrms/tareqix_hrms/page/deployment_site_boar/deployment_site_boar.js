
// /* =========================================================
//    DEPLOYMENT SITE BOARD
//    App: tareqix_hrms
//    DocType: Deployments
//    Site Field: custom_site
// ========================================================= */

// frappe.pages['deployment-site-boar'].on_page_load = function (wrapper) {

//     const page = frappe.ui.make_app_page({
//         parent: wrapper,
//         title: 'Deployment Site Board',
//         single_column: true
//     });

//     const board = new DeploymentSiteBoard(page, wrapper);

//     board.make();
// };


// /* =========================================================
//    SECTION 1: BOARD INITIALIZATION
// ========================================================= */

// class DeploymentSiteBoard {

//     constructor(page, wrapper) {
//         this.page = page;
//         this.wrapper = wrapper;
//         this.$main = $(wrapper).find('.layout-main-section');
//         this.loading = false;
//         this.moving = false;
//     }

//     make() {

//         this.add_styles();
//         this.add_toolbar();

//         this.$main.html(`
//             <div class="deployment-board-container">
//                 <div class="deployment-board-loading">
//                     Loading deployments...
//                 </div>
//             </div>
//         `);

//         this.load_board();
//     }


//     /* =====================================================
//        SECTION 2: TOOLBAR
//     ===================================================== */

//     add_toolbar() {

//         this.page.set_primary_action(
//             'Refresh',
//             () => this.load_board(),
//             'refresh'
//         );

//         this.page.add_inner_button(
//             'List View',
//             () => frappe.set_route('List', 'Deployments', 'List')
//         );
//     }


//     /* =====================================================
//        SECTION 3: CSS STYLES
//     ===================================================== */

//     add_styles() {

//         if ($('#deployment-site-board-styles').length) {
//             return;
//         }

//         const css = `
//             <style id="deployment-site-board-styles">

//                 .deployment-board-container {
//                     width: 100%;
//                     overflow-x: auto;
//                     padding: 15px 5px;
//                 }

//                 .deployment-board {
//                     display: flex;
//                     align-items: flex-start;
//                     gap: 16px;
//                     min-height: 450px;
//                     padding-bottom: 20px;
//                 }

//                 .deployment-board-column {
//                     flex: 0 0 300px;
//                     width: 300px;
//                     min-height: 400px;
//                     background: var(--subtle-fg);
//                     border: 1px solid var(--border-color);
//                     border-radius: 10px;
//                     padding: 12px;

//                     /* Kanban Column Drag */
// .deployment-board-column {
//     cursor: grab;
//     transition: opacity 0.2s, transform 0.2s;
// }

// .deployment-board-column.column-dragging {
//     opacity: 0.35;
//     transform: scale(0.97);
// }

// .deployment-board-column.column-drag-over {
//     border: 2px dashed var(--primary);
//     background: var(--blue-50);
// }
//                 }

//                 .deployment-board-column.drag-over {
//                     background: var(--blue-50);
//                     border: 2px dashed var(--primary);
//                 }

//                 .deployment-board-header {
//                     display: flex;
//                     align-items: center;
//                     justify-content: space-between;
//                     margin-bottom: 14px;
//                     padding: 4px 3px 10px;
//                     border-bottom: 1px solid var(--border-color);
//                 }

//                 .deployment-board-title {
//                     font-size: 15px;
//                     font-weight: 600;
//                     color: var(--heading-color);
//                     overflow-wrap: anywhere;
//                 }

//                 .deployment-board-count {
//                     background: var(--control-bg);
//                     border-radius: 20px;
//                     padding: 3px 9px;
//                     font-size: 12px;
//                 }

//                 .deployment-board-card {
//                     background: var(--card-bg);
//                     border: 1px solid var(--border-color);
//                     border-radius: 8px;
//                     padding: 13px;
//                     margin-bottom: 10px;
//                     cursor: grab;
//                     box-shadow: var(--shadow-sm);
//                     transition: box-shadow 0.15s;
//                 }

//                 .deployment-board-card:hover {
//                     box-shadow: var(--shadow-md);
//                 }

//                 .deployment-board-card:active {
//                     cursor: grabbing;
//                 }

//                 .deployment-board-card.dragging {
//                     opacity: 0.4;
//                 }

//                 .deployment-card-id {
//                     font-weight: 600;
//                     font-size: 13px;
//                     color: var(--primary);
//                     margin-bottom: 8px;
//                 }

//                 .deployment-card-name {
//                     font-weight: 600;
//                     font-size: 14px;
//                     margin-bottom: 8px;
//                     color: var(--heading-color);
//                 }

//                 .deployment-card-detail {
//                     font-size: 12px;
//                     color: var(--text-muted);
//                     margin-top: 5px;
//                     overflow-wrap: anywhere;
//                 }

//                 .deployment-board-empty {
//                     text-align: center;
//                     padding: 35px 10px;
//                     color: var(--text-muted);
//                     font-size: 12px;
//                     border: 1px dashed var(--border-color);
//                     border-radius: 7px;
//                 }

//                 .deployment-board-loading {
//                     padding: 40px;
//                     text-align: center;
//                     color: var(--text-muted);
//                 }

//                 .deployment-board-message {
//                     padding: 25px;
//                     text-align: center;
//                     color: var(--text-muted);
//                 }

//                 /* Column Drag Placeholder */
// .deployment-board-column-placeholder {
//     flex: 0 0 300px;
//     width: 300px;
//     min-height: 400px;
//     border: 2px dashed var(--primary);
//     border-radius: 10px;
//     background: var(--blue-50);
//     box-sizing: border-box;
// }

//             </style>
//         `;

//         $('head').append(css);
//     }


//     /* =====================================================
//        SECTION 4: LOAD BOARD DATA
//     ===================================================== */

//     load_board() {

//         if (this.loading) {
//             return;
//         }

//         this.loading = true;

//         this.$main.html(`
//             <div class="deployment-board-loading">
//                 <i class="fa fa-spinner fa-spin"></i>
//                 Loading deployments...
//             </div>
//         `);

//         frappe.call({
//             method: 'tareqix_hrms.utils.deployment_site_board.get_deployment_site_board_data',

//             callback: (r) => {

//                 this.loading = false;

//                 if (!r.message) {
//                     this.show_error('Unable to load Deployment records.');
//                     return;
//                 }

//                 this.render_board(r.message);
//             },

//             error: () => {
//                 this.loading = false;
//                 this.show_error('Error loading Deployment records. Please check your permissions and server logs.');
//             }
//         });
//     }


//     /* =====================================================
//        SECTION 5: RENDER BOARD COLUMNS
//     ===================================================== */

//     render_board(columns) {

//         if (!columns.length) {

//             this.$main.html(`
//                 <div class="deployment-board-message">
//                     No Deployment records found.
//                 </div>
//             `);

//             return;
//         }

//         let html = `
//             <div class="deployment-board-container">
//                 <div class="deployment-board">
//         `;

//         columns.forEach((column, index) => {

//             const site = column.site || '';
//             const label = column.label || 'Unassigned';
//             const records = column.records || [];

//             html += `
//                 <div class="deployment-board-column"
//                      draggable="true"
//                      data-site="${encodeURIComponent(site)}"
//                      data-column="${index}">

//                     <div class="deployment-board-header">

//                         <div class="deployment-board-title">
//                             ${frappe.utils.escape_html(label)}
//                         </div>

//                         <div class="deployment-board-count">
//                             ${records.length}
//                         </div>

//                     </div>

//                     <div class="deployment-board-cards">
//             `;

//             if (!records.length) {

//                 html += `
//                     <div class="deployment-board-empty">
//                         Drop Deployment here
//                     </div>
//                 `;

//             } else {

//                 records.forEach(record => {
//                     html += this.render_card(record);
//                 });

//             }

//             html += `
//                     </div>
//                 </div>
//             `;
//         });

//         html += `
//                 </div>
//             </div>
//         `;

//         this.$main.html(html);

//         this.bind_drag_events();
//     }


//     /* =====================================================
//        SECTION 6: DEPLOYMENT CARD
//     ===================================================== */

//     // render_card(record) {

//     //     const safe = (value) => {
//     //         return frappe.utils.escape_html(String(value || '-'));
//     //     };

//     //     return `
//     //         <div class="deployment-board-card"
//     //              draggable="true"
//     //              data-name="${safe(record.name)}">

//     //             <div class="deployment-card-id">
//     //                 ${safe(record.name)}
//     //             </div>

//     //             <div class="deployment-card-name">
//     //                 ${safe(record.custom_employee_name)}
//     //             </div>

//     //             <div class="deployment-card-detail">
//     //                 Trade: ${safe(record.custom_trade)}
//     //             </div>

//     //             <div class="deployment-card-detail">
//     //                 Employee Type: ${safe(record.custom_employee_type)}
//     //             </div>

//     //             <div class="deployment-card-detail">
//     //                 Supplier: ${safe(record.custom_supplier || record.custom_vendor)}
//     //             </div>

//     //             <div class="deployment-card-detail">
//     //                 Mobile: ${safe(record.custom_mobile_no)}
//     //             </div>

//     //         </div>
//     //     `;
//     // }










// render_card(record) {

//     const safe = (value) => {
//         return frappe.utils.escape_html(String(value || '-'));
//     };

//     // custom_active controls only Employee details
//     const employee_html = Number(record.custom_active) === 1 ? `
//         <div class="deployment-card-name">
//             ${safe(record.custom_employee_name)}
//         </div>

//         <div class="deployment-card-detail">
//             Trade: ${safe(record.custom_trade)}
//         </div>

//         <div class="deployment-card-detail">
//             Employee Type: ${safe(record.custom_employee_type)}
//         </div>

//         <div class="deployment-card-detail">
//             Supplier: ${safe(record.custom_supplier || record.custom_vendor)}
//         </div>

//         <div class="deployment-card-detail">
//             Mobile: ${safe(record.custom_mobile_no)}
//         </div>
//     ` : '';

//     return `
//         <div class="deployment-board-card"
//              draggable="true"
//              data-name="${safe(record.name)}">

//             <div class="deployment-card-id">
//                 ${safe(record.name)}
//             </div>

//             ${employee_html}

//         </div>
//     `;
// }

//     /* =====================================================
//        SECTION 7: DRAG AND DROP EVENTS
//     ===================================================== */

//     bind_drag_events() {

//         const $board = this.$main;

//         $board.off('.deploymentBoard');

//         // Start dragging a card
//         $board.on(
//     'dragstart.deploymentBoard',
//     '.deployment-board-card',
//     (event) => {

//         if (this.moving) {
//             event.preventDefault();
//             return;
//         }

//         // Prevent column drag from being treated as Employee drag
//         if ($(event.target).closest('.deployment-board-column-placeholder').length) {
//             event.preventDefault();
//             return;
//         }

//         const card = event.currentTarget;

//         event.originalEvent.dataTransfer.setData(
//             'text/plain',
//             card.dataset.name
//         );

//         event.originalEvent.dataTransfer.effectAllowed = 'move';

//         $(card).addClass('dragging');
//     }
// );

//         // Finish dragging
//         $board.on(
//             'dragend.deploymentBoard',
//             '.deployment-board-card',
//             (event) => {
//                 $(event.currentTarget).removeClass('dragging');

//                 $board.find('.deployment-board-column')
//                     .removeClass('drag-over');
//             }
//         );


//         // Allow dropping on columns
//         $board.on(
//             'dragover.deploymentBoard',
//             '.deployment-board-column',
//             (event) => {

//                 event.preventDefault();

//                 if (!this.moving) {
//                     $(event.currentTarget).addClass('drag-over');
//                 }

//                 event.originalEvent.dataTransfer.dropEffect = 'move';
//             }
//         );


//         $board.on(
//             'dragleave.deploymentBoard',
//             '.deployment-board-column',
//             (event) => {

//                 if (
//                     !event.currentTarget.contains(event.relatedTarget)
//                 ) {
//                     $(event.currentTarget).removeClass('drag-over');
//                 }
//             }
//         );


//         // Drop card into destination site
//         $board.on(
//             'drop.deploymentBoard',
//             '.deployment-board-column',
//             (event) => {

//                 event.preventDefault();

//                 const column = event.currentTarget;

//                 $(column).removeClass('drag-over');

//                 if (this.moving) {
//                     return;
//                 }

//                 const deployment = event.originalEvent.dataTransfer
//                     .getData('text/plain');

//                 if (!deployment || deployment.startsWith('COLUMN:')) {
//     return;
// }

//                 const new_site = decodeURIComponent(
//                     column.dataset.site || ''
//                 );

//                 if (!deployment) {
//                     return;
//                 }

//                 this.update_site(deployment, new_site);
//             }
//         );





//         // =====================================================
//         // KANBAN COLUMN DRAG AND DROP
//         // =====================================================

//         let draggedColumn = null;
//         let columnPlaceholder = null;

//         // Start dragging a Project column
//         $board.on(
//             'dragstart.deploymentBoard',
//             '.deployment-board-column',
//             (event) => {

//                 // Ignore Employee card drag
//                 if ($(event.target).closest('.deployment-board-card').length) {
//                     return;
//                 }

//                 draggedColumn = event.currentTarget;

//                 // Create placeholder with same width
//                 columnPlaceholder = document.createElement('div');

//                 columnPlaceholder.className =
//                     'deployment-board-column-placeholder';

//                 columnPlaceholder.style.width =
//                     draggedColumn.offsetWidth + 'px';

//                 columnPlaceholder.style.flex =
//                     '0 0 ' + draggedColumn.offsetWidth + 'px';

//                 draggedColumn.parentNode.insertBefore(
//                     columnPlaceholder,
//                     draggedColumn
//                 );

//                 event.originalEvent.dataTransfer.setData(
//                     'text/plain',
//                     'COLUMN:' + draggedColumn.dataset.site
//                 );

//                 event.originalEvent.dataTransfer.effectAllowed = 'move';

//                 setTimeout(() => {
//                     $(draggedColumn).addClass('column-dragging');
//                 }, 0);
//             }
//         );

//         // Allow dropping over another column
//         $board.on(
//             'dragover.deploymentBoard',
//             '.deployment-board-column',
//             (event) => {

//                 if (!draggedColumn || !columnPlaceholder) {
//                     return;
//                 }

//                 event.preventDefault();

//                 const targetColumn = event.currentTarget;

//                 if (targetColumn === draggedColumn) {
//                     return;
//                 }

//                 const rect = targetColumn.getBoundingClientRect();

//                 const after =
//                     event.originalEvent.clientX >
//                     rect.left + rect.width / 2;

//                 if (after) {
//                     targetColumn.parentNode.insertBefore(
//                         columnPlaceholder,
//                         targetColumn.nextSibling
//                     );
//                 } else {
//                     targetColumn.parentNode.insertBefore(
//                         columnPlaceholder,
//                         targetColumn
//                     );
//                 }
//             }
//         );

//         // Drop column at placeholder position
//         $board.on(
//             'drop.deploymentBoard',
//             '.deployment-board-column',
//             (event) => {

//                 if (!draggedColumn || !columnPlaceholder) {
//                     return;
//                 }

//                 event.preventDefault();
//                 event.stopImmediatePropagation();

//                 columnPlaceholder.parentNode.insertBefore(
//                     draggedColumn,
//                     columnPlaceholder
//                 );

//                 columnPlaceholder.remove();

//                 $(draggedColumn).removeClass('column-dragging');

//                 $board.find('.deployment-board-column')
//                     .removeClass('column-drag-over');

//                 draggedColumn = null;
//                 columnPlaceholder = null;
//             }
//         );

//         // Finish dragging
//         $board.on(
//             'dragend.deploymentBoard',
//             '.deployment-board-column',
//             () => {

//                 if (draggedColumn) {
//                     $(draggedColumn).removeClass('column-dragging');
//                 }

//                 if (columnPlaceholder) {
//                     columnPlaceholder.remove();
//                 }

//                 $board.find('.deployment-board-column')
//                     .removeClass('column-drag-over');

//                 draggedColumn = null;
//                 columnPlaceholder = null;
//             }
//         );


//     }


//     /* =====================================================
//        SECTION 8: SAVE NEW SITE
//     ===================================================== */

//     update_site(deployment, new_site) {

//         this.moving = true;

//         frappe.call({

//             method: 'tareqix_hrms.utils.deployment_site_board.update_deployment_site',

//             args: {
//                 deployment: deployment,
//                 new_site: new_site
//             },

//             callback: (r) => {

//                 this.moving = false;

//                 if (r.message && r.message.success) {

//                     frappe.show_alert({
//                         message: r.message.message || 'Deployment moved successfully.',
//                         indicator: 'green'
//                     });

//                     this.load_board();

//                 } else {

//                     frappe.msgprint(
//                         'Unable to update Deployment site.'
//                     );

//                     this.load_board();
//                 }
//             },

//             error: () => {

//                 this.moving = false;

//                 frappe.msgprint(
//                     'Failed to move Deployment. Please check your permissions.'
//                 );

//                 this.load_board();
//             }
//         });
//     }


//     /* =====================================================
//        SECTION 9: ERROR DISPLAY
//     ===================================================== */

//     show_error(message) {

//         this.$main.html(`
//             <div class="deployment-board-message">
//                 ${frappe.utils.escape_html(message)}
//             </div>
//         `);
//     }

// }




































/* =========================================================
   DEPLOYMENT SITE BOARD
   App: tareqix_hrms
   DocType: Deployments
   Site Field: custom_site
========================================================= */

frappe.pages['deployment-site-boar'].on_page_load = function (wrapper) {

    const page = frappe.ui.make_app_page({
        parent: wrapper,
        title: 'Deployment Site Board',
        single_column: true
    });

    const board = new DeploymentSiteBoard(page, wrapper);

    board.make();
};


/* =========================================================
   SECTION 1: BOARD INITIALIZATION
========================================================= */

class DeploymentSiteBoard {

    constructor(page, wrapper) {
        this.page = page;
        this.wrapper = wrapper;
        this.$main = $(wrapper).find('.layout-main-section');
        this.loading = false;
        this.moving = false;

        // Data + UI state
        this.columns = [];
        this.drag = null;
        this.filters = {
            search: '',
            type: 'All',
            designation: 'All'
        };

        // Palette used for column accents and designation labels
        this.palette = [
            '#12805C', '#3F8FB5', '#E0A526', '#8A63C7',
            '#D2574B', '#2C9AA0', '#C9692F', '#5B7BD5',
            '#7A9B2E', '#B8458F', '#4E8F6B', '#8C6D46'
        ];

        this.order_key = 'deployment_site_board_column_order';
    }

    make() {

        this.add_styles();
        this.add_toolbar();

        this.$main.html(`
            <div class="deployment-board-container">
                <div class="deployment-board-loading">
                    Loading deployments...
                </div>
            </div>
        `);

        this.load_board();
    }


    /* =====================================================
       SECTION 2: TOOLBAR
    ===================================================== */

    add_toolbar() {

        this.page.set_primary_action(
            'Refresh',
            () => this.load_board(),
            'refresh'
        );

        this.page.add_inner_button(
            'List View',
            () => frappe.set_route('List', 'Deployments', 'List')
        );
    }


    /* =====================================================
       SECTION 3: CSS STYLES
    ===================================================== */

    add_styles() {

        if ($('#deployment-site-board-styles').length) {
            return;
        }

        const css = `
            <style id="deployment-site-board-styles">

                @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&display=swap');

                /* ---------- Page level (this page only) ---------- */

                #page-deployment-site-boar {
                    background: #F1F5F2;
                }

                #page-deployment-site-boar .page-head {
                    background: #F1F5F2;
                }

                #page-deployment-site-boar .page-title .title-text {
                    font-family: 'DM Sans', sans-serif;
                    font-size: 24px;
                    font-weight: 700;
                    letter-spacing: -0.3px;
                    color: #12251E;
                }

                #page-deployment-site-boar .primary-action {
                    background: linear-gradient(135deg, #F2C766, #D9A441);
                    color: #0A3B2C;
                    font-weight: 700;
                    border: 0;
                    border-radius: 12px;
                    box-shadow: 0 8px 18px -6px rgba(217, 164, 65, 0.7);
                }

                #page-deployment-site-boar .inner-group-button .btn,
                #page-deployment-site-boar .page-actions .btn-default {
                    border-radius: 12px;
                    font-weight: 600;
                }

                /* ---------- Board wrapper ---------- */

                .deployment-board-wrap {
                    --g9: #0A3B2C;
                    --g8: #0F4D3A;
                    --g6: #12805C;
                    --g1: #E3F2EB;
                    --gold: #D9A441;
                    --gold2: #F2C766;
                    --ink: #12251E;
                    --mut: #6B7C74;
                    --line: #E1E9E4;
                    font-family: 'DM Sans', sans-serif;
                    color: var(--ink);
                    padding: 6px 4px 0;
                }

                /* ---------- Summary cards ---------- */

                .deployment-board-stats {
                    display: flex;
                    flex-wrap: wrap;
                    gap: 14px;
                    margin-bottom: 18px;
                }

                .deployment-stat {
                    background: #fff;
                    border: 1px solid var(--line);
                    border-radius: 16px;
                    padding: 12px 18px;
                    display: flex;
                    align-items: center;
                    gap: 13px;
                    min-width: 190px;
                }

                .deployment-stat b {
                    font-size: 24px;
                    font-weight: 700;
                    line-height: 1.1;
                    display: block;
                }

                .deployment-stat small {
                    display: block;
                    color: var(--mut);
                    font-size: 12px;
                }

                .deployment-stat-icon {
                    width: 38px;
                    height: 38px;
                    border-radius: 11px;
                    background: var(--g1);
                    color: var(--g6);
                    display: grid;
                    place-items: center;
                    font-weight: 800;
                    flex: none;
                }

                .deployment-stat.hero {
                    background: linear-gradient(135deg, var(--g8), var(--g6));
                    border: 0;
                    color: #fff;
                }

                .deployment-stat.hero small {
                    color: #bfe3d2;
                }

                .deployment-stat.hero .deployment-stat-icon {
                    background: rgba(255, 255, 255, 0.18);
                    color: var(--gold2);
                }

                .deployment-stat.warn .deployment-stat-icon {
                    background: #FBEFD2;
                    color: #8A6012;
                }

                /* ---------- Filters ---------- */

                .deployment-board-filters {
                    display: flex;
                    flex-wrap: wrap;
                    gap: 8px;
                    margin-left: auto;
                    align-items: center;
                }

                .deployment-search {
                    width: 230px;
                    height: 36px;
                    border-radius: 12px;
                    background: #fff;
                    border: 1px solid var(--line);
                    padding: 0 14px;
                    font-size: 13px;
                    color: var(--ink);
                    outline: none;
                }

                .deployment-search:focus {
                    border-color: var(--g6);
                    box-shadow: 0 0 0 3px rgba(18, 128, 92, 0.15);
                }

                .deployment-chip {
                    padding: 8px 14px;
                    border-radius: 20px;
                    background: #fff;
                    border: 1px solid var(--line);
                    font-size: 12.5px;
                    font-weight: 600;
                    color: var(--mut);
                    cursor: pointer;
                    user-select: none;
                }

                .deployment-chip.active {
                    background: var(--g1);
                    color: var(--g8);
                    border-color: #b9dccb;
                }

                .deployment-designation-select {
                    height: 36px;
                    border-radius: 20px;
                    background: #fff;
                    border: 1px solid var(--line);
                    padding: 0 12px;
                    font-size: 12.5px;
                    font-weight: 600;
                    color: var(--g8);
                    outline: none;
                    max-width: 200px;
                }

                /* ---------- Board ---------- */

                .deployment-board-container {
                    width: 100%;
                    overflow-x: auto;
                    padding: 4px 4px 18px;
                }

                .deployment-board {
                    display: flex;
                    align-items: flex-start;
                    gap: 18px;
                    min-height: 450px;
                    padding-bottom: 20px;
                }

                .deployment-board-column {
                    --c: #12805C;
                    flex: 0 0 306px;
                    width: 306px;
                    min-height: 400px;
                    background: #E8EFEB;
                    border-radius: 20px;
                    padding: 14px;
                    position: relative;
                    transition: opacity 0.2s, transform 0.2s, background 0.2s;
                }

                .deployment-board-column:before {
                    content: "";
                    position: absolute;
                    left: 22px;
                    right: 22px;
                    top: 0;
                    height: 4px;
                    border-radius: 0 0 4px 4px;
                    background: var(--c);
                }

                .deployment-board-column.drag-over {
                    background: #dcebe3;
                    outline: 2px dashed var(--c);
                    outline-offset: -2px;
                }

                .deployment-board-column.drag-over .deployment-board-cards:after {
                    content: "Release to move here";
                    display: grid;
                    place-items: center;
                    height: 76px;
                    border: 2px dashed var(--gold);
                    background: #fff8e6;
                    border-radius: 16px;
                    font-size: 12.5px;
                    font-weight: 600;
                    color: #8A6012;
                }

                /* Column being dragged */
                .deployment-board-column.column-dragging {
                    opacity: 0.45;
                    outline: 2px dashed var(--gold);
                    outline-offset: -2px;
                    transform: scale(0.98);
                }

                /* ---------- Column header (drag handle) ---------- */

                .deployment-board-header {
                    display: flex;
                    align-items: center;
                    gap: 9px;
                    padding: 8px 4px 14px;
                    cursor: grab;
                    user-select: none;
                }

                .deployment-board-header:active {
                    cursor: grabbing;
                }

                .deployment-board-dot {
                    width: 10px;
                    height: 10px;
                    border-radius: 50%;
                    background: var(--c);
                    box-shadow: 0 0 0 4px color-mix(in srgb, var(--c) 20%, transparent);
                    flex: none;
                }

                .deployment-board-title {
                    flex: 1;
                    font-size: 14.5px;
                    font-weight: 700;
                    color: var(--ink);
                    overflow-wrap: anywhere;
                }

                .deployment-board-grip {
                    color: #9bb0a5;
                    font-size: 14px;
                    letter-spacing: -2px;
                    opacity: 0;
                    transition: opacity 0.15s;
                }

                .deployment-board-header:hover .deployment-board-grip {
                    opacity: 1;
                }

                .deployment-board-count {
                    min-width: 26px;
                    height: 24px;
                    padding: 0 8px;
                    border-radius: 12px;
                    background: #fff;
                    display: grid;
                    place-items: center;
                    font-size: 12px;
                    font-weight: 700;
                    color: var(--c);
                }

                /* ---------- Empty drop zone ---------- */

                .deployment-board-empty {
                    height: 128px;
                    border: 2px dashed #b7cbc1;
                    border-radius: 16px;
                    display: flex;
                    flex-direction: column;
                    gap: 8px;
                    align-items: center;
                    justify-content: center;
                    color: #7d9489;
                    font-size: 13px;
                    font-weight: 500;
                }

                .deployment-board-empty i {
                    width: 34px;
                    height: 34px;
                    border-radius: 50%;
                    background: #fff;
                    display: grid;
                    place-items: center;
                    font-style: normal;
                    font-size: 18px;
                    color: var(--c);
                }

                .deployment-board-column.drag-over .deployment-board-empty {
                    display: none;
                }

                /* ---------- Card ---------- */

                .deployment-board-card {
                    background: #fff;
                    border: 1px solid #fff;
                    border-radius: 16px;
                    padding: 14px;
                    margin-bottom: 12px;
                    cursor: grab;
                    position: relative;
                    box-shadow: 0 1px 2px rgba(15, 77, 58, 0.06),
                                0 8px 20px -12px rgba(15, 77, 58, 0.25);
                    transition: box-shadow 0.15s, transform 0.15s;
                }

                .deployment-board-card:before {
                    content: "";
                    position: absolute;
                    left: 0;
                    top: 18px;
                    bottom: 18px;
                    width: 4px;
                    border-radius: 0 4px 4px 0;
                    background: var(--c);
                }

                .deployment-board-card:hover {
                    box-shadow: 0 1px 2px rgba(15, 77, 58, 0.08),
                                0 14px 26px -12px rgba(15, 77, 58, 0.38);
                }

                .deployment-board-card:active {
                    cursor: grabbing;
                }

                .deployment-board-card.dragging {
                    transform: rotate(3deg) translate(8px, -4px);
                    opacity: 0.85;
                    box-shadow: 0 30px 50px -18px rgba(10, 59, 44, 0.55),
                                0 0 0 2px var(--gold);
                }

                .deployment-card-row {
                    display: flex;
                    align-items: center;
                    gap: 11px;
                }

                .deployment-card-avatar {
                    width: 42px;
                    height: 42px;
                    border-radius: 13px;
                    display: grid;
                    place-items: center;
                    font-weight: 700;
                    font-size: 14px;
                    color: #fff;
                    flex: none;
                    background: linear-gradient(135deg, var(--c), color-mix(in srgb, var(--c) 55%, #000));
                }

                .deployment-card-avatar.empty {
                    background: #e4ebe7;
                    color: #93a69d;
                }

                .deployment-card-who {
                    min-width: 0;
                    flex: 1;
                }

                .deployment-card-name {
                    font-weight: 700;
                    font-size: 15px;
                    color: var(--ink);
                    overflow-wrap: anywhere;
                }

                .deployment-card-name.muted {
                    color: #93a69d;
                }

                .deployment-card-id {
                    font-size: 11.5px;
                    font-weight: 500;
                    color: var(--mut);
                    margin-top: 2px;
                }

                .deployment-card-tag {
                    font-size: 11px;
                    font-weight: 700;
                    padding: 4px 10px;
                    border-radius: 20px;
                    white-space: nowrap;
                    background: #eef1ef;
                    color: #8a9a92;
                }

                .deployment-card-tag.direct {
                    background: var(--g1);
                    color: var(--g8);
                }

                .deployment-card-tag.vendor {
                    background: #FBEFD2;
                    color: #8A6012;
                }

                .deployment-card-designation {
                    display: inline-flex;
                    align-items: center;
                    gap: 7px;
                    margin-top: 12px;
                    padding: 5px 11px 5px 8px;
                    border-radius: 9px;
                    font-size: 12px;
                    font-weight: 700;
                    background: color-mix(in srgb, var(--d) 13%, #fff);
                    color: color-mix(in srgb, var(--d) 75%, #000);
                }

                .deployment-card-designation:before {
                    content: "";
                    width: 8px;
                    height: 8px;
                    border-radius: 3px;
                    background: var(--d);
                }

                .deployment-card-designation.none {
                    --d: #93a69d;
                    font-weight: 600;
                    background: #eef1ef;
                    color: #8a9a92;
                }

                .deployment-card-meta {
                    display: grid;
                    grid-template-columns: 1fr 1fr;
                    gap: 9px 10px;
                    margin-top: 12px;
                    padding-top: 12px;
                    border-top: 1px solid var(--line);
                }

                .deployment-card-meta small {
                    display: block;
                    font-size: 10.5px;
                    color: var(--mut);
                    margin-bottom: 2px;
                }

                .deployment-card-meta b {
                    font-size: 12.5px;
                    font-weight: 600;
                    overflow-wrap: anywhere;
                }

                /* ---------- Messages ---------- */

                .deployment-board-loading {
                    padding: 40px;
                    text-align: center;
                    color: var(--text-muted);
                }

                .deployment-board-message {
                    padding: 25px;
                    text-align: center;
                    color: var(--text-muted);
                }

            </style>
        `;

        $('head').append(css);
    }


    /* =====================================================
       SECTION 4: LOAD BOARD DATA
    ===================================================== */

    load_board() {

        if (this.loading) {
            return;
        }

        this.loading = true;

        this.$main.html(`
            <div class="deployment-board-loading">
                <i class="fa fa-spinner fa-spin"></i>
                Loading deployments...
            </div>
        `);

        frappe.call({
            method: 'tareqix_hrms.utils.deployment_site_board.get_deployment_site_board_data',

            callback: (r) => {

                this.loading = false;

                if (!r.message) {
                    this.show_error('Unable to load Deployment records.');
                    return;
                }

                this.render_board(r.message);
            },

            error: () => {
                this.loading = false;
                this.show_error('Error loading Deployment records. Please check your permissions and server logs.');
            }
        });
    }


    /* =====================================================
       SECTION 5: RENDER BOARD COLUMNS
    ===================================================== */

    render_board(columns) {

        if (!columns.length) {

            this.$main.html(`
                <div class="deployment-board-message">
                    No Deployment records found.
                </div>
            `);

            return;
        }

        // Apply the column order the user saved by dragging
        this.columns = this.apply_saved_order(columns);

        this.$main.html(`
            <div class="deployment-board-wrap">

                <div class="deployment-board-stats">
                    ${this.render_stats()}
                    ${this.render_filters()}
                </div>

                <div class="deployment-board-container">
                    <div class="deployment-board"></div>
                </div>

            </div>
        `);

        this.bind_filter_events();
        this.render_columns();
        this.bind_drag_events();
    }


    // Draw only the columns (used again when filters change)
    render_columns() {

        let html = '';

        this.columns.forEach((column, index) => {

            const site = column.site || '';
            const label = column.label || 'Unassigned';
            const color = this.color_for(site || label);

            const records = (column.records || []).filter(
                record => this.matches_filters(record)
            );

            html += `
                <div class="deployment-board-column"
                     data-site="${encodeURIComponent(site)}"
                     data-column="${index}"
                     style="--c:${color}">

                    <div class="deployment-board-header"
                         draggable="true"
                         title="Drag to move this column">

                        <span class="deployment-board-dot"></span>

                        <div class="deployment-board-title">
                            ${frappe.utils.escape_html(label)}
                        </div>

                        <span class="deployment-board-grip">⋮⋮</span>

                        <div class="deployment-board-count">
                            ${records.length}
                        </div>

                    </div>

                    <div class="deployment-board-cards">
            `;

            if (!records.length) {

                html += `
                    <div class="deployment-board-empty">
                        <i>+</i>
                        Drop Deployment here
                    </div>
                `;

            } else {

                records.forEach(record => {
                    html += this.render_card(record, color);
                });

            }

            html += `
                    </div>
                </div>
            `;
        });

        this.$main.find('.deployment-board').html(html);
    }


    /* =====================================================
       SECTION 5A: SUMMARY CARDS, FILTERS, HELPERS
    ===================================================== */

    all_records() {

        let all = [];

        this.columns.forEach(column => {
            all = all.concat(column.records || []);
        });

        return all;
    }

    designations() {

        const set = new Set();

        this.all_records().forEach(record => {
            if (Number(record.custom_active) === 1 && record.custom_trade) {
                set.add(String(record.custom_trade));
            }
        });

        return Array.from(set).sort((a, b) => a.localeCompare(b));
    }

    render_stats() {

        const records = this.all_records();

        const deployed = records.filter(
            r => Number(r.custom_active) === 1
        ).length;

        const missing = records.filter(
            r => Number(r.custom_active) !== 1 || !r.custom_trade
        ).length;

        const designations = this.designations();

        return `
            <div class="deployment-stat hero">
                <div class="deployment-stat-icon">▦</div>
                <div><b>${deployed}</b><small>Deployed workers</small></div>
            </div>

            <div class="deployment-stat">
                <div class="deployment-stat-icon">◎</div>
                <div><b>${this.columns.length}</b><small>Active sites</small></div>
            </div>

            <div class="deployment-stat">
                <div class="deployment-stat-icon">◆</div>
                <div><b>${designations.length}</b><small>Designations in use</small></div>
            </div>

            <div class="deployment-stat warn">
                <div class="deployment-stat-icon">!</div>
                <div><b>${missing}</b><small>Missing details</small></div>
            </div>
        `;
    }

    render_filters() {

        const options = this.designations().map(d => `
            <option value="${frappe.utils.escape_html(d)}">
                ${frappe.utils.escape_html(d)}
            </option>
        `).join('');

        return `
            <div class="deployment-board-filters">

                <input type="text"
                       class="deployment-search"
                       placeholder="Search name, ID or designation..." />

                <span class="deployment-chip active" data-type="All">All sites</span>
                <span class="deployment-chip" data-type="Direct">Direct</span>
                <span class="deployment-chip" data-type="Vendor">Vendor</span>

                <select class="deployment-designation-select">
                    <option value="All">Designation: All</option>
                    ${options}
                </select>

            </div>
        `;
    }

    bind_filter_events() {

        const $wrap = this.$main.find('.deployment-board-wrap');

        // Reset filters on every fresh load
        this.filters = { search: '', type: 'All', designation: 'All' };

        $wrap.find('.deployment-search').on('input', (e) => {
            this.filters.search = (e.target.value || '').trim().toLowerCase();
            this.render_columns();
        });

        $wrap.find('.deployment-chip').on('click', (e) => {
            const $chip = $(e.currentTarget);

            $wrap.find('.deployment-chip').removeClass('active');
            $chip.addClass('active');

            this.filters.type = $chip.data('type');
            this.render_columns();
        });

        $wrap.find('.deployment-designation-select').on('change', (e) => {
            this.filters.designation = e.target.value;
            this.render_columns();
        });
    }

    matches_filters(record) {

        const f = this.filters;
        const active = Number(record.custom_active) === 1;

        // Cards without employee details only show when no filter is set
        if (!active) {
            if (f.type !== 'All' || f.designation !== 'All') {
                return false;
            }

            return !f.search ||
                String(record.name || '').toLowerCase().includes(f.search);
        }

        if (f.type !== 'All' && record.custom_employee_type !== f.type) {
            return false;
        }

        if (f.designation !== 'All' && record.custom_trade !== f.designation) {
            return false;
        }

        if (f.search) {

            const text = [
                record.name,
                record.custom_employee_name,
                record.custom_trade,
                record.custom_supplier || record.custom_vendor
            ].join(' ').toLowerCase();

            if (!text.includes(f.search)) {
                return false;
            }
        }

        return true;
    }

    // Same text always gets the same colour
    color_for(text) {

        let hash = 0;
        const value = String(text || '');

        for (let i = 0; i < value.length; i++) {
            hash = (hash * 31 + value.charCodeAt(i)) >>> 0;
        }

        return this.palette[hash % this.palette.length];
    }

    initials(name) {

        const words = String(name || '').trim().split(/\s+/).filter(Boolean);

        if (!words.length) {
            return '—';
        }

        return (words[0][0] + (words[1] ? words[1][0] : (words[0][1] || '')))
            .toUpperCase();
    }


    /* =====================================================
       SECTION 6: DEPLOYMENT CARD
    ===================================================== */

    render_card(record, color) {

        const safe = (value) => {
            return frappe.utils.escape_html(String(value || '-'));
        };

        color = color || this.palette[0];

        let body = '';

        // custom_active controls only Employee details
        if (Number(record.custom_active) === 1) {

            const type = record.custom_employee_type || '';
            const type_class = type === 'Direct' ? 'direct'
                : (type === 'Vendor' ? 'vendor' : '');

            const designation = record.custom_trade
                ? `<span class="deployment-card-designation"
                         style="--d:${this.color_for(record.custom_trade)}">
                        ${frappe.utils.escape_html(String(record.custom_trade))}
                   </span>`
                : `<span class="deployment-card-designation none">
                        No designation
                   </span>`;

            body = `
                <div class="deployment-card-row">

                    <div class="deployment-card-avatar">
                        ${frappe.utils.escape_html(this.initials(record.custom_employee_name))}
                    </div>

                    <div class="deployment-card-who">
                        <div class="deployment-card-name">
                            ${safe(record.custom_employee_name)}
                        </div>
                        <div class="deployment-card-id">
                            ${safe(record.name)}
                        </div>
                    </div>

                    <span class="deployment-card-tag ${type_class}">
                        ${type ? frappe.utils.escape_html(type) : 'Not set'}
                    </span>

                </div>

                ${designation}

                <div class="deployment-card-meta">
                    <div>
                        <small>Supplier</small>
                        <b>${safe(record.custom_supplier || record.custom_vendor)}</b>
                    </div>
                    <div>
                        <small>Mobile</small>
                        <b>${safe(record.custom_mobile_no)}</b>
                    </div>
                </div>
            `;

        } else {

            body = `
                <div class="deployment-card-row">

                    <div class="deployment-card-avatar empty">?</div>

                    <div class="deployment-card-who">
                        <div class="deployment-card-name muted">Unassigned</div>
                        <div class="deployment-card-id">
                            ${safe(record.name)}
                        </div>
                    </div>

                    <span class="deployment-card-tag">Incomplete</span>

                </div>
            `;
        }

        return `
            <div class="deployment-board-card"
                 draggable="true"
                 style="--c:${color}"
                 data-name="${safe(record.name)}">

                ${body}

            </div>
        `;
    }


    /* =====================================================
       SECTION 7: DRAG AND DROP EVENTS
       - Cards: drag a card onto another column to change site
       - Columns: drag a column by its title bar to reorder
    ===================================================== */

    bind_drag_events() {

        const $board = this.$main;

        $board.off('.deploymentBoard');

        this.drag = null;


        // -------------------------------------------------
        // CARD: start
        // -------------------------------------------------
        $board.on(
            'dragstart.deploymentBoard',
            '.deployment-board-card',
            (event) => {

                if (this.moving) {
                    event.preventDefault();
                    return;
                }

                const card = event.currentTarget;
                const dt = event.originalEvent.dataTransfer;

                this.drag = { type: 'card', el: card };

                dt.setData('text/plain', card.dataset.name);
                dt.effectAllowed = 'move';

                // Add the lifted look after the browser took the drag image
                setTimeout(() => $(card).addClass('dragging'), 0);
            }
        );


        // -------------------------------------------------
        // COLUMN: start (drag handle = column header)
        // -------------------------------------------------
        $board.on(
            'dragstart.deploymentBoard',
            '.deployment-board-header',
            (event) => {

                if (this.moving) {
                    event.preventDefault();
                    return;
                }

                const column = $(event.currentTarget)
                    .closest('.deployment-board-column')[0];

                const dt = event.originalEvent.dataTransfer;

                this.drag = { type: 'column', el: column };

                dt.setData('text/plain', 'COLUMN:' + column.dataset.site);
                dt.effectAllowed = 'move';

                if (dt.setDragImage) {
                    dt.setDragImage(column, 24, 24);
                }

                setTimeout(() => $(column).addClass('column-dragging'), 0);
            }
        );


        // -------------------------------------------------
        // Dragging over the board (cards and columns)
        // -------------------------------------------------
        $board.on(
            'dragover.deploymentBoard',
            (event) => {

                if (!this.drag) {
                    return;
                }

                event.preventDefault();

                const e = event.originalEvent;

                e.dataTransfer.dropEffect = 'move';

                // Scroll sideways when near the edges
                this.auto_scroll(e.clientX);

                if (this.drag.type === 'column') {

                    // Move the column live to where the pointer is
                    this.position_column(e.clientX);

                } else if (!this.moving) {

                    const $column = $(event.target)
                        .closest('.deployment-board-column');

                    $board.find('.deployment-board-column')
                        .not($column)
                        .removeClass('drag-over');

                    if ($column.length) {
                        $column.addClass('drag-over');
                    }
                }
            }
        );


        // Pointer left the board completely
        $board.on(
            'dragleave.deploymentBoard',
            (event) => {

                const related = event.originalEvent.relatedTarget;

                if (!related || !$board[0].contains(related)) {
                    $board.find('.deployment-board-column')
                        .removeClass('drag-over');
                }
            }
        );


        // -------------------------------------------------
        // Drop
        // -------------------------------------------------
        $board.on(
            'drop.deploymentBoard',
            (event) => {

                if (!this.drag) {
                    return;
                }

                event.preventDefault();

                // Column already moved live; its order is saved on dragend
                if (this.drag.type === 'column') {
                    return;
                }

                $board.find('.deployment-board-column')
                    .removeClass('drag-over');

                if (this.moving) {
                    return;
                }

                const column = $(event.target)
                    .closest('.deployment-board-column')[0];

                if (!column) {
                    return;
                }

                const deployment = event.originalEvent.dataTransfer
                    .getData('text/plain');

                if (!deployment || deployment.startsWith('COLUMN:')) {
                    return;
                }

                // Dropped back into the same column: nothing to change
                const origin = $(this.drag.el)
                    .closest('.deployment-board-column')[0];

                if (origin === column) {
                    return;
                }

                const new_site = decodeURIComponent(
                    column.dataset.site || ''
                );

                this.update_site(deployment, new_site);
            }
        );


        // -------------------------------------------------
        // Finish dragging (cards and columns)
        // -------------------------------------------------
        $board.on(
            'dragend.deploymentBoard',
            (event) => {

                const drag = this.drag;

                $board.find('.deployment-board-card')
                    .removeClass('dragging');

                $board.find('.deployment-board-column')
                    .removeClass('drag-over column-dragging');

                this.drag = null;

                if (drag && drag.type === 'column') {
                    this.save_column_order();
                }
            }
        );
    }


    // Place the dragged column before the first column whose centre
    // is to the right of the pointer (works over gaps too)
    position_column(clientX) {

        const board = this.$main.find('.deployment-board')[0];
        const dragged = this.drag && this.drag.el;

        if (!board || !dragged) {
            return;
        }

        const columns = Array.from(
            board.querySelectorAll('.deployment-board-column')
        ).filter(col => col !== dragged);

        let before = null;

        for (const col of columns) {

            const rect = col.getBoundingClientRect();

            if (clientX < rect.left + rect.width / 2) {
                before = col;
                break;
            }
        }

        if (before) {

            if (dragged.nextElementSibling !== before) {
                board.insertBefore(dragged, before);
            }

        } else if (board.lastElementChild !== dragged) {

            board.appendChild(dragged);
        }
    }


    // Scroll the board sideways when dragging near the left/right edge
    auto_scroll(clientX) {

        const container = this.$main.find('.deployment-board-container')[0];

        if (!container) {
            return;
        }

        const rect = container.getBoundingClientRect();
        const edge = 90;
        const speed = 22;

        if (clientX < rect.left + edge) {
            container.scrollLeft -= speed;
        } else if (clientX > rect.right - edge) {
            container.scrollLeft += speed;
        }
    }


    // Remember the column order (per browser) and keep data in sync
    save_column_order() {

        const order = [];

        this.$main.find('.deployment-board-column').each((i, el) => {
            order.push(decodeURIComponent(el.dataset.site || ''));
        });

        try {
            localStorage.setItem(this.order_key, JSON.stringify(order));
        } catch (e) {
            // Storage not available: order just resets on refresh
        }

        // Keep this.columns in the same order for filter re-renders
        this.columns.sort((a, b) => {
            return order.indexOf(a.site || '') - order.indexOf(b.site || '');
        });
    }


    apply_saved_order(columns) {

        let order = [];

        try {
            order = JSON.parse(localStorage.getItem(this.order_key) || '[]');
        } catch (e) {
            order = [];
        }

        if (!Array.isArray(order) || !order.length) {
            return columns;
        }

        const rank = (column) => {

            const index = order.indexOf(column.site || '');

            // New projects (not saved yet) go to the end
            return index === -1 ? order.length + 1 : index;
        };

        return columns
            .map((column, i) => ({ column, i }))
            .sort((a, b) => (rank(a.column) - rank(b.column)) || (a.i - b.i))
            .map(item => item.column);
    }


    /* =====================================================
       SECTION 8: SAVE NEW SITE
    ===================================================== */

    update_site(deployment, new_site) {

        this.moving = true;

        frappe.call({

            method: 'tareqix_hrms.utils.deployment_site_board.update_deployment_site',

            args: {
                deployment: deployment,
                new_site: new_site
            },

            callback: (r) => {

                this.moving = false;

                if (r.message && r.message.success) {

                    frappe.show_alert({
                        message: r.message.message || 'Deployment moved successfully.',
                        indicator: 'green'
                    });

                    this.load_board();

                } else {

                    frappe.msgprint(
                        'Unable to update Deployment site.'
                    );

                    this.load_board();
                }
            },

            error: () => {

                this.moving = false;

                frappe.msgprint(
                    'Failed to move Deployment. Please check your permissions.'
                );

                this.load_board();
            }
        });
    }


    /* =====================================================
       SECTION 9: ERROR DISPLAY
    ===================================================== */

    show_error(message) {

        this.$main.html(`
            <div class="deployment-board-message">
                ${frappe.utils.escape_html(message)}
            </div>
        `);
    }

}



