/**
 * @trigger Spreadsheet Open
 */
function onOpen() {
	const ss = SpreadsheetApp.getActiveSpreadsheet();
	const ui = SpreadsheetApp.getUi();

	const menu = ui.createMenu('Sync to Calendar')
		.addItem('Add New Events', 'addEvents')
		.addItem('Configure Calendar', 'showCalendarSidebar')
		.addSeparator();

	// Maintenance Sub-Menu
	const maintenanceMenu = ui.createMenu('Maintenance')
		.addItem('Clear Events Sheet', 'clearEventsSheet');

	// ONLY add the Planner Reset if the sheet exists (Personal Sheet mode)
	if (ss.getSheetByName(PLANNER_SHEET_NAME)) {
		maintenanceMenu.addSeparator();
		maintenanceMenu.addItem('Reset Planner Manual Dates', 'clearPlannerManualDates');
	}

	menu.addSubMenu(maintenanceMenu).addToUi();

	// Auto-trigger sidebar if Calendar ID is missing
	const config = getFullConfig();
	if (!config.calId) {
		showCalendarSidebar();
	}
}

/**
 * @trigger Custom Menu -> Add New Events
 */
function addEvents() {
	if (!validateConfig()) return;

	const ss = SpreadsheetApp.getActiveSpreadsheet();
	const eventSheet = ss.getSheetByName(DATA_SHEET_NAME);
	const config = getFullConfig();
	const ui = SpreadsheetApp.getUi();

	const totalRows = (config.endRow - config.startRow) + 1;
	const response = ui.alert('Confirm Sync', `Process rows ${config.startRow} to ${config.endRow}?`, ui.ButtonSet.YES_NO);

	if (response !== ui.Button.YES) return;

	const eventCal = CalendarApp.getCalendarById(config.calId);
	const rangeString = `A${config.startRow}:${sheetColumnToLetter(config.statusCol)}${config.endRow}`;
	const eventData = eventSheet.getRange(rangeString).getValues();

	eventData.forEach((row, index) => {
		const currentRow = config.startRow + index;
		const [isAllDay, start, end, name, desc, loc, status] = row;
		if (status === STATUS_ADDED || !name) return;

		try {
			const startDate = (start instanceof Date) ? start : new Date(start);
			let endDateInput = (end instanceof Date) ? end : new Date(end);

			if (!startDate || isNaN(startDate.getTime())) {
				eventSheet.getRange(currentRow, config.statusCol).setValue(STATUS_INVALID_DATE);
				return;
			}

			const eventOptions = { description: desc || "", location: loc || "" };

			if (isAllDay === true) {
				let finalEnd = new Date(startDate.getTime());
				endDateInput && endDateInput > startDate ? finalEnd = endDateInput : finalEnd.setDate(startDate.getDate() + 1);
				eventCal.createAllDayEvent(name, startDate, finalEnd, eventOptions);
			} else {
				if (!endDateInput || isNaN(endDateInput.getTime())) {
					eventSheet.getRange(currentRow, config.statusCol).setValue(`${STATUS_INVALID_DATE} (End)`);
					return;
				}
				if (endDateInput <= startDate) {
					eventSheet.getRange(currentRow, config.statusCol).setValue(STATUS_CHRONO_ERROR);
					return;
				}
				eventCal.createEvent(name, startDate, endDateInput, eventOptions);
			}
			eventSheet.getRange(currentRow, config.statusCol).setValue(STATUS_ADDED);
		} catch (e) {
			eventSheet.getRange(currentRow, config.statusCol).setValue(`${STATUS_ERROR}: ${e.message}`);
		}
	});
	ui.alert('Sync Process Complete!');
}