/**
 * @trigger Custom Menu -> Maintenance -> Clear Events
 */
function clearEventsSheet() {
	const ss = SpreadsheetApp.getActiveSpreadsheet();
	const sheet = ss.getSheetByName(DATA_SHEET_NAME);
	const lastRow = sheet.getLastRow();

	if (lastRow < 2) {
		ss.toast("Events sheet is already empty.", "Info");
		return;
	}

	const ui = SpreadsheetApp.getUi();
	const response = ui.alert('⚠️ Confirm Reset', `Clear Events from Col 1 to Col ${STATUS_COL}?`, ui.ButtonSet.YES_NO);

	if (response == ui.Button.YES) {
		// Uses the Global Constant STATUS_COL
		sheet.getRange(2, 1, lastRow - 1, STATUS_COL).clearContent();
		ss.toast("Events sheet cleared.", "Success");
	}
}

/**
 * @trigger Custom Menu -> Maintenance -> Reset Planner
 */
function clearPlannerManualDates() {
	const config = getFullConfig();
	const ss = SpreadsheetApp.getActiveSpreadsheet();
	const plannerSheet = ss.getSheetByName(PLANNER_SHEET_NAME);

	// 1. Exit if the Sheet doesn't exist (Shared Sheet check)
	if (!plannerSheet) return;

	// 2. Exit if the Config values are missing (Safety check)
	if (isNaN(config.manualStart) || isNaN(config.manualEnd)) {
		SpreadsheetApp.getUi().alert("Manual range rows are not defined in the _Config sheet.");
		return;
	}

	const ui = SpreadsheetApp.getUi();
	const response = ui.alert(
		'📅 Reset Manual Dates?',
		`Clearing rows ${config.manualStart} to ${config.manualEnd}. Proceed?`,
		ui.ButtonSet.YES_NO
	);

	if (response == ui.Button.YES) {
		const numRows = (config.manualEnd - config.manualStart) + 1;
		plannerSheet.getRange(config.manualStart, 1, numRows, 1).clearContent();
		ss.toast("Manual dates cleared.", "Success");
	}
}